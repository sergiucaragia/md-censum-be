import { Repository } from 'typeorm';
import { GeographicUnit } from '../entities/geographic-unit.entity';
export declare class LocationsService {
    private readonly geoUnitRepo;
    constructor(geoUnitRepo: Repository<GeographicUnit>);
    getLocations(type?: string): Promise<GeographicUnit[]>;
    getLocationsTree(): Promise<any[]>;
    searchLocations(q: string, type?: string, limit?: number): Promise<any[]>;
    getLocation(cuatm: string): Promise<any>;
}
