import { GeographicUnit } from './geographic-unit.entity';
export declare class EthnicitySecondary {
    id: number;
    geo_unit_id: number;
    year: number;
    first_ethnicity: string;
    second_ethnicity: string;
    persons: number;
    percent: number;
    geoUnit: GeographicUnit;
}
