import React, { useState } from 'react';
import { UploadSection } from './components/UploadSection';
import { AnalysisResult } from './components/AnalysisResult';
import { ProductForm } from './components/ProductForm';
import { GeneratedScript } from './components/GeneratedScript';
import { analyzeVideo, generateScript, refineScript } from './services/geminiService';
import { AnalysisData, AppStep, GeneratedResult, ProductInfo } from './types';

const App: React.FC = () => {
  const [step, setStep] = useState<AppStep>(AppStep.UPLOAD);
  const [isLoading, setIsLoading] = useState(false);
  const [analysisData, setAnalysisData] = useState<AnalysisData | null>(null);
  const [generatedData, setGeneratedData] = useState<GeneratedResult | null>(null);
  const [productInfo, setProductInfo] = useState<ProductInfo | null>(null);

  const handleAnalyze = async (file: File | null, text: string) => {
    setIsLoading(true);
    try {
      const result = await analyzeVideo(file, text);
      setAnalysisData(result);
      setStep(AppStep.ANALYSIS);
    } catch (error) {
      console.error(error);
      alert("分析失败，请重试。" + (error instanceof Error ? error.message : ""));
    } finally {
      setIsLoading(false);
    }
  };

  const handleProductSubmit = async (info: ProductInfo) => {
    if (!analysisData) return;
    setIsLoading(true);
    setProductInfo(info);
    try {
      const result = await generateScript(analysisData, info);
      setGeneratedData(result);
      setStep(AppStep.GENERATION);
    } catch (error) {
      console.error(error);
      alert("生成失败，请重试。");
    } finally {
      setIsLoading(false);
    }
  };

  const handleModify = () => {
    // Go back to the input step, the form will pick up 'productInfo' from state
    setStep(AppStep.PRODUCT_INPUT);
  };

  const handleRefine = async (feedback: string) => {
    if (!generatedData || !analysisData || !productInfo) return;
    
    // We do not set global loading here to avoid unmounting the component,
    // the loading state is handled inside GeneratedScript for better UX.
    // However, if we wanted to block the whole UI, we could use isLoading.
    
    try {
      const newResult = await refineScript(
        generatedData.script,
        analysisData,
        productInfo,
        feedback
      );
      setGeneratedData(newResult);
    } catch (error) {
      throw error; // Let the child component handle the error alert
    }
  };

  const resetApp = () => {
    setStep(AppStep.UPLOAD);
    setAnalysisData(null);
    setGeneratedData(null);
    setProductInfo(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pb-20">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-indigo-600 rounded-lg p-1.5">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
            </div>
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-700 to-violet-700">
              爆款短视频SOP生成器
            </h1>
          </div>
          <div className="flex items-center space-x-4">
             {/* Progress Indicators */}
             <div className="hidden md:flex items-center space-x-2 text-sm">
                <span className={`px-3 py-1 rounded-full ${step === AppStep.UPLOAD ? 'bg-indigo-100 text-indigo-700 font-bold' : 'text-slate-400'}`}>1. 素材拆解</span>
                <span className="text-slate-300">→</span>
                <span className={`px-3 py-1 rounded-full ${step === AppStep.ANALYSIS ? 'bg-indigo-100 text-indigo-700 font-bold' : 'text-slate-400'}`}>2. 逻辑SOP</span>
                <span className="text-slate-300">→</span>
                <span className={`px-3 py-1 rounded-full ${step === AppStep.PRODUCT_INPUT ? 'bg-indigo-100 text-indigo-700 font-bold' : 'text-slate-400'}`}>3. 产品植入</span>
                <span className="text-slate-300">→</span>
                <span className={`px-3 py-1 rounded-full ${step === AppStep.GENERATION ? 'bg-indigo-100 text-indigo-700 font-bold' : 'text-slate-400'}`}>4. 爆款生成</span>
             </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        
        {step === AppStep.UPLOAD && (
          <div className="animate-fade-in-up">
            <UploadSection onAnalyze={handleAnalyze} isAnalyzing={isLoading} />
            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 text-center text-slate-500 max-w-4xl mx-auto">
               <div>
                  <h4 className="font-semibold text-slate-800 mb-2">深度画面拆解</h4>
                  <p className="text-sm">精确到秒的画面、运镜与文案分析</p>
               </div>
               <div>
                  <h4 className="font-semibold text-slate-800 mb-2">提取底层逻辑</h4>
                  <p className="text-sm">识别黄金3秒、痛点刺激与成交诱导</p>
               </div>
               <div>
                  <h4 className="font-semibold text-slate-800 mb-2">一键SOP复用</h4>
                  <p className="text-sm">将经过验证的爆款结构直接套用到新产品</p>
               </div>
            </div>
          </div>
        )}

        {step === AppStep.ANALYSIS && analysisData && (
          <div>
            <div className="mb-6 flex justify-between items-end">
              <div>
                <h2 className="text-2xl font-bold text-slate-900">分析结果报告</h2>
                <p className="text-slate-500 mt-1">AI已成功提取该视频的爆款基因</p>
              </div>
              <button onClick={resetApp} className="text-sm text-slate-400 hover:text-indigo-600">重新上传</button>
            </div>
            <AnalysisResult data={analysisData} onNext={() => setStep(AppStep.PRODUCT_INPUT)} />
          </div>
        )}

        {step === AppStep.PRODUCT_INPUT && (
          <div className="animate-fade-in">
             <div className="mb-6">
                <button onClick={() => setStep(AppStep.ANALYSIS)} className="text-slate-500 hover:text-slate-800 mb-4 flex items-center text-sm">
                  ← 返回分析报告
                </button>
             </div>
            <ProductForm 
              initialData={productInfo} 
              onSubmit={handleProductSubmit} 
              isGenerating={isLoading} 
            />
          </div>
        )}

        {step === AppStep.GENERATION && generatedData && productInfo && (
          <div>
             <div className="mb-6">
                <button onClick={handleModify} className="text-slate-500 hover:text-slate-800 mb-4 flex items-center text-sm">
                  ← 修改配置参数
                </button>
             </div>
            <GeneratedScript 
              result={generatedData} 
              productInfo={productInfo} 
              onReset={resetApp}
              onModify={handleModify}
              onRefine={handleRefine}
            />
          </div>
        )}

      </main>
    </div>
  );
};

export default App;