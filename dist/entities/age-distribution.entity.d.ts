import { GeographicUnit } from './geographic-unit.entity';
export declare class AgeDistribution {
    id: number;
    geo_unit_id: number;
    year: number;
    age_group: string;
    total: number;
    male: number;
    female: number;
    urban: number;
    rural: number;
    geoUnit: GeographicUnit;
}
