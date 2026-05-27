import { InfographicsService } from './infographics.service';
export declare class InfographicsController {
    private readonly svc;
    constructor(svc: InfographicsService);
    listInfographics(): {
        success: boolean;
        count: number;
        data: {
            slug: string;
            title: string;
            description: string;
            data_type: string;
            geo_level: string;
        }[];
    };
    getInfographicData(slug: string, cuatm?: string): Promise<{
        success: boolean;
        infographic: {
            slug: string;
            title: string;
            description: string;
            data_type: string;
            geo_level: string;
        };
        cuatm: string;
        count: number;
        data: any[];
    }>;
    getInfographic(slug: string): {
        success: boolean;
        data: {
            slug: string;
            title: string;
            description: string;
            data_type: string;
            geo_level: string;
        };
    };
}
