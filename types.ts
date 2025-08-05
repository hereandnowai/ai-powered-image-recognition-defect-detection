export enum DefectType {
    SCRATCH = 'Scratch',
    CRACK = 'Crack',
    DENT = 'Dent',
    HOLE = 'Hole',
    DISCOLORATION = 'Discoloration',
    MISALIGNMENT = 'Misalignment',
    MISSING_PART = 'Missing Part',
    SMUDGE_RESIDUE = 'Smudge/Residue',
    WARPING = 'Warping',
    OTHER = 'Other'
}

export enum Severity {
    MINOR = 'Minor',
    MAJOR = 'Major',
    CRITICAL = 'Critical'
}

export interface BoundingBox {
    x: number; // normalized 0-1
    y: number; // normalized 0-1
    width: number; // normalized 0-1
    height: number; // normalized 0-1
}

export interface Defect {
    defectType: DefectType;
    severity: Severity;
    confidence: number;
    description: string;
    boundingBox: BoundingBox;
    affectedAreaPercentage?: number;
}

export enum ActiveTab {
    INSPECTOR,
    DASHBOARD,
    SOLUTIONS
}