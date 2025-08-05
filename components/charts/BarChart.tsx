import React from 'react';
import { DefectType } from '../../types';

interface BarChartProps {
    data: { name: DefectType; value: number; color: string }[];
}

const BarChart: React.FC<BarChartProps> = ({ data }) => {
    const maxValue = Math.max(...data.map(d => d.value), 0) || 1;
    
    return (
        <div className="w-full h-64 flex items-end justify-around space-x-2 px-4 pt-4">
            {data.map(item => (
                <div key={item.name} className="flex-1 flex flex-col items-center text-center">
                    <div className="text-sm text-gray-300 font-medium">{item.value}</div>
                    <div 
                        className="w-full rounded-t-md transition-all duration-500 ease-out" 
                        style={{ height: `${(item.value / maxValue) * 80}%`, backgroundColor: item.color }}
                        title={`${item.name}: ${item.value}`}
                    >
                    </div>
                    <span className="text-xs text-gray-400 mt-1">{item.name.substring(0,5)}</span>
                </div>
            ))}
        </div>
    );
};

export default BarChart;