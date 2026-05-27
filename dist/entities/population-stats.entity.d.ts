import { GeographicUnit } from './geographic-unit.entity';
export declare class PopulationStats {
    id: number;
    geo_unit_id: number;
    year: number;
    total: number;
    urban: number;
    rural: number;
    male: number;
    female: number;
    density: number;
    geoUnit: GeographicUnit;
}
