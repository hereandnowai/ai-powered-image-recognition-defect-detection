import React from 'react';

interface LineChartProps {
    data: { name: string; Defects: number }[];
    color: string;
}

const LineChart: React.FC<LineChartProps> = ({ data, color }) => {
    const width = 320;
    const height = 180;
    const padding = 20;

    const maxX = data.length - 1;
    const maxY = Math.max(...data.map(d => d.Defects), 0) || 1;

    const getX = (val: number) => padding + (val / maxX) * (width - 2 * padding);
    const getY = (val: number) => height - padding - (val / maxY) * (height - 2.5 * padding);

    const points = data.map((d, i) => `${getX(i)},${getY(d.Defects)}`).join(' ');

    return (
        <div className="w-full h-full flex flex-col">
            <svg viewBox={`0 0 ${width} ${height}`} className="flex-grow">
                {/* Y-axis labels and grid lines */}
                {[0, 0.5, 1].map(multiple => {
                    const y = getY(maxY * multiple);
                    return (
                        <g key={multiple}>
                        <text x={padding - 5} y={y} textAnchor="end" alignmentBaseline="middle" fill="#9ca3af" fontSize="10">{Math.round(maxY * (1-multiple))}</text>
                        <line x1={padding} y1={y} x2={width-padding} y2={y} stroke="#374151" strokeWidth="1" strokeDasharray="2,3"/>
                        </g>
                    )
                })}
                
                <line x1={padding} y1={height - padding} x2={width-padding} y2={height-padding} stroke="#4b5563" strokeWidth="1" />

                <polyline
                    fill="none"
                    stroke={color}
                    strokeWidth="2"
                    points={points}
                />
                 {data.map((d, i) => (
                    <circle key={i} cx={getX(i)} cy={getY(d.Defects)} r="3" fill={color} stroke="#1f2937" strokeWidth="1" />
                ))}
            </svg>
            <div className="flex justify-around text-xs text-gray-400 mt-2 px-4 w-full">
                 {data.map(d => <span key={d.name}>{d.name}</span>)}
            </div>
        </div>
    );
};

export default LineChart;