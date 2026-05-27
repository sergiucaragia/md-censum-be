import { CensusService } from './census.service';
export declare class CensusController {
    private readonly svc;
    constructor(svc: CensusService);
    getGeoUnits(): Promise<{
        success: boolean;
        count: number;
        data: import("../entities/geographic-unit.entity").GeographicUnit[];
    }>;
    getGeoUnit(cuatm: string): Promise<{
        success: boolean;
        data: import("../entities/geographic-unit.entity").GeographicUnit;
    }>;
    getPopulationHistory(): Promise<{
        success: boolean;
        count: number;
        data: import("../entities/population-history.entity").PopulationHistory[];
    }>;
    getPopulationByRaions(year?: string): Promise<{
        success: boolean;
        count: number;
        data: any[];
    }>;
    getPopulationStats(cuatm: string): Promise<{
        success: boolean;
        data: any[];
    }>;
    getAgeDistribution(cuatm: string): Promise<{
        success: boolean;
        count: number;
        data: import("../entities/age-distribution.entity").AgeDistribution[];
    }>;
    getMaritalStatus(cuatm: string): Promise<{
        success: boolean;
        data: import("../entities/marital-status.entity").MaritalStatus[];
    }>;
    getEthnicitySecondary(cuatm: string): Promise<{
        success: boolean;
        count: number;
        data: import("../entities/ethnicity-secondary.entity").EthnicitySecondary[];
    }>;
    getEthnicity(cuatm: string): Promise<{
        success: boolean;
        count: number;
        data: import("../entities/ethnicity.entity").Ethnicity[];
    }>;
    getReligion(cuatm: string): Promise<{
        success: boolean;
        count: number;
        data: import("../entities/religion.entity").Religion[];
    }>;
    getLanguage(cuatm: string): Promise<{
        success: boolean;
        count: number;
        data: import("../entities/language-data.entity").LanguageData[];
    }>;
    getEducation(cuatm: string): Promise<{
        success: boolean;
        count: number;
        data: import("../entities/education.entity").Education[];
    }>;
    getContinuingEducation(cuatm: string): Promise<{
        success: boolean;
        count: number;
        data: import("../entities/continuing-education.entity").ContinuingEducation[];
    }>;
    getLiteracy(cuatm?: string): Promise<{
        success: boolean;
        count: number;
        data: import("../entities/literacy.entity").Literacy[];
    }>;
    getEmployment(cuatm: string): Promise<{
        success: boolean;
        data: import("../entities/employment.entity").Employment[];
    }>;
    getEconomicSectors(cuatm: string): Promise<{
        success: boolean;
        count: number;
        data: import("../entities/economic-sectors.entity").EconomicSectors[];
    }>;
    getOccupation(cuatm: string): Promise<{
        success: boolean;
        count: number;
        data: import("../entities/occupation.entity").Occupation[];
    }>;
    getWorkLocation(year?: string): Promise<{
        success: boolean;
        count: number;
        data: import("../entities/work-location.entity").WorkLocation[];
    }>;
    getBirthPlace(cuatm: string): Promise<{
        success: boolean;
        data: import("../entities/birth-place.entity").BirthPlace[];
    }>;
}
