import { GeographicUnit } from './geographic-unit.entity';
export declare class Occupation {
    id: number;
    geo_unit_id: number;
    year: number;
    occupation_group: string;
    persons: number;
    percent: number;
    geoUnit: GeographicUnit;
}
