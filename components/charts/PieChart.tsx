import React from 'react';

interface PieChartProps {
    data: { name: string; value: number; color: string }[];
}

const PieChart: React.FC<PieChartProps> = ({ data }) => {
    const total = data.reduce((acc, item) => acc + item.value, 0) || 1;
    let cumulativePercentage = 0;

    const gradientParts = data.map(item => {
        const percentage = (item.value / total) * 100;
        const start = cumulativePercentage;
        cumulativePercentage += percentage;
        const end = cumulativePercentage;
        return `${item.color} ${start}% ${end}%`;
    });

    const gradientStyle = {
        backgroundImage: `conic-gradient(${gradientParts.join(', ')})`,
    };

    return (
        <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-8 w-full">
            <div className="relative w-32 h-32 sm:w-40 sm:h-40 rounded-full" style={gradientStyle}>
                <div className="absolute inset-2 bg-gray-800 rounded-full"></div>
            </div>
            <div className="text-sm text-gray-300 space-y-2">
                {data.map(item => (
                    <div key={item.name} className="flex items-center">
                        <span className="w-3 h-3 rounded-sm mr-2" style={{ backgroundColor: item.color }}></span>
                        <span>{item.name} ({(item.value / total * 100).toFixed(0)}%)</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default PieChart;