

import React from 'react';
import { Defect } from '../types';
import { SEVERITY_COLORS } from '../constants';

interface ResultsDisplayProps {
    imageSrc: string;
    defects: Defect[];
    imageDimensions: { width: number; height: number };
}

const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ imageSrc, defects, imageDimensions }) => {
    
    if (!imageSrc) return null;

    return (
        <div className="bg-gray-800 p-4 rounded-lg shadow-xl border border-gray-700">
            <h2 className="text-xl font-semibold text-gray-200 mb-4">Analysis Result</h2>
            <div className="relative w-full overflow-hidden rounded-md" style={{paddingBottom: `${(imageDimensions.height / imageDimensions.width) * 100}%`}}>
                <img src={imageSrc} alt="Analyzed product" className="absolute top-0 left-0 w-full h-full object-contain" />
                {defects.map((defect, index) => {
                    const { x, y, width, height } = defect.boundingBox;
                    const colorClass = SEVERITY_COLORS[defect.severity];

                    return (
                        <div
                            key={index}
                            className={`absolute border-2 ${colorClass} rounded-sm`}
                            style={{
                                left: `${x * 100}%`,
                                top: `${y * 100}%`,
                                width: `${width * 100}%`,
                                height: `${height * 100}%`,
                            }}
                        >
                            <span className={`absolute -top-6 left-0 text-xs font-semibold px-1.5 py-0.5 rounded-sm bg-gray-900/80 ${colorClass}`}>
                                {defect.defectType} ({(defect.confidence * 100).toFixed(0)}%)
                            </span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default ResultsDisplay;