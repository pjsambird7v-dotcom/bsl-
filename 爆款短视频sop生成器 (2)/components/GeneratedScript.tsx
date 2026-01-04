import React, { useState } from 'react';
import { GeneratedResult, ProductInfo } from '../types';
import { exportToCSV, exportToWord } from '../utils/exportUtils';

interface GeneratedScriptProps {
  result: GeneratedResult;
  productInfo: ProductInfo;
  onReset: () => void;
  onModify: () => void; // Callback to go back and edit form
  onRefine: (feedback: string) => Promise<void>; // New callback for in-place refinement
}

export const GeneratedScript: React.FC<GeneratedScriptProps> = ({ result, productInfo, onReset, onModify, onRefine }) => {
  const [refineInput, setRefineInput] = useState('');
  const [isRefining, setIsRefining] = useState(false);
  
  const handleExport = (type: 'csv' | 'word') => {
    const filename = `${productInfo.name}_爆款脚本_${new Date().toISOString().slice(0, 10)}`;
    
    if (type === 'csv') {
      exportToCSV(result.script, filename);
    } else {
      const metadata = [
        { label: '产品名称', value: productInfo.name },
        { label: '视频时长', value: productInfo.video_duration },
        { label: '视频调性', value: productInfo.video_tone },
        { label: '核心卖点', value: productInfo.highlights },
        { label: '用户痛点', value: productInfo.pain_points },
        { label: '使用场景', value: productInfo.usage_scenario },
        { label: '策略备注', value: result.strategy_notes },
      ];
      exportToWord(`${productInfo.name} 视频拍摄脚本`, metadata, result.script, filename);
    }
  };

  const handleRefineSubmit = async () => {
    if (!refineInput.trim()) return;
    setIsRefining(true);
    try {
      await onRefine(refineInput);
      setRefineInput(''); // Clear input on success
    } catch (error) {
      console.error(error);
      alert("修稿失败，请重试");
    } finally {
      setIsRefining(false);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header and Actions */}
      <div className="bg-gradient-to-r from-indigo-900 to-slate-900 text-white p-6 rounded-2xl shadow-xl">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-4">
          <div>
            <div className="flex items-center space-x-3 mb-1">
              <h2 className="text-2xl font-bold">{productInfo.name}</h2>
              <span className="px-2 py-0.5 bg-indigo-500/30 border border-indigo-400/50 rounded text-xs text-indigo-100">{productInfo.video_tone}</span>
              <span className="px-2 py-0.5 bg-indigo-500/30 border border-indigo-400/50 rounded text-xs text-indigo-100">{productInfo.video_duration}</span>
            </div>
            <p className="text-indigo-200 text-sm max-w-2xl">{result.strategy_notes}</p>
          </div>
          
          <div className="flex flex-wrap gap-2 w-full md:w-auto">
             <button 
              onClick={onModify}
              className="flex-1 md:flex-none bg-indigo-800 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-semibold flex items-center justify-center transition-colors shadow-md border border-indigo-600/50 text-sm"
            >
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
              重置参数
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 pt-4 border-t border-white/10">
          <button 
            onClick={() => handleExport('word')}
            className="flex-1 md:flex-none bg-white/10 hover:bg-white/20 text-white border border-white/20 px-4 py-2 rounded-lg font-semibold flex items-center justify-center transition-colors backdrop-blur-sm"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
            导出Word
          </button>
          <button 
            onClick={() => handleExport('csv')}
            className="flex-1 md:flex-none bg-emerald-600 hover:bg-emerald-500 border border-emerald-500 text-white px-4 py-2 rounded-lg font-semibold flex items-center justify-center transition-colors shadow-md"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
            导出Excel
          </button>
        </div>
      </div>
      
      {/* AI Refine Section */}
      <div className="bg-gradient-to-br from-indigo-50 to-white rounded-xl border border-indigo-100 p-5 shadow-sm">
        <h3 className="text-indigo-900 font-bold flex items-center mb-3">
          <svg className="w-5 h-5 mr-2 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
          AI 智能修稿
        </h3>
        <div className="flex flex-col md:flex-row gap-3">
          <input
            type="text"
            value={refineInput}
            onChange={(e) => setRefineInput(e.target.value)}
            placeholder="告诉AI哪里不满意？例如：'把第5镜头的核心卖点修改为防水测试'"
            className="flex-1 border border-indigo-200 rounded-lg px-4 py-3 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 shadow-sm"
            onKeyDown={(e) => e.key === 'Enter' && handleRefineSubmit()}
            disabled={isRefining}
          />
          <button
            onClick={handleRefineSubmit}
            disabled={isRefining || !refineInput.trim()}
            className={`px-6 py-3 rounded-lg font-bold text-white shadow-md transition-all ${
              isRefining || !refineInput.trim()
               ? 'bg-slate-300 cursor-not-allowed'
               : 'bg-indigo-600 hover:bg-indigo-700 hover:shadow-lg'
            }`}
          >
             {isRefining ? '正在修改...' : '提交修改'}
          </button>
        </div>
        <p className="text-xs text-indigo-400 mt-2 ml-1">AI将基于您的反馈，对脚本的分镜、画面或卖点标注进行精准微调。</p>
      </div>

      {/* Script Table */}
      <div className="bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto custom-scrollbar">
          <table className="min-w-full divide-y divide-slate-200">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase w-16">镜号</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase w-20">时长</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase w-1/4 text-indigo-600">核心卖点</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase w-1/4">画面描述</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase w-1/4">口播/音效/花字</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase w-32">运镜</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase">策略意图</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-slate-100">
              {result.script.map((shot) => (
                <tr key={shot.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3 text-sm font-bold text-slate-900">#{shot.id}</td>
                  <td className="px-4 py-3 text-sm text-slate-600">{shot.duration}</td>
                  <td className="px-4 py-3 text-sm font-bold text-indigo-700 bg-indigo-50/50">{shot.selling_point}</td>
                  <td className="px-4 py-3 text-sm text-slate-800">{shot.visual}</td>
                  <td className="px-4 py-3 text-sm text-slate-800 font-medium bg-yellow-50/20">{shot.audio}</td>
                  <td className="px-4 py-3 text-sm text-slate-500">{shot.camera_movement}</td>
                  <td className="px-4 py-3 text-sm text-slate-500 italic">{shot.rationale}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="flex justify-center pt-8 pb-12">
        <button
          onClick={onReset}
          className="text-slate-500 hover:text-slate-800 underline decoration-slate-300 underline-offset-4"
        >
          创建新的拆解任务
        </button>
      </div>
    </div>
  );
};