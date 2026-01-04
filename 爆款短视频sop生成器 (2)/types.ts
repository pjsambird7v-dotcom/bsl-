export enum AppStep {
  UPLOAD = 'UPLOAD',
  ANALYSIS = 'ANALYSIS',
  PRODUCT_INPUT = 'PRODUCT_INPUT',
  GENERATION = 'GENERATION',
}

export interface ScriptShot {
  id: number;
  duration: string;
  visual: string;
  audio: string;
  camera_movement: string;
  selling_point: string; // New: Specific core selling point for this shot
  rationale: string; // The strategy behind this shot
}

export interface AnalysisData {
  hook: string;
  framework_name: string;
  framework_description: string;
  core_logic: string;
  script: ScriptShot[];
}

export interface ProductInfo {
  // Product Details
  name: string;
  highlights: string;
  target_audience: string;
  pain_points: string; // User pain points
  usage_scenario: string; // Where/When to use
  offer: string;
  competitor_diff: string;
  
  // Video Requirements
  video_duration: string; // e.g., 30s, 60s
  video_tone: string; // e.g., Funny, Professional, Emotional
  has_voiceover: boolean; // Whether the script needs spoken copy
}

export interface GeneratedResult {
  script: ScriptShot[];
  strategy_notes: string;
}