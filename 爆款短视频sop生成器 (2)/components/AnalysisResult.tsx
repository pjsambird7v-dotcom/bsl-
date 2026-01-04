import React from 'react';
import { AnalysisData } from '../types';
import { exportToCSV, exportToWord } from '../utils/exportUtils';

interface AnalysisResultProps {
  data: AnalysisData;
  onNext: () => void;
}

export const AnalysisResult: React.FC<AnalysisResultProps> = ({ data, onNext }) => {

  const handleExport = (type: 'csv' | 'word') => {
    const filename = `爆款拆解SOP_${new Date().toISOString().slice(0, 10)}`;
    
    if (type === 'csv') {
      exportToCSV(data.script, filename);
    } else {
      const metadata = [
        { label: '爆款钩子', value: data.hook },
        { label: '框架模型', value: `${data.framework_name} - ${data.framework_description}` },
        { label: '底层逻辑', value: data.core_logic }
      ];
      exportToWord('爆款视频拆解SOP报告', metadata, data.script, filename);
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Strategy Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-amber-50 to-orange-50 border border-orange-100 p-6 rounded-2xl shadow-sm">
          <div className="flex items-center space-x-2 mb-3">
            <span className="bg-orange-100 text-orange-600 p-2 rounded-lg">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
            </span>
            <h3 className="font-bold text-slate-800">爆款钩子</h3>
          </div>
          <p className="text-slate-700 leading-relaxed text-sm">{data.hook}</p>
        </div>

        <div className="bg-gradient-to-br from-blue-50 to-indigo-50 border border-indigo-100 p-6 rounded-2xl shadow-sm">
          <div className="flex items-center space-x-2 mb-3">
            <span className="bg-indigo-100 text-indigo-600 p-2 rounded-lg">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
            </span>
            <h3 className="font-bold text-slate-800">框架模型</h3>
          </div>
          <p className="text-slate-900 font-medium mb-1">{data.framework_name}</p>
          <p className="text-slate-600 text-xs leading-relaxed">{data.framework_description}</p>
        </div>

        <div className="bg-gradient-to-br from-emerald-50 to-teal-50 border border-teal-100 p-6 rounded-2xl shadow-sm">
          <div className="flex items-center space-x-2 mb-3">
            <span className="bg-teal-100 text-teal-600 p-2 rounded-lg">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>
            </span>
            <h3 className="font-bold text-slate-800">底层逻辑</h3>
          </div>
          <p className="text-slate-700 leading-relaxed text-sm">{data.core_logic}</p>
        </div>
      </div>

      {/* Script Table SOP */}
      <div className="bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden">
        <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center space-x-3">
            <h3 className="font-bold text-slate-800">拆解SOP分镜头表</h3>
            <span className="text-xs font-mono bg-slate-200 text-slate-600 px-2 py-1 rounded">镜头总数: {data.script.length}</span>
          </div>
          <div className="flex space-x-2">
            <button 
              onClick={() => handleExport('word')}
              className="inline-flex items-center px-3 py-1.5 text-sm font-medium text-blue-700 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors"
            >
              <svg className="w-4 h-4 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
              导出Word
            </button>
            <button 
              onClick={() => handleExport('csv')}
              className="inline-flex items-center px-3 py-1.5 text-sm font-medium text-emerald-700 bg-emerald-50 rounded-lg hover:bg-emerald-100 transition-colors"
            >
              <svg className="w-4 h-4 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
              导出Excel
            </button>
          </div>
        </div>
        <div className="overflow-x-auto custom-scrollbar">
          <table className="min-w-full divide-y divide-slate-200">
            <thead className="bg-slate-50">
              <tr>
                <th scope="col" className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider w-16">镜号</th>
                <th scope="col" className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider w-20">时长</th>
                <th scope="col" className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider w-1/4">核心卖点</th>
                <th scope="col" className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider w-1/4">画面描述</th>
                <th scope="col" className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider w-1/4">口播/音效</th>
                <th scope="col" className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider w-32">运镜</th>
                <th scope="col" className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">策略意图</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-slate-100">
              {data.script.map((shot) => (
                <tr key={shot.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-4 py-3 text-sm font-medium text-slate-900">#{shot.id}</td>
                  <td className="px-4 py-3 text-sm text-slate-600 whitespace-nowrap">{shot.duration}</td>
                  <td className="px-4 py-3 text-sm font-bold text-indigo-700 bg-indigo-50/30">{shot.selling_point || '无'}</td>
                  <td className="px-4 py-3 text-sm text-slate-700">{shot.visual}</td>
                  <td className="px-4 py-3 text-sm text-slate-700">{shot.audio}</td>
                  <td className="px-4 py-3 text-sm text-slate-500">{shot.camera_movement}</td>
                  <td className="px-4 py-3 text-sm text-indigo-600 font-medium bg-indigo-50/50">{shot.rationale}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="flex justify-center pt-4">
        <button
          onClick={onNext}
          className="bg-slate-900 hover:bg-slate-800 text-white font-semibold py-3 px-8 rounded-xl shadow-lg transition-all transform hover:scale-105"
        >
          复用此模型生成新脚本 &rarr;
        </button>
      </div>
    </div>
  );
};