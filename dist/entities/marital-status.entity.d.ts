import { GeographicUnit } from './geographic-unit.entity';
export declare class MaritalStatus {
    id: number;
    geo_unit_id: number;
    year: number;
    total_15plus: number;
    never_married: number;
    never_married_m: number;
    never_married_f: number;
    married: number;
    married_m: number;
    married_f: number;
    widowed: number;
    widowed_m: number;
    widowed_f: number;
    divorced: number;
    divorced_m: number;
    divorced_f: number;
    geoUnit: GeographicUnit;
}
