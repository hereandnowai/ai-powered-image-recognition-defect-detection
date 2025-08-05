import { Severity, DefectType } from './types';

export const SEVERITY_COLORS: Record<Severity, string> = {
    [Severity.MINOR]: 'border-teal-400 text-teal-400',
    [Severity.MAJOR]: 'border-amber-400 text-amber-400',
    [Severity.CRITICAL]: 'border-red-500 text-red-500',
};

export const SEVERITY_BG_COLORS: Record<Severity, string> = {
    [Severity.MINOR]: 'bg-teal-500/10',
    [Severity.MAJOR]: 'bg-amber-500/10',
    [Severity.CRITICAL]: 'bg-red-500/10',
};


export const DEFECT_DESCRIPTIONS: Record<DefectType, string> = {
    [DefectType.SCRATCH]: 'Thin surface damage on the product.',
    [DefectType.CRACK]: 'A break or fracture in the material.',
    [DefectType.DENT]: 'A depressed area on the surface, typically due to impact.',
    [DefectType.HOLE]: 'An unintended gap or opening through the product.',
    [DefectType.DISCOLORATION]: 'An unintended variation in color, often due to coating or material issues.',
    [DefectType.MISALIGNMENT]: 'One or more components are not correctly aligned as per specifications.',
    [DefectType.MISSING_PART]: 'A part or component that should be present is missing.',
    [DefectType.SMUDGE_RESIDUE]: 'Unclean marks, smudges, or leftover residue on the surface.',
    [DefectType.WARPING]: 'Deformation or distortion from the product\'s original shape.',
    [DefectType.OTHER]: 'An unclassified or unknown defect has been detected.',
};

// --- New Dashboard Data ---

export const STATS_CARDS = [
    { title: 'Pass/Fail Rate', value: '98.1%', change: '+0.2%', changeType: 'increase', icon: 'CheckCircle' },
    { title: 'Defects Per Minute', value: '1.3', change: '-0.5', changeType: 'decrease', icon: 'ExclamationCircle' },
    { title: 'Avg. Inspection Time', value: '1.8s', change: '-0.2s', changeType: 'decrease', icon: 'Clock' },
    { title: 'Total Defects (24h)', value: '1,872', change: '+124', changeType: 'increase', icon: 'ChartBar' },
];

export const DEFECT_DISTRIBUTION_DATA = [
    { name: DefectType.SCRATCH, value: 40, color: '#FFDF00' }, // Primary
    { name: DefectType.DISCOLORATION, value: 25, color: '#008080' }, // Teal
    { name: DefectType.CRACK, value: 15, color: '#fbbf24' }, // amber-400
    { name: DefectType.DENT, value: 10, color: '#f87171' }, // red-400
    { name: DefectType.OTHER, value: 10, color: '#9ca3af' }, // gray-400
];

export const DEFECT_TREND_DATA = [
  { name: 'Mon', Defects: 22 },
  { name: 'Tue', Defects: 25 },
  { name: 'Wed', Defects: 18 },
  { name: 'Thu', Defects: 32 },
  { name: 'Fri', Defects: 28 },
  { name: 'Sat', Defects: 35 },
  { name: 'Sun', Defects: 31 },
];

export const RECENT_ACTIVITY_DATA = [
    { icon: 'UserCircle', text: 'QA-Manager-1 triggered a manual inspection on Line 3.', time: '2m ago', type: 'user' },
    { icon: 'ExclamationCircle', text: 'Critical defect (Crack) detected. Line 2 paused automatically.', time: '5m ago', type: 'alert' },
    { icon: 'DocumentText', text: 'Shift-A summary report was downloaded by Supervisor-2.', time: '15m ago', type: 'system' },
    { icon: 'CheckCircle', text: 'Model v1.2 achieved 99.1% accuracy on the last batch.', time: '1h ago', type: 'info' },
    { icon: 'UserCircle', text: 'Operator-5 started webcam stream for spot checks.', time: '2h ago', type: 'user' },
];

export const DEFECT_TYPE_BREAKDOWN = [
    { name: DefectType.SCRATCH, value: 45, color: '#FFDF00' },
    { name: DefectType.CRACK, value: 22, color: '#fbbf24' },
    { name: DefectType.DENT, value: 18, color: '#f87171' },
    { name: DefectType.DISCOLORATION, value: 35, color: '#008080' },
    { name: DefectType.HOLE, value: 5, color: '#ef4444' },
    { name: DefectType.MISALIGNMENT, value: 12, color: '#fbbf24' },
    { name: DefectType.OTHER, value: 8, color: '#9ca3af' },
];

export const SOLUTIONS_DATA = [
  { defectType: 'Open Wire', repairAction: 'Re-crimp and reinsert wire', alternativeSolution: 'Use crimp force sensors + add pull-test station' },
  { defectType: 'Short Circuit', repairAction: 'Remove excess solder and clean board', alternativeSolution: 'Redesign trace spacing, use solder mask' },
  { defectType: 'Loose Connector', repairAction: 'Reseat connector with locking clip', alternativeSolution: 'Use locking-type connectors (Molex, JST, etc.)' },
  { defectType: 'Burnt Wire', repairAction: 'Cut and replace affected wire section', alternativeSolution: 'Use higher gauge wire or fuse protection' },
  { defectType: 'Corrosion', repairAction: 'Clean with isopropyl alcohol, apply sealant', alternativeSolution: 'Add conformal coating to prevent moisture ingress' },
  { defectType: 'Frayed Wire', repairAction: 'Trim and re-strip insulation, re-crimp', alternativeSolution: 'Use braided sleeving or heat-shrink protection' },
  { defectType: 'Broken Trace', repairAction: 'Solder jumper wire across broken section', alternativeSolution: 'Improve PCB quality control or plating thickness' },
  { defectType: 'Solder Crack', repairAction: 'Reflow solder with proper heat profile', alternativeSolution: 'Review soldering temperature/time control' },
  { defectType: 'Tombstoning', repairAction: 'Reflow component using hot-air or IR station', alternativeSolution: 'Adjust paste volume or use thermal pad design' },
];