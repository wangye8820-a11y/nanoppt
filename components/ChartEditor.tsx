
import React, { useState, useEffect } from 'react';
import { SlideData } from '../types';

interface ChartEditorProps {
  initialData: NonNullable<SlideData['chartData']>;
  onSave: (newData: NonNullable<SlideData['chartData']>) => void;
  onCancel: () => void;
}

export const ChartEditor: React.FC<ChartEditorProps> = ({ initialData, onSave, onCancel }) => {
  const [chartType, setChartType] = useState(initialData.type);
  const [dataRows, setDataRows] = useState(initialData.data);

  const handleValueChange = (index: number, field: string, value: string) => {
    const updatedRows = [...dataRows];
    updatedRows[index] = {
      ...updatedRows[index],
      [field]: field === 'value' ? (Number(value) || 0) : value
    };
    setDataRows(updatedRows);
  };

  const handleAddRow = () => {
    setDataRows([...dataRows, { name: '新数据项', value: 10 }]);
  };

  const handleRemoveRow = (index: number) => {
    const updatedRows = dataRows.filter((_, i) => i !== index);
    setDataRows(updatedRows);
  };

  const handleSave = () => {
    onSave({
      ...initialData,
      type: chartType,
      data: dataRows
    });
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <div className="bg-zinc-900 border border-zinc-800 w-full max-w-lg rounded-xl shadow-2xl overflow-hidden animate-fade-in-up">
        
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-zinc-800 bg-zinc-950">
          <h3 className="text-white font-medium text-sm">编辑图表数据</h3>
          <div className="flex gap-2">
             <select 
               value={chartType} 
               onChange={(e) => setChartType(e.target.value as any)}
               className="bg-zinc-800 text-xs text-white border border-zinc-700 rounded px-2 py-1 focus:outline-none focus:border-blue-500 custom-scrollbar"
             >
                <optgroup label="比较类 (Comparison)">
                    <option value="bar">柱状图 (Bar)</option>
                    <option value="bar_horizontal">条形图 (Horizontal Bar)</option>
                    <option value="radar">雷达图 (Radar)</option>
                </optgroup>
                <optgroup label="趋势类 (Trend)">
                    <option value="line">折线图 (Line)</option>
                    <option value="area">面积图 (Area)</option>
                </optgroup>
                <optgroup label="分布/关系类 (Dist/Rel)">
                    <option value="scatter">散点/气泡图 (Scatter)</option>
                </optgroup>
                <optgroup label="组成类 (Composition)">
                    <option value="pie">饼图 (Pie)</option>
                    <option value="donut">环形图 (Donut)</option>
                    <option value="bar_stacked">堆叠柱状图 (Stacked Bar)</option>
                    <option value="treemap">矩形树图 (Treemap)</option>
                </optgroup>
                <optgroup label="流程类 (Flow)">
                    <option value="funnel">漏斗图 (Funnel)</option>
                </optgroup>
             </select>
          </div>
        </div>

        {/* Data Table */}
        <div className="p-4 max-h-[60vh] overflow-y-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="text-zinc-500 border-b border-zinc-800">
                <th className="pb-2 font-medium pl-2">标签名称 (Name)</th>
                <th className="pb-2 font-medium">数值 (Value)</th>
                <th className="pb-2 w-8"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800">
              {dataRows.map((row, idx) => (
                <tr key={idx} className="group">
                  <td className="py-2">
                    <input 
                      type="text" 
                      value={row.name} 
                      onChange={(e) => handleValueChange(idx, 'name', e.target.value)}
                      className="bg-transparent text-white w-full px-2 py-1 rounded hover:bg-zinc-800 focus:bg-zinc-800 focus:outline-none"
                    />
                  </td>
                  <td className="py-2">
                    <input 
                      type="number" 
                      value={row.value} 
                      onChange={(e) => handleValueChange(idx, 'value', e.target.value)}
                      className="bg-transparent text-blue-400 font-mono w-full px-2 py-1 rounded hover:bg-zinc-800 focus:bg-zinc-800 focus:outline-none"
                    />
                  </td>
                  <td className="py-2 text-center">
                    <button 
                      onClick={() => handleRemoveRow(idx)}
                      className="text-zinc-600 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity px-2"
                    >
                      ×
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          
          <button 
            onClick={handleAddRow}
            className="mt-4 w-full py-2 border border-dashed border-zinc-700 text-zinc-500 text-xs rounded hover:border-zinc-500 hover:text-zinc-300 transition-colors"
          >
            + 添加数据项
          </button>
        </div>

        {/* Footer actions */}
        <div className="p-4 border-t border-zinc-800 bg-zinc-950 flex justify-end gap-3">
          <button 
            onClick={onCancel}
            className="px-4 py-2 text-xs text-zinc-400 hover:text-white transition-colors"
          >
            取消
          </button>
          <button 
            onClick={handleSave}
            className="px-6 py-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-medium rounded transition-colors"
          >
            保存修改
          </button>
        </div>

      </div>
    </div>
  );
};
