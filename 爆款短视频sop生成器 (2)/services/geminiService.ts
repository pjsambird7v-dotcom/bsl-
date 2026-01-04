import { GoogleGenAI, Type, Schema } from "@google/genai";
import { AnalysisData, GeneratedResult, ProductInfo, ScriptShot } from "../types";

const apiKey = process.env.API_KEY;
const ai = new GoogleGenAI({ apiKey: apiKey });

// Schema definitions for structured output
const scriptShotSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    id: { type: Type.INTEGER },
    duration: { type: Type.STRING, description: "Estimated duration e.g., '2s'" },
    visual: { type: Type.STRING, description: "Detailed visual description of the scene." },
    audio: { type: Type.STRING, description: "Spoken lines (copy), SFX (sound effects), or on-screen text (花字)." },
    camera_movement: { type: Type.STRING, description: "MUST Start with shot size (远景/全景/中景/近景/特写), then movement instructions." },
    selling_point: { type: Type.STRING, description: "The specific core selling point being highlighted in this shot (e.g., '180天续航'). If none, use '无' or '转场'." },
    rationale: { type: Type.STRING, description: "Strategic reason. How does this shot help the director/actor?" },
  },
  required: ["id", "duration", "visual", "audio", "camera_movement", "selling_point", "rationale"],
};

const analysisResponseSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    hook: { type: Type.STRING, description: "The 'Golden 3 Seconds' hook strategy used" },
    framework_name: { type: Type.STRING, description: "Name of the content framework (e.g., Problem-Agitate-Solve)" },
    framework_description: { type: Type.STRING, description: "Brief explanation of how this framework works" },
    core_logic: { type: Type.STRING, description: "The underlying psychological or sales logic" },
    script: {
      type: Type.ARRAY,
      items: scriptShotSchema,
    },
  },
  required: ["hook", "framework_name", "framework_description", "core_logic", "script"],
};

const generatedResponseSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    strategy_notes: { type: Type.STRING, description: "Notes on how the original framework was adapted." },
    script: {
      type: Type.ARRAY,
      items: scriptShotSchema,
    },
  },
  required: ["strategy_notes", "script"],
};

/**
 * Convert a File object to a Base64 string suitable for Gemini.
 */
export const fileToPart = async (file: File): Promise<{ inlineData: { data: string; mimeType: string } }> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === 'string') {
        const base64String = reader.result.split(',')[1];
        resolve({
          inlineData: {
            data: base64String,
            mimeType: file.type,
          },
        });
      } else {
        reject(new Error("Failed to read file"));
      }
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

/**
 * Analyze a video file to extract the script and framework.
 */
export const analyzeVideo = async (videoFile: File | null, textDescription: string): Promise<AnalysisData> => {
  const modelId = "gemini-2.5-flash"; 

  const promptText = `
    你是一位顶尖的电商内容策略专家。请分析这段爆款视频素材（或描述）。
    任务：
    1. 进行分镜头级别的精细化拆解（时间、画面、文案、运镜、核心卖点）。
    2. 提炼出其底层的“爆款逻辑”和“钩子”策略。
    3. 总结出一个通用的、可复制的内容框架（SOP）。
    4. 每一个镜头都要标注其“策略意图”（rationale）。
    
    【重要】所有输出内容必须严格使用中文。
    在拆解时，如果某个镜头明显在展示产品的某个功能或卖点，请将其填入 'selling_point' 字段。
  `;

  const parts: any[] = [{ text: promptText }];
  
  if (videoFile) {
    const videoPart = await fileToPart(videoFile);
    parts.push(videoPart);
  } else if (textDescription) {
    parts.push({ text: `视频内容描述: ${textDescription}` });
  } else {
    throw new Error("Must provide video or description");
  }

  const response = await ai.models.generateContent({
    model: modelId,
    contents: { parts },
    config: {
      responseMimeType: "application/json",
      responseSchema: analysisResponseSchema,
      temperature: 0.2,
    }
  });

  if (!response.text) {
    throw new Error("No response from Gemini");
  }

  return JSON.parse(response.text) as AnalysisData;
};

/**
 * Generate a new script based on the analyzed framework and new product info.
 */
export const generateScript = async (
  frameworkData: AnalysisData,
  product: ProductInfo
): Promise<GeneratedResult> => {
  const modelId = "gemini-2.5-flash";

  let shotCountGuidance = "请设计约12-16个镜头（节奏紧凑）";
  if (product.video_duration.includes("15秒")) shotCountGuidance = "请设计约8-10个镜头（极快节奏）";
  if (product.video_duration.includes("30秒")) shotCountGuidance = "请务必设计15个左右的镜头（高频剪辑，画面丰富）";
  if (product.video_duration.includes("60秒")) shotCountGuidance = "请设计约20-25个镜头（丰富细节）";

  const voiceoverInstruction = product.has_voiceover 
    ? "【模式：有口播】请设计吸引人的口播台词。" 
    : "【模式：无口播/纯画面】不要台词！‘口播/音效’栏填：SFX音效、BGM节奏点、画面花字。全靠画面和文字引导。";

  const promptText = `
    你是一位资深的商业视频广告导演。
    
    【新产品卖点池】
    ${product.highlights}
    
    【任务要求】
    1. 复用框架: ${frameworkData.framework_description}
    2. 镜头数量: ${shotCountGuidance}。
    3. 景别标注: 运镜字段必须包含（远景/全景/中景/近景/特写）。
    4. 【核心卖点独立列】: 每一个镜头，你必须明确它是在展示新产品的哪一个“核心卖点”。请将具体的卖点关键词填入 'selling_point' 字段。如果没有展示具体卖点（如转场或纯氛围），填“转场”或“氛围”。
    5. ${voiceoverInstruction}
    6. 画面描述要极其细致，协助导演、剪辑和演员理解动作与构图。
    
    所有输出必须为中文。
  `;

  const response = await ai.models.generateContent({
    model: modelId,
    contents: { parts: [{ text: promptText }] },
    config: {
      responseMimeType: "application/json",
      responseSchema: generatedResponseSchema,
      temperature: 0.7, 
    }
  });

  if (!response.text) {
    throw new Error("No response from Gemini");
  }

  return JSON.parse(response.text) as GeneratedResult;
};

/**
 * Refine the existing script based on user feedback.
 */
export const refineScript = async (
  currentScript: ScriptShot[],
  frameworkData: AnalysisData,
  product: ProductInfo,
  feedback: string
): Promise<GeneratedResult> => {
  const modelId = "gemini-2.5-flash";

  const promptText = `
    你是一位资深的商业视频广告导演。根据反馈修改脚本。
    
    【当前脚本】
    ${JSON.stringify(currentScript)}

    【反馈意见】
    "${feedback}"

    【要求】
    1. 严格执行反馈要求。
    2. 确保 'selling_point' 列依然清晰标注核心卖点。
    3. 运镜字段必须保留景别术语（远/中/近/特）。
    4. 镜头密度保持在原定范围。
    
    输出JSON。
  `;

  const response = await ai.models.generateContent({
    model: modelId,
    contents: { parts: [{ text: promptText }] },
    config: {
      responseMimeType: "application/json",
      responseSchema: generatedResponseSchema,
      temperature: 0.7,
    }
  });

  if (!response.text) {
    throw new Error("No response from Gemini");
  }

  return JSON.parse(response.text) as GeneratedResult;
};