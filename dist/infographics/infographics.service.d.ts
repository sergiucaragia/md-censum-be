import { Repository } from 'typeorm';
import { PopulationHistory } from '../entities/population-history.entity';
import { AgeDistribution } from '../entities/age-distribution.entity';
import { PopulationStats } from '../entities/population-stats.entity';
import { Ethnicity } from '../entities/ethnicity.entity';
import { LanguageData } from '../entities/language-data.entity';
import { Religion } from '../entities/religion.entity';
import { Education } from '../entities/education.entity';
import { Employment } from '../entities/employment.entity';
import { EconomicSectors } from '../entities/economic-sectors.entity';
import { Occupation } from '../entities/occupation.entity';
export declare const CATALOG: {
    slug: string;
    title: string;
    description: string;
    data_type: string;
    geo_level: string;
}[];
export declare class InfographicsService {
    private readonly populationHistoryRepo;
    private readonly ageDistributionRepo;
    private readonly populationStatsRepo;
    private readonly ethnicityRepo;
    private readonly languageDataRepo;
    private readonly religionRepo;
    private readonly educationRepo;
    private readonly employmentRepo;
    private readonly economicSectorsRepo;
    private readonly occupationRepo;
    constructor(populationHistoryRepo: Repository<PopulationHistory>, ageDistributionRepo: Repository<AgeDistribution>, populationStatsRepo: Repository<PopulationStats>, ethnicityRepo: Repository<Ethnicity>, languageDataRepo: Repository<LanguageData>, religionRepo: Repository<Religion>, educationRepo: Repository<Education>, employmentRepo: Repository<Employment>, economicSectorsRepo: Repository<EconomicSectors>, occupationRepo: Repository<Occupation>);
    listInfographics(): {
        slug: string;
        title: string;
        description: string;
        data_type: string;
        geo_level: string;
    }[];
    getInfographic(slug: string): {
        slug: string;
        title: string;
        description: string;
        data_type: string;
        geo_level: string;
    };
    fetchData(slug: string, cuatm: string): Promise<any[]>;
}
