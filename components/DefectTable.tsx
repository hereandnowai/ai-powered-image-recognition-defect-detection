import React, { useState, Fragment } from 'react';
import { Defect, Severity } from '../types';
import { SEVERITY_BG_COLORS, SEVERITY_COLORS, DEFECT_DESCRIPTIONS } from '../constants';
import { DownloadIcon } from './icons/DownloadIcon';
import { ChevronDownIcon } from './icons/ChevronDownIcon';

interface DefectTableProps {
    defects: Defect[];
    onClear: () => void;
}

const SeverityBadge: React.FC<{ severity: Severity }> = ({ severity }) => {
    const bgColor = SEVERITY_BG_COLORS[severity];
    const textColor = SEVERITY_COLORS[severity].split(' ')[1]; // e.g., "text-teal-400"
    
    return (
        <span className={`px-2 py-1 text-xs font-medium rounded-full ${bgColor} ${textColor}`}>
            {severity}
        </span>
    );
};


const DefectTable: React.FC<DefectTableProps> = ({ defects, onClear }) => {
    const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

    const handleToggle = (index: number) => {
        setExpandedIndex(expandedIndex === index ? null : index);
    };

    const handleExportJson = () => {
        if (defects.length === 0) return;
        const jsonString = `data:text/json;charset=utf-8,${encodeURIComponent(
          JSON.stringify(defects, null, 2)
        )}`;
        const link = document.createElement("a");
        link.href = jsonString;
        link.download = "defects.json";
        link.click();
    };

    const convertToCSV = (data: Defect[]) => {
        const headers = ['defectType', 'severity', 'confidence', 'aiObservation', 'affectedAreaPercentage', 'defectDefinition', 'boundingBox_x', 'boundingBox_y', 'boundingBox_width', 'boundingBox_height'];
        const rows = data.map(defect => [
            `"${defect.defectType}"`,
            `"${defect.severity}"`,
            defect.confidence,
            `"${defect.description}"`,
            defect.affectedAreaPercentage ?? '',
            `"${DEFECT_DESCRIPTIONS[defect.defectType] || ''}"`,
            defect.boundingBox.x,
            defect.boundingBox.y,
            defect.boundingBox.width,
            defect.boundingBox.height
        ].join(','));
        return [headers.join(','), ...rows].join('\n');
    };

    const handleExportCsv = () => {
        if (defects.length === 0) return;
        const csvString = convertToCSV(defects);
        const blob = new Blob([csvString], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement("a");
        const url = URL.createObjectURL(blob);
        link.setAttribute("href", url);
        link.setAttribute("download", "defects.csv");
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <div className="bg-gray-800 p-4 rounded-lg shadow-xl border border-gray-700 h-full flex flex-col">
            <div className="flex justify-between items-center mb-4 gap-2">
                <h2 className="text-xl font-semibold text-gray-200 whitespace-nowrap">Detected Defects</h2>
                <div className="flex items-center space-x-2">
                    <button
                        onClick={handleExportJson}
                        disabled={defects.length === 0}
                        className="flex items-center space-x-2 px-3 py-2 bg-gray-700 text-gray-300 rounded-md text-sm hover:bg-gray-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        title="Export as JSON"
                    >
                        <DownloadIcon className="w-4 h-4" />
                        <span>JSON</span>
                    </button>
                    <button
                        onClick={handleExportCsv}
                        disabled={defects.length === 0}
                        className="flex items-center space-x-2 px-3 py-2 bg-gray-700 text-gray-300 rounded-md text-sm hover:bg-gray-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        title="Export as CSV"
                    >
                        <DownloadIcon className="w-4 h-4" />
                        <span>CSV</span>
                    </button>
                    <button 
                        onClick={onClear} 
                        className="px-4 py-2 bg-[#FFDF00] text-[#004040] rounded-md text-sm font-semibold hover:bg-yellow-500 transition-colors whitespace-nowrap">
                        New Analysis
                    </button>
                </div>
            </div>
            <div className="flex-grow overflow-y-auto">
                {defects.length === 0 ? (
                    <div className="flex items-center justify-center h-full">
                        <p className="text-gray-400">No defects detected in the image.</p>
                    </div>
                ) : (
                    <table className="w-full text-sm text-left text-gray-300">
                        <thead className="text-xs text-gray-400 uppercase bg-gray-700/50 sticky top-0">
                            <tr>
                                <th scope="col" className="w-12 px-4 py-3"><span className="sr-only">Expand</span></th>
                                <th scope="col" className="px-4 py-3">Type</th>
                                <th scope="col" className="px-4 py-3">Severity</th>
                                <th scope="col" className="px-4 py-3">Confidence</th>
                                <th scope="col" className="px-4 py-3">Affected Area</th>
                            </tr>
                        </thead>
                        <tbody>
                            {defects.map((defect, index) => (
                                <Fragment key={index}>
                                    <tr className="border-b border-gray-700 hover:bg-gray-700/30 cursor-pointer" onClick={() => handleToggle(index)}>
                                        <td className="px-4 py-3 text-center">
                                            <button className="p-1 rounded-full hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-[#FFDF00]">
                                                <ChevronDownIcon className={`w-5 h-5 text-gray-400 transition-transform transform ${expandedIndex === index ? 'rotate-0' : '-rotate-90'}`} />
                                            </button>
                                        </td>
                                        <td className="px-4 py-3 font-medium">{defect.defectType}</td>
                                        <td className="px-4 py-3">
                                            <SeverityBadge severity={defect.severity} />
                                        </td>
                                        <td className="px-4 py-3">{(defect.confidence * 100).toFixed(1)}%</td>
                                        <td className="px-4 py-3">
                                            {defect.affectedAreaPercentage != null ? `${defect.affectedAreaPercentage.toFixed(1)}%` : 'N/A'}
                                        </td>
                                    </tr>
                                    {expandedIndex === index && (
                                        <tr className="bg-gray-900/50">
                                            <td colSpan={5} className="px-4 py-3">
                                                <div className="pl-12 text-gray-400 space-y-2">
                                                    <p><span className="font-semibold text-gray-300">AI Observation:</span> {defect.description}</p>
                                                    <p><span className="font-semibold text-gray-300">Defect Definition:</span> {DEFECT_DESCRIPTIONS[defect.defectType] || 'No description available.'}</p>
                                                </div>
                                            </td>
                                        </tr>
                                    )}
                                </Fragment>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    );
};

export default DefectTable;