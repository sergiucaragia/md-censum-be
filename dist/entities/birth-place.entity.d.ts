import { GeographicUnit } from './geographic-unit.entity';
export declare class BirthPlace {
    id: number;
    geo_unit_id: number;
    year: number;
    total: number;
    total_declared: number;
    born_in_moldova: number;
    born_abroad: number;
    not_declared: number;
    same_locality: number;
    same_raion_diff_locality: number;
    diff_raion_municipiu: number;
    geoUnit: GeographicUnit;
}
