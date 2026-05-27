import { GeographicUnit } from './geographic-unit.entity';
export declare class Employment {
    id: number;
    geo_unit_id: number;
    year: number;
    total_15plus: number;
    labor_force: number;
    occupied: number;
    unemployed: number;
    inactive: number;
    participation_rate: number;
    inactivity_rate: number;
    geoUnit: GeographicUnit;
}
