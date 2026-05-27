import { GeographicUnit } from './geographic-unit.entity';
export declare class LanguageData {
    id: number;
    geo_unit_id: number;
    year: number;
    type: string;
    language: string;
    total: number;
    urban: number;
    rural: number;
    geoUnit: GeographicUnit;
}
