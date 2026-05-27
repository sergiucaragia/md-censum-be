import { GeographicUnit } from './geographic-unit.entity';
export declare class EconomicSectors {
    id: number;
    geo_unit_id: number;
    year: number;
    sector: string;
    count: number;
    percent: number;
    geoUnit: GeographicUnit;
}
