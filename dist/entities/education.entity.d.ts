import { GeographicUnit } from './geographic-unit.entity';
export declare class Education {
    id: number;
    geo_unit_id: number;
    year: number;
    level: string;
    total: number;
    percent: number;
    male: number;
    female: number;
    urban: number;
    rural: number;
    geoUnit: GeographicUnit;
}
