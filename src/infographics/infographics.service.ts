import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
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

export const CATALOG = [
  { slug: 'population-history',  title: 'Evoluția populației (1959–2024)',             description: 'Populația totală, urbană și rurală la fiecare recensământ.',                           data_type: 'time_series',  geo_level: 'national' },
  { slug: 'population-pyramid',  title: 'Piramida vârstelor (2024)',                   description: 'Distribuția populației pe grupe de vârstă și sex.',                                   data_type: 'age_pyramid',  geo_level: 'any' },
  { slug: 'population-by-region',title: 'Populația pe raioane (2024)',                 description: 'Total, urban, rural pentru fiecare raion și municipiu.',                              data_type: 'bar_chart',    geo_level: 'raion' },
  { slug: 'ethnic-composition',  title: 'Componența etnică (2024)',                    description: 'Distribuția populației după etnie la nivel național.',                                data_type: 'pie_chart',    geo_level: 'national' },
  { slug: 'language-distribution',title: 'Limbă maternă și vorbită (2024)',            description: 'Limbile materne și vorbite cel mai frecvent la nivel național.',                      data_type: 'grouped_bar',  geo_level: 'national' },
  { slug: 'religion-distribution',title: 'Distribuția religioasă (2024)',              description: 'Apartenența religioasă a populației la nivel național.',                             data_type: 'pie_chart',    geo_level: 'national' },
  { slug: 'education-levels',    title: 'Nivelul de instruire (2024)',                 description: 'Distribuția populației după nivelul cel mai înalt de educație absolvit.',             data_type: 'bar_chart',    geo_level: 'national' },
  { slug: 'employment-status',   title: 'Statutul pe piața muncii (2024)',             description: 'Forță de muncă, ocupați, șomeri și inactivi la nivel național.',                     data_type: 'donut_chart',  geo_level: 'national' },
  { slug: 'economic-sectors',    title: 'Sectoare de activitate economică (2024)',     description: 'Repartizarea persoanelor ocupate pe sectoare economice.',                             data_type: 'bar_chart',    geo_level: 'national' },
  { slug: 'occupation-groups',   title: 'Grupe de ocupații (2024)',                    description: 'Distribuția ocupaților pe grupe majore de ocupații.',                                 data_type: 'bar_chart',    geo_level: 'national' },
];

const SLUG_MAP = Object.fromEntries(CATALOG.map(c => [c.slug, c]));

@Injectable()
export class InfographicsService {
  constructor(
    @InjectRepository(PopulationHistory)
    private readonly populationHistoryRepo: Repository<PopulationHistory>,
    @InjectRepository(AgeDistribution)
    private readonly ageDistributionRepo: Repository<AgeDistribution>,
    @InjectRepository(PopulationStats)
    private readonly populationStatsRepo: Repository<PopulationStats>,
    @InjectRepository(Ethnicity)
    private readonly ethnicityRepo: Repository<Ethnicity>,
    @InjectRepository(LanguageData)
    private readonly languageDataRepo: Repository<LanguageData>,
    @InjectRepository(Religion)
    private readonly religionRepo: Repository<Religion>,
    @InjectRepository(Education)
    private readonly educationRepo: Repository<Education>,
    @InjectRepository(Employment)
    private readonly employmentRepo: Repository<Employment>,
    @InjectRepository(EconomicSectors)
    private readonly economicSectorsRepo: Repository<EconomicSectors>,
    @InjectRepository(Occupation)
    private readonly occupationRepo: Repository<Occupation>,
  ) {}

  listInfographics() {
    return CATALOG;
  }

  getInfographic(slug: string) {
    return SLUG_MAP[slug] ?? null;
  }

  async fetchData(slug: string, cuatm: string) {
    switch (slug) {
      case 'population-history':
        return this.populationHistoryRepo.find({ order: { census_year: 'ASC' } });

      case 'population-pyramid':
        return this.ageDistributionRepo
          .createQueryBuilder('ad')
          .select(['ad.year', 'ad.age_group', 'ad.total', 'ad.male', 'ad.female', 'ad.urban', 'ad.rural'])
          .innerJoin('ad.geoUnit', 'gu')
          .where('gu.cuatm = :cuatm', { cuatm })
          .orderBy('ad.year', 'DESC')
          .addOrderBy('ad.age_group', 'ASC')
          .getMany();

      case 'population-by-region':
        return this.populationStatsRepo
          .createQueryBuilder('ps')
          .select('gu.cuatm', 'cuatm')
          .addSelect('gu.name', 'name')
          .addSelect('ps.year', 'year')
          .addSelect('ps.total', 'total')
          .addSelect('ps.urban', 'urban')
          .addSelect('ps.rural', 'rural')
          .addSelect('ps.male', 'male')
          .addSelect('ps.female', 'female')
          .addSelect('ps.density', 'density')
          .innerJoin('ps.geoUnit', 'gu')
          .where("gu.type IN ('raion','municipiu')")
          .andWhere('ps.year = :year', { year: 2024 })
          .orderBy('ps.total', 'DESC')
          .getRawMany();

      case 'ethnic-composition':
        return this.ethnicityRepo
          .createQueryBuilder('e')
          .select(['e.ethnicity_name', 'e.count'])
          .innerJoin('e.geoUnit', 'gu')
          .where('gu.cuatm = :cuatm', { cuatm })
          .andWhere('e.year = :year', { year: 2024 })
          .orderBy('e.count', 'DESC')
          .getMany();

      case 'language-distribution':
        return this.languageDataRepo
          .createQueryBuilder('l')
          .select(['l.type', 'l.language', 'l.total'])
          .innerJoin('l.geoUnit', 'gu')
          .where('gu.cuatm = :cuatm', { cuatm })
          .andWhere('l.year = :year', { year: 2024 })
          .andWhere("l.type IN ('mother','spoken')")
          .orderBy('l.type', 'ASC')
          .addOrderBy('l.total', 'DESC')
          .getMany();

      case 'religion-distribution':
        return this.religionRepo
          .createQueryBuilder('r')
          .select(['r.religion_name', 'r.count'])
          .innerJoin('r.geoUnit', 'gu')
          .where('gu.cuatm = :cuatm', { cuatm })
          .andWhere('r.year = :year', { year: 2024 })
          .orderBy('r.count', 'DESC')
          .getMany();

      case 'education-levels':
        return this.educationRepo
          .createQueryBuilder('e')
          .select(['e.year', 'e.level', 'e.total', 'e.percent', 'e.male', 'e.female', 'e.urban', 'e.rural'])
          .innerJoin('e.geoUnit', 'gu')
          .where('gu.cuatm = :cuatm', { cuatm })
          .orderBy('e.year', 'DESC')
          .getMany();

      case 'employment-status':
        return this.employmentRepo
          .createQueryBuilder('em')
          .select([
            'em.year', 'em.total_15plus', 'em.labor_force', 'em.occupied',
            'em.unemployed', 'em.inactive', 'em.participation_rate', 'em.inactivity_rate',
          ])
          .innerJoin('em.geoUnit', 'gu')
          .where('gu.cuatm = :cuatm', { cuatm })
          .orderBy('em.year', 'DESC')
          .getMany();

      case 'economic-sectors':
        return this.economicSectorsRepo
          .createQueryBuilder('es')
          .select(['es.year', 'es.sector', 'es.count', 'es.percent'])
          .innerJoin('es.geoUnit', 'gu')
          .where('gu.cuatm = :cuatm', { cuatm })
          .orderBy('es.year', 'DESC')
          .addOrderBy('es.count', 'DESC')
          .getMany();

      case 'occupation-groups':
        return this.occupationRepo
          .createQueryBuilder('o')
          .select(['o.year', 'o.occupation_group', 'o.persons', 'o.percent'])
          .innerJoin('o.geoUnit', 'gu')
          .where('gu.cuatm = :cuatm', { cuatm })
          .orderBy('o.year', 'DESC')
          .addOrderBy('o.persons', 'DESC')
          .getMany();

      default:
        return null;
    }
  }
}
