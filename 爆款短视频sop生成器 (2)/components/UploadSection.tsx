import React, { useState } from 'react';
import { AppStep } from '../types';

interface UploadSectionProps {
  onAnalyze: (file: File | null, text: string) => void;
  isAnalyzing: boolean;
}

export const UploadSection: React.FC<UploadSectionProps> = ({ onAnalyze, isAnalyzing }) => {
  const [file, setFile] = useState<File | null>(null);
  const [text, setText] = useState('');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleSubmit = () => {
    if (!file && !text.trim()) {
      alert("请上传视频素材或输入详细描述");
      return;
    }
    onAnalyze(file, text);
  };

  return (
    <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-xl p-8 border border-slate-100">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-slate-800 mb-3">素材解构</h2>
        <p className="text-slate-500">上传你的爆款参考视频，我们将为你拆解其背后的流量密码。</p>
      </div>

      <div className="space-y-8">
        {/* File Upload Area */}
        <div className={`relative border-2 border-dashed rounded-xl p-8 transition-colors ${file ? 'border-indigo-500 bg-indigo-50' : 'border-slate-300 hover:border-indigo-400'}`}>
          <input
            type="file"
            accept="video/*"
            onChange={handleFileChange}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            disabled={isAnalyzing}
          />
          <div className="flex flex-col items-center justify-center text-center">
            {file ? (
              <>
                <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mb-3">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                </div>
                <p className="font-medium text-slate-900">{file.name}</p>
                <p className="text-sm text-slate-500 mt-1">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                <p className="text-xs text-indigo-500 mt-2">点击更换文件</p>
              </>
            ) : (
              <>
                <div className="w-12 h-12 bg-slate-100 text-slate-400 rounded-full flex items-center justify-center mb-3">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" /></svg>
                </div>
                <p className="font-medium text-slate-700">点击上传视频文件</p>
                <p className="text-sm text-slate-400 mt-1">支持 MP4, MOV (最大 50MB)</p>
              </>
            )}
          </div>
        </div>

        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-slate-200"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-2 bg-white text-slate-500">或者输入描述</span>
          </div>
        </div>

        {/* Text Input Area */}
        <div>
          <label htmlFor="description" className="block text-sm font-medium text-slate-700 mb-2">
            视频内容描述 (如无视频文件)
          </label>
          <textarea
            id="description"
            rows={4}
            className="w-full rounded-lg border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 border p-3 text-slate-900 placeholder-slate-400"
            placeholder="例如：这是一个美妆博主的视频，开头前3秒她直接摔碎了一个粉饼来吸引注意，然后..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            disabled={isAnalyzing}
          />
        </div>

        {/* Action Button */}
        <button
          onClick={handleSubmit}
          disabled={isAnalyzing}
          className={`w-full flex items-center justify-center py-4 px-6 rounded-xl text-white font-semibold text-lg shadow-lg transition-all transform active:scale-[0.98] ${
            isAnalyzing 
            ? 'bg-slate-400 cursor-not-allowed' 
            : 'bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 hover:shadow-indigo-500/30'
          }`}
        >
          {isAnalyzing ? (
            <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              AI正在深度拆解SOP...
            </>
          ) : (
            '开始拆解爆款模型'
          )}
        </button>
      </div>
    </div>
  );
};