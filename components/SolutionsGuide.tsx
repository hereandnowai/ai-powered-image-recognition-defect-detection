import React from 'react';
import { SOLUTIONS_DATA } from '../constants';
import { BookOpenIcon } from './icons/BookOpenIcon';

const SolutionsGuide: React.FC = () => {
    return (
        <div className="bg-gray-800 border border-gray-700 rounded-xl shadow-2xl p-6 lg:p-8">
            <div className="flex items-center space-x-3 mb-6">
                <BookOpenIcon className="h-8 w-8 text-[#FFDF00]" />
                <h2 className="text-2xl font-bold text-gray-100">Defect Repair & Solutions Guide</h2>
            </div>

            <div className="overflow-x-auto relative shadow-md rounded-lg">
                <table className="w-full text-sm text-left text-gray-300">
                    <thead className="text-xs text-gray-200 uppercase bg-gray-700/50">
                        <tr>
                            <th scope="col" className="px-6 py-4">
                                Defect Type
                            </th>
                            <th scope="col" className="px-6 py-4">
                                Recommended Repair Action
                            </th>
                            <th scope="col" className="px-6 py-4">
                                Alternative / Preventive Solution
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {SOLUTIONS_DATA.map((item, index) => (
                            <tr key={index} className="border-b border-gray-700 bg-gray-800 hover:bg-gray-700/50">
                                <th scope="row" className="px-6 py-4 font-bold text-[#FFDF00] whitespace-nowrap">
                                    {item.defectType}
                                </th>
                                <td className="px-6 py-4">
                                    {item.repairAction}
                                </td>
                                <td className="px-6 py-4">
                                    {item.alternativeSolution}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default SolutionsGuide;