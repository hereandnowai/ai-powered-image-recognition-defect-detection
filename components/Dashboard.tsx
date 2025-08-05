
import React from 'react';
import { 
    STATS_CARDS,
    DEFECT_DISTRIBUTION_DATA,
    DEFECT_TREND_DATA,
    RECENT_ACTIVITY_DATA,
    DEFECT_TYPE_BREAKDOWN
} from '../constants';

import { ChevronUpIcon, ChevronDownIcon } from './icons/ChevronDownIcon';
import { CheckCircleIcon } from './icons/CheckCircleIcon';
import { ExclamationCircleIcon } from './icons/ExclamationCircleIcon';
import { ClockIcon } from './icons/ClockIcon';
import { ChartBarIcon } from './icons/ChartBarIcon';
import { ChartPieIcon } from './icons/ChartPieIcon';
import { TrendingUpIcon } from './icons/TrendingUpIcon';
import { ListBulletIcon } from './icons/ListBulletIcon';
import { UserCircleIcon } from './icons/UserCircleIcon';
import { DocumentTextIcon } from './icons/DocumentTextIcon';

import PieChart from './charts/PieChart';
import BarChart from './charts/BarChart';
import LineChart from './charts/LineChart';

const ICONS: { [key: string]: React.FC<React.SVGProps<SVGSVGElement>> } = {
    CheckCircle: CheckCircleIcon,
    ExclamationCircle: ExclamationCircleIcon,
    Clock: ClockIcon,
    ChartBar: ChartBarIcon,
    ChartPie: ChartPieIcon,
    TrendingUp: TrendingUpIcon,
    ListBullet: ListBulletIcon,
    UserCircle: UserCircleIcon,
    DocumentText: DocumentTextIcon,
};

const ACTIVITY_ICONS: { [key: string]: React.FC<React.SVGProps<SVGSVGElement>> } = {
    user: UserCircleIcon,
    alert: ExclamationCircleIcon,
    system: DocumentTextIcon,
    info: CheckCircleIcon,
};

const StatCard: React.FC<typeof STATS_CARDS[0]> = ({ title, value, change, changeType, icon }) => {
    const IconComponent = ICONS[icon];
    const isIncrease = changeType === 'increase';
    
    // Determine if the change is "good" or "bad" for color coding
    const isGoodChange = (title.includes('Rate') && isIncrease) || (title.includes('Time') && !isIncrease);

    return (
        <div className="bg-gray-800 rounded-xl shadow-lg p-5 border border-gray-700 hover:border-[#FFDF00]/50 transition-all duration-300 flex items-start space-x-4">
            <div className={`p-3 rounded-lg bg-gray-700/50`}>
                 {IconComponent && <IconComponent className="w-6 h-6 text-[#FFDF00]" />}
            </div>
            <div>
                <p className="text-sm font-medium text-gray-400">{title}</p>
                <div className="mt-1 flex items-baseline space-x-2">
                     <p className="text-2xl font-semibold text-gray-100">{value}</p>
                    {change && (
                        <span className={`flex items-center text-xs font-semibold ${isGoodChange ? 'text-green-400' : 'text-red-400'}`}>
                            {isIncrease ? <ChevronUpIcon className="w-3 h-3" /> : <ChevronDownIcon className="w-3 h-3" />}
                            {change}
                        </span>
                    )}
                </div>
            </div>
        </div>
    );
};

const ChartCard: React.FC<{title: string, icon: string, children: React.ReactNode}> = ({ title, icon, children }) => {
    const IconComponent = ICONS[icon];
    return (
        <div className="bg-gray-800 rounded-xl shadow-lg p-5 border border-gray-700 flex flex-col h-full">
            <div className="flex items-center space-x-2 mb-4">
                {IconComponent && <IconComponent className="w-5 h-5 text-gray-400" />}
                <h3 className="text-md font-semibold text-gray-200">{title}</h3>
            </div>
            <div className="flex-grow flex items-center justify-center">
                {children}
            </div>
        </div>
    )
}

const Dashboard: React.FC = () => {
    return (
        <div className="w-full space-y-6">
            <h2 className="text-2xl font-bold text-gray-100">QA Dashboard</h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {STATS_CARDS.map((kpi, index) => (
                    <StatCard key={index} {...kpi} />
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                    <ChartCard title="Weekly Defect Trend" icon="TrendingUp">
                        <LineChart data={DEFECT_TREND_DATA} color="#FFDF00" />
                    </ChartCard>
                </div>
                 <ChartCard title="Defect Distribution" icon="ChartPie">
                    <PieChart data={DEFECT_DISTRIBUTION_DATA} />
                </ChartCard>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
                 <div className="lg:col-span-3">
                    <ChartCard title="Defect Type Breakdown" icon="ChartBar">
                        <BarChart data={DEFECT_TYPE_BREAKDOWN} />
                    </ChartCard>
                </div>
                <div className="lg:col-span-2">
                     <ChartCard title="Recent Activity" icon="ListBullet">
                        <div className="space-y-4 w-full h-64 overflow-y-auto pr-2">
                            {RECENT_ACTIVITY_DATA.map((item, index) => {
                                const IconComponent = ACTIVITY_ICONS[item.type];
                                const iconColor = item.type === 'alert' ? 'text-red-400' : item.type === 'info' ? 'text-green-400' : 'text-[#FFDF00]';
                                return (
                                <div key={index} className="flex items-start space-x-3">
                                    <IconComponent className={`w-5 h-5 mt-1 flex-shrink-0 ${iconColor}`} />
                                    <div>
                                        <p className="text-sm text-gray-300">{item.text}</p>
                                        <p className="text-xs text-gray-500">{item.time}</p>
                                    </div>
                                </div>
                            )})}
                        </div>
                    </ChartCard>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;