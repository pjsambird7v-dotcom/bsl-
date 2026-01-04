import { ScriptShot } from '../types';

export const exportToCSV = (script: ScriptShot[], filename: string) => {
  const headers = ['镜号', '时长', '核心卖点', '画面描述', '口播/音效', '运镜', '策略意图'];
  const rows = script.map(s => [
    s.id,
    `"${s.duration}"`,
    `"${(s.selling_point || '无').replace(/"/g, '""')}"`,
    `"${s.visual.replace(/"/g, '""')}"`,
    `"${s.audio.replace(/"/g, '""')}"`,
    `"${s.camera_movement.replace(/"/g, '""')}"`,
    `"${s.rationale.replace(/"/g, '""')}"`
  ]);

  const csvContent = "\ufeff" + headers.join(",") + "\n" + rows.map(e => e.join(",")).join("\n");
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.setAttribute("href", url);
  link.setAttribute("download", `${filename}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

export const exportToWord = (title: string, metadata: { label: string; value: string }[], script: ScriptShot[], filename: string) => {
  const htmlContent = `
    <html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
    <head>
      <meta charset='utf-8'>
      <title>${title}</title>
      <style>
        body { font-family: 'Microsoft YaHei', 'SimHei', sans-serif; }
        table { border-collapse: collapse; width: 100%; margin-top: 20px; }
        th, td { border: 1px solid #000; padding: 8px; text-align: left; vertical-align: top; }
        th { background-color: #f2f2f2; font-weight: bold; }
        .meta-section { margin-bottom: 20px; padding: 10px; border: 1px solid #ddd; background: #fafafa; }
        .meta-item { margin-bottom: 8px; }
        .meta-label { font-weight: bold; color: #333; }
        h1 { color: #2c3e50; }
        .selling-point { color: #4338ca; font-weight: bold; }
      </style>
    </head>
    <body>
      <h1>${title}</h1>
      <div class="meta-section">
        ${metadata.map(m => `<div class="meta-item"><span class="meta-label">${m.label}: </span><span>${m.value}</span></div>`).join('')}
      </div>
      <table>
        <thead>
          <tr>
            <th width="5%">镜号</th>
            <th width="8%">时长</th>
            <th width="15%">核心卖点</th>
            <th width="25%">画面描述</th>
            <th width="22%">口播/音效</th>
            <th width="12%">运镜</th>
            <th width="13%">策略意图</th>
          </tr>
        </thead>
        <tbody>
          ${script.map(s => `
            <tr>
              <td>${s.id}</td>
              <td>${s.duration}</td>
              <td class="selling-point">${s.selling_point || '无'}</td>
              <td>${s.visual}</td>
              <td>${s.audio}</td>
              <td>${s.camera_movement}</td>
              <td>${s.rationale}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </body>
    </html>
  `;
  
  const blob = new Blob([htmlContent], { type: 'application/msword' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.setAttribute("href", url);
  link.setAttribute("download", `${filename}.doc`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};