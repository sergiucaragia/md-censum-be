import { LocationsService } from "./locations.service";
import { ProfileService } from "../profile/profile.service";
export declare class LocationsController {
    private readonly svc;
    private readonly profileSvc;
    constructor(svc: LocationsService, profileSvc: ProfileService);
    search(q: string, type?: string, limit?: string): Promise<{
        success: boolean;
        count: number;
        data: any[];
    }>;
    getTree(): Promise<{
        success: boolean;
        data: any[];
    }>;
    getLocations(type?: string): Promise<{
        success: boolean;
        count: number;
        data: import("../entities/geographic-unit.entity").GeographicUnit[];
    }>;
    getLocationProfile(cuatm: string): Promise<{
        success: boolean;
        data: {
            metadata: any;
            population: import("../entities/population-stats.entity").PopulationStats[];
            age_distribution: import("../entities/age-distribution.entity").AgeDistribution[];
            marital_status: import("../entities/marital-status.entity").MaritalStatus[];
            birth_place: import("../entities/birth-place.entity").BirthPlace[];
            ethnicity: import("../entities/ethnicity.entity").Ethnicity[];
            ethnicity_secondary: import("../entities/ethnicity-secondary.entity").EthnicitySecondary[];
            language: import("../entities/language-data.entity").LanguageData[];
            religion: import("../entities/religion.entity").Religion[];
            education: import("../entities/education.entity").Education[];
            continuing_education: import("../entities/continuing-education.entity").ContinuingEducation[];
            literacy: import("../entities/literacy.entity").Literacy[];
            employment: import("../entities/employment.entity").Employment[];
            economic_sectors: import("../entities/economic-sectors.entity").EconomicSectors[];
            occupation: import("../entities/occupation.entity").Occupation[];
            work_location: import("../entities/work-location.entity").WorkLocation[];
            difficulties: any;
        };
    }>;
    getLocation(cuatm: string): Promise<{
        success: boolean;
        data: any;
    }>;
}
