import React, { useState, useEffect } from 'react';
import { ProductInfo } from '../types';

interface ProductFormProps {
  initialData: ProductInfo | null;
  onSubmit: (info: ProductInfo) => void;
  isGenerating: boolean;
}

export const ProductForm: React.FC<ProductFormProps> = ({ initialData, onSubmit, isGenerating }) => {
  const [formData, setFormData] = useState<ProductInfo>({
    name: '',
    highlights: '',
    target_audience: '',
    pain_points: '',
    usage_scenario: '',
    offer: '',
    competitor_diff: '',
    video_duration: '30-45秒',
    video_tone: '种草安利',
    has_voiceover: true, // Default to true
  });

  // Load initial data if editing
  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    }
  }, [initialData]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleToggle = (field: keyof ProductInfo, value: boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.highlights) {
      alert("请至少填写产品名称和核心卖点");
      return;
    }
    onSubmit(formData);
  };

  return (
    <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden animate-fade-in">
      <div className="bg-slate-900 px-8 py-6 text-white flex justify-between items-center">
        <div>
           <h2 className="text-2xl font-bold">新脚本配置</h2>
           <p className="text-slate-400 mt-2 text-sm">完善产品信息与视频要求，AI将为您定制精准脚本。</p>
        </div>
      </div>
      
      <form onSubmit={handleSubmit} className="p-8 space-y-8">
        
        {/* Section 1: Video Requirements */}
        <div className="bg-indigo-50/50 p-6 rounded-xl border border-indigo-100">
          <h3 className="text-lg font-bold text-indigo-900 mb-4 flex items-center">
            <span className="bg-indigo-600 w-1.5 h-6 mr-3 rounded-full"></span>
            视频制作要求
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">期望视频时长</label>
              <select
                name="video_duration"
                value={formData.video_duration}
                onChange={handleChange}
                className="w-full rounded-lg border-slate-300 border p-3 focus:ring-2 focus:ring-indigo-500 bg-white"
                disabled={isGenerating}
              >
                <option value="15秒以内 (短平快)">15秒以内 (短平快 - 约8-10镜头)</option>
                <option value="15-30秒 (常规口播)">15-30秒 (常规 - 约10-15镜头)</option>
                <option value="30-45秒 (深度种草)">30-45秒 (深度 - 约15-20镜头)</option>
                <option value="45-60秒 (剧情/测评)">45-60秒 (丰富 - 约20-30镜头)</option>
                <option value="60秒以上 (长视频)">60秒以上 (长视频)</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">视频风格/调性</label>
              <select
                name="video_tone"
                value={formData.video_tone}
                onChange={handleChange}
                className="w-full rounded-lg border-slate-300 border p-3 focus:ring-2 focus:ring-indigo-500 bg-white"
                disabled={isGenerating}
              >
                <option value="种草安利 (真诚分享)">种草安利 (真诚分享)</option>
                <option value="干货测评 (专业硬核)">干货测评 (专业硬核)</option>
                <option value="痛点直击 (夸张演绎)">痛点直击 (夸张演绎)</option>
                <option value="剧情反转 (幽默搞笑)">剧情反转 (幽默搞笑)</option>
                <option value="情感共鸣 (治愈系)">情感共鸣 (治愈系)</option>
                <option value="高级电影感 (纯享版)">高级电影感 (纯享版)</option>
                <option value="直播切片风 (快节奏)">直播切片风 (快节奏)</option>
              </select>
            </div>
            
            <div className="col-span-2">
              <label className="block text-sm font-semibold text-slate-700 mb-2">是否有口播 (Voiceover)</label>
              <div className="flex gap-4">
                <button
                  type="button"
                  onClick={() => handleToggle('has_voiceover', true)}
                  className={`flex-1 py-3 px-4 rounded-lg border transition-all ${
                    formData.has_voiceover
                      ? 'bg-indigo-600 text-white border-indigo-600 shadow-md'
                      : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <div className="font-bold">包含口播解说</div>
                  <div className={`text-xs mt-1 ${formData.has_voiceover ? 'text-indigo-200' : 'text-slate-400'}`}>
                    AI撰写具体的台词文案
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => handleToggle('has_voiceover', false)}
                  className={`flex-1 py-3 px-4 rounded-lg border transition-all ${
                    !formData.has_voiceover
                      ? 'bg-indigo-600 text-white border-indigo-600 shadow-md'
                      : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <div className="font-bold">无口播 (纯画面/BGM)</div>
                  <div className={`text-xs mt-1 ${!formData.has_voiceover ? 'text-indigo-200' : 'text-slate-400'}`}>
                    靠画面、动作、音效和花字推进
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Section 2: Product Core Info */}
        <div>
          <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center">
            <span className="bg-slate-800 w-1.5 h-6 mr-3 rounded-full"></span>
            产品核心信息
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="col-span-2 md:col-span-1">
              <label className="block text-sm font-semibold text-slate-700 mb-2">产品名称</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="例如：极光V5电动牙刷"
                className="w-full rounded-lg border-slate-300 border p-3 focus:ring-2 focus:ring-indigo-500"
                disabled={isGenerating}
              />
            </div>
            <div className="col-span-2 md:col-span-1">
              <label className="block text-sm font-semibold text-slate-700 mb-2">目标人群</label>
              <input
                type="text"
                name="target_audience"
                value={formData.target_audience}
                onChange={handleChange}
                placeholder="例如：25-35岁注重生活品质的白领"
                className="w-full rounded-lg border-slate-300 border p-3 focus:ring-2 focus:ring-indigo-500"
                disabled={isGenerating}
              />
            </div>
            <div className="col-span-2">
              <label className="block text-sm font-semibold text-slate-700 mb-2">核心卖点 (Highlights)</label>
              <textarea
                name="highlights"
                rows={3}
                value={formData.highlights}
                onChange={handleChange}
                placeholder="产品的核心优势，如：40000次/分震动，续航180天，IPX7防水..."
                className="w-full rounded-lg border-slate-300 border p-3 focus:ring-2 focus:ring-indigo-500"
                disabled={isGenerating}
              />
            </div>
            <div className="col-span-2 md:col-span-1">
               <label className="block text-sm font-semibold text-slate-700 mb-2">用户痛点 (Pain Points)</label>
               <textarea
                name="pain_points"
                rows={3}
                value={formData.pain_points}
                onChange={handleChange}
                placeholder="解决用户什么烦恼？如：手动刷牙不干净、牙龈易出血、充电太频繁..."
                className="w-full rounded-lg border-slate-300 border p-3 focus:ring-2 focus:ring-indigo-500"
                disabled={isGenerating}
              />
            </div>
            <div className="col-span-2 md:col-span-1">
               <label className="block text-sm font-semibold text-slate-700 mb-2">使用场景 (Scenario)</label>
               <textarea
                name="usage_scenario"
                rows={3}
                value={formData.usage_scenario}
                onChange={handleChange}
                placeholder="在什么情况下使用？如：早晨赶时间上班、晚上睡前护肤、出差旅行..."
                className="w-full rounded-lg border-slate-300 border p-3 focus:ring-2 focus:ring-indigo-500"
                disabled={isGenerating}
              />
            </div>
          </div>
        </div>

        {/* Section 3: Marketing Offer */}
        <div>
          <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center">
            <span className="bg-slate-800 w-1.5 h-6 mr-3 rounded-full"></span>
            营销与转化
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="col-span-2 md:col-span-1">
              <label className="block text-sm font-semibold text-slate-700 mb-2">促销/利益点</label>
              <input
                type="text"
                name="offer"
                value={formData.offer}
                onChange={handleChange}
                placeholder="例如：拍一发五，直播间立减50"
                className="w-full rounded-lg border-slate-300 border p-3 focus:ring-2 focus:ring-indigo-500"
                disabled={isGenerating}
              />
            </div>
            <div className="col-span-2 md:col-span-1">
              <label className="block text-sm font-semibold text-slate-700 mb-2">竞品差异化 (选填)</label>
              <input
                type="text"
                name="competitor_diff"
                value={formData.competitor_diff}
                onChange={handleChange}
                placeholder="例如：比普通电动牙刷静音30%"
                className="w-full rounded-lg border-slate-300 border p-3 focus:ring-2 focus:ring-indigo-500"
                disabled={isGenerating}
              />
            </div>
          </div>
        </div>

        <div className="pt-4">
          <button
            type="submit"
            disabled={isGenerating}
            className={`w-full py-4 rounded-xl text-white font-bold text-lg shadow-lg transition-all ${
              isGenerating
                ? 'bg-slate-400 cursor-not-allowed'
                : 'bg-indigo-600 hover:bg-indigo-700 hover:shadow-indigo-500/30'
            }`}
          >
            {isGenerating ? (
              <span className="flex items-center justify-center">
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                AI正在深度拆解并生成脚本...
              </span>
            ) : (
              '开始生成爆款脚本'
            )}
          </button>
        </div>
      </form>
    </div>
  );
};