import { GeographicUnit } from './geographic-unit.entity';
export declare class Ethnicity {
    id: number;
    geo_unit_id: number;
    year: number;
    ethnicity_name: string;
    count: number;
    geoUnit: GeographicUnit;
}
