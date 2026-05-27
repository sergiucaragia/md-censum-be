import { GeographicUnit } from './geographic-unit.entity';
export declare class Religion {
    id: number;
    geo_unit_id: number;
    year: number;
    religion_name: string;
    count: number;
    geoUnit: GeographicUnit;
}
