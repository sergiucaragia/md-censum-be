import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { GeographicUnit } from '../entities/geographic-unit.entity';
import { PopulationHistory } from '../entities/population-history.entity';
import { PopulationStats } from '../entities/population-stats.entity';
import { AgeDistribution } from '../entities/age-distribution.entity';
import { MaritalStatus } from '../entities/marital-status.entity';
import { Ethnicity } from '../entities/ethnicity.entity';
import { EthnicitySecondary } from '../entities/ethnicity-secondary.entity';
import { Religion } from '../entities/religion.entity';
import { LanguageData } from '../entities/language-data.entity';
import { Education } from '../entities/education.entity';
import { ContinuingEducation } from '../entities/continuing-education.entity';
import { Literacy } from '../entities/literacy.entity';
import { Employment } from '../entities/employment.entity';
import { EconomicSectors } from '../entities/economic-sectors.entity';
import { Occupation } from '../entities/occupation.entity';
import { WorkLocation } from '../entities/work-location.entity';
import { BirthPlace } from '../entities/birth-place.entity';

@Injectable()
export class ProfileService {
  constructor(
    @InjectRepository(GeographicUnit)
    private readonly geoUnitRepo: Repository<GeographicUnit>,
    @InjectRepository(PopulationHistory)
    private readonly populationHistoryRepo: Repository<PopulationHistory>,
    @InjectRepository(PopulationStats)
    private readonly populationStatsRepo: Repository<PopulationStats>,
    @InjectRepository(AgeDistribution)
    private readonly ageDistributionRepo: Repository<AgeDistribution>,
    @InjectRepository(MaritalStatus)
    private readonly maritalStatusRepo: Repository<MaritalStatus>,
    @InjectRepository(Ethnicity)
    private readonly ethnicityRepo: Repository<Ethnicity>,
    @InjectRepository(EthnicitySecondary)
    private readonly ethnicitySecondaryRepo: Repository<EthnicitySecondary>,
    @InjectRepository(Religion)
    private readonly religionRepo: Repository<Religion>,
    @InjectRepository(LanguageData)
    private readonly languageDataRepo: Repository<LanguageData>,
    @InjectRepository(Education)
    private readonly educationRepo: Repository<Education>,
    @InjectRepository(ContinuingEducation)
    private readonly continuingEducationRepo: Repository<ContinuingEducation>,
    @InjectRepository(Literacy)
    private readonly literacyRepo: Repository<Literacy>,
    @InjectRepository(Employment)
    private readonly employmentRepo: Repository<Employment>,
    @InjectRepository(EconomicSectors)
    private readonly economicSectorsRepo: Repository<EconomicSectors>,
    @InjectRepository(Occupation)
    private readonly occupationRepo: Repository<Occupation>,
    @InjectRepository(WorkLocation)
    private readonly workLocationRepo: Repository<WorkLocation>,
    @InjectRepository(BirthPlace)
    private readonly birthPlaceRepo: Repository<BirthPlace>,
  ) {}

  async getProfile(cuatm: string) {
    const [
      metaRow,
      populationHistoryRows,
      populationRows,
      ageRows,
      maritalRows,
      birthRows,
      ethnicityRows,
      ethnicitySecRows,
      languageRows,
      religionRows,
      educationRows,
      contEduRows,
      literacyRows,
      employmentRows,
      economicRows,
      occupationRows,
      workLocationRows,
    ] = await Promise.all([
      this.geoUnitRepo
        .createQueryBuilder('gu')
        .select('gu.id', 'id')
        .addSelect('gu.cuatm', 'cuatm')
        .addSelect('gu.name', 'name')
        .addSelect('gu.type', 'type')
        .addSelect('gu.parent_id', 'parent_id')
        .addSelect('parent.name', 'parent_name')
        .leftJoin('gu.parent', 'parent')
        .where('gu.cuatm = :cuatm', { cuatm })
        .getRawOne(),

      this.populationHistoryRepo.find({ order: { census_year: 'ASC' } }),

      this.populationStatsRepo
        .createQueryBuilder('ps')
        .select(['ps.year', 'ps.total', 'ps.urban', 'ps.rural', 'ps.male', 'ps.female', 'ps.density'])
        .innerJoin('ps.geoUnit', 'gu')
        .where('gu.cuatm = :cuatm', { cuatm })
        .orderBy('ps.year', 'DESC')
        .getMany(),

      this.ageDistributionRepo
        .createQueryBuilder('ad')
        .select(['ad.year', 'ad.age_group', 'ad.total', 'ad.male', 'ad.female', 'ad.urban', 'ad.rural'])
        .innerJoin('ad.geoUnit', 'gu')
        .where('gu.cuatm = :cuatm', { cuatm })
        .orderBy('ad.year', 'DESC')
        .addOrderBy('ad.age_group', 'ASC')
        .getMany(),

      this.maritalStatusRepo
        .createQueryBuilder('ms')
        .select([
          'ms.year', 'ms.total_15plus',
          'ms.never_married', 'ms.never_married_m', 'ms.never_married_f',
          'ms.married', 'ms.married_m', 'ms.married_f',
          'ms.widowed', 'ms.widowed_m', 'ms.widowed_f',
          'ms.divorced', 'ms.divorced_m', 'ms.divorced_f',
        ])
        .innerJoin('ms.geoUnit', 'gu')
        .where('gu.cuatm = :cuatm', { cuatm })
        .orderBy('ms.year', 'DESC')
        .getMany(),

      this.birthPlaceRepo
        .createQueryBuilder('bp')
        .select([
          'bp.year', 'bp.total', 'bp.total_declared', 'bp.born_in_moldova',
          'bp.born_abroad', 'bp.not_declared', 'bp.same_locality',
          'bp.same_raion_diff_locality', 'bp.diff_raion_municipiu',
        ])
        .innerJoin('bp.geoUnit', 'gu')
        .where('gu.cuatm = :cuatm', { cuatm })
        .orderBy('bp.year', 'DESC')
        .getMany(),

      this.ethnicityRepo
        .createQueryBuilder('e')
        .select(['e.year', 'e.ethnicity_name', 'e.count'])
        .innerJoin('e.geoUnit', 'gu')
        .where('gu.cuatm = :cuatm', { cuatm })
        .orderBy('e.year', 'DESC')
        .addOrderBy('e.count', 'DESC')
        .getMany(),

      this.ethnicitySecondaryRepo
        .createQueryBuilder('es')
        .select(['es.year', 'es.first_ethnicity', 'es.second_ethnicity', 'es.persons', 'es.percent'])
        .innerJoin('es.geoUnit', 'gu')
        .where('gu.cuatm = :cuatm', { cuatm })
        .orderBy('es.year', 'DESC')
        .addOrderBy('es.first_ethnicity', 'ASC')
        .addOrderBy('es.persons', 'DESC')
        .getMany(),

      this.languageDataRepo
        .createQueryBuilder('l')
        .select(['l.year', 'l.type', 'l.language', 'l.total', 'l.urban', 'l.rural'])
        .innerJoin('l.geoUnit', 'gu')
        .where('gu.cuatm = :cuatm', { cuatm })
        .orderBy('l.year', 'DESC')
        .addOrderBy('l.type', 'ASC')
        .addOrderBy('l.total', 'DESC')
        .getMany(),

      this.religionRepo
        .createQueryBuilder('r')
        .select(['r.year', 'r.religion_name', 'r.count'])
        .innerJoin('r.geoUnit', 'gu')
        .where('gu.cuatm = :cuatm', { cuatm })
        .orderBy('r.year', 'DESC')
        .addOrderBy('r.count', 'DESC')
        .getMany(),

      this.educationRepo
        .createQueryBuilder('e')
        .select(['e.year', 'e.level', 'e.total', 'e.percent', 'e.male', 'e.female', 'e.urban', 'e.rural'])
        .innerJoin('e.geoUnit', 'gu')
        .where('gu.cuatm = :cuatm', { cuatm })
        .orderBy('e.year', 'DESC')
        .getMany(),

      this.continuingEducationRepo
        .createQueryBuilder('ce')
        .select(['ce.year', 'ce.age_group', 'ce.total', 'ce.continuing'])
        .innerJoin('ce.geoUnit', 'gu')
        .where('gu.cuatm = :cuatm', { cuatm })
        .orderBy('ce.year', 'DESC')
        .addOrderBy('ce.age_group', 'ASC')
        .getMany(),

      this.literacyRepo
        .createQueryBuilder('l')
        .select(['l.year', 'l.age_group', 'l.total_10plus', 'l.literate', 'l.illiterate'])
        .innerJoin('l.geoUnit', 'gu')
        .where('gu.cuatm = :cuatm', { cuatm })
        .orderBy('l.year', 'DESC')
        .addOrderBy('l.age_group', 'ASC')
        .getMany(),

      this.employmentRepo
        .createQueryBuilder('em')
        .select([
          'em.year', 'em.total_15plus', 'em.labor_force', 'em.occupied',
          'em.unemployed', 'em.inactive', 'em.participation_rate', 'em.inactivity_rate',
        ])
        .innerJoin('em.geoUnit', 'gu')
        .where('gu.cuatm = :cuatm', { cuatm })
        .orderBy('em.year', 'DESC')
        .getMany(),

      this.economicSectorsRepo
        .createQueryBuilder('es')
        .select(['es.year', 'es.sector', 'es.count', 'es.percent'])
        .innerJoin('es.geoUnit', 'gu')
        .where('gu.cuatm = :cuatm', { cuatm })
        .orderBy('es.year', 'DESC')
        .addOrderBy('es.count', 'DESC')
        .getMany(),

      this.occupationRepo
        .createQueryBuilder('o')
        .select(['o.year', 'o.occupation_group', 'o.persons', 'o.percent'])
        .innerJoin('o.geoUnit', 'gu')
        .where('gu.cuatm = :cuatm', { cuatm })
        .orderBy('o.year', 'DESC')
        .addOrderBy('o.persons', 'DESC')
        .getMany(),

      // work_location has no geo_unit_id — always return national data
      this.workLocationRepo
        .createQueryBuilder('wl')
        .select([
          'wl.region', 'wl.total_occupied', 'wl.same_locality', 'wl.other_locality_same_raion',
          'wl.other_raion', 'wl.same_region', 'wl.other_region', 'wl.no_fixed', 'wl.abroad',
        ])
        .where('wl.year = :year', { year: 2024 })
        .orderBy('wl.total_occupied', 'DESC', 'NULLS LAST')
        .getMany(),
    ]);

    if (!metaRow) return null;

    return {
      metadata:             metaRow,
      population:           cuatm === '0000000'
        ? populationHistoryRows.map(r => ({
            year:    r.census_year,
            total:   r.total    != null ? Number(r.total)   : null,
            urban:   r.urban    != null ? Number(r.urban)   : null,
            rural:   r.rural    != null ? Number(r.rural)   : null,
            male:    r.male     != null ? Number(r.male)    : null,
            female:  r.female   != null ? Number(r.female)  : null,
            density: r.density,
          }))
        : populationRows,
      age_distribution:     ageRows,
      marital_status:       maritalRows,
      birth_place:          birthRows,
      ethnicity:            ethnicityRows,
      ethnicity_secondary:  ethnicitySecRows,
      language:             languageRows,
      religion:             religionRows,
      education:            educationRows,
      continuing_education: contEduRows,
      literacy:             literacyRows,
      employment:           employmentRows,
      economic_sectors:     economicRows,
      occupation:           occupationRows,
      work_location:        workLocationRows,
      difficulties:         null,
    };
  }
}
