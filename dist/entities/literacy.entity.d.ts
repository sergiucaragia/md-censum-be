import { GeographicUnit } from './geographic-unit.entity';
export declare class Literacy {
    id: number;
    geo_unit_id: number;
    year: number;
    age_group: string;
    total_10plus: number;
    literate: number;
    illiterate: number;
    geoUnit: GeographicUnit;
}
