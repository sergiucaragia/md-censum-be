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
export class CensusService {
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

  getGeoUnits() {
    return this.geoUnitRepo.find({
      select: { id: true, cuatm: true, name: true, type: true, parent_id: true },
      order: { type: 'ASC', name: 'ASC' },
    });
  }

  getGeoUnit(cuatm: string) {
    return this.geoUnitRepo.find({
      select: { id: true, cuatm: true, name: true, type: true, parent_id: true },
      where: { cuatm },
    });
  }

  getPopulationHistory() {
    return this.populationHistoryRepo.find({ order: { census_year: 'ASC' } });
  }

  getPopulationStats(cuatm: string) {
    return this.populationStatsRepo
      .createQueryBuilder('ps')
      .select('ps.year', 'year')
      .addSelect('ps.total', 'total')
      .addSelect('ps.urban', 'urban')
      .addSelect('ps.rural', 'rural')
      .addSelect('ps.male', 'male')
      .addSelect('ps.female', 'female')
      .addSelect('ps.density', 'density')
      .addSelect('gu.name', 'name')
      .addSelect('gu.cuatm', 'cuatm')
      .innerJoin('ps.geoUnit', 'gu')
      .where('gu.cuatm = :cuatm', { cuatm })
      .orderBy('ps.year', 'DESC')
      .getRawMany();
  }

  getPopulationByRaions(year: number) {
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
      .andWhere('ps.year = :year', { year })
      .orderBy('ps.total', 'DESC')
      .getRawMany();
  }

  async getDensityRaions() {
    const rows = await this.populationStatsRepo
      .createQueryBuilder('ps')
      .select('gu.cuatm', 'cuatm')
      .addSelect('gu.name', 'name')
      .addSelect('gu.area_km2', 'area_km2')
      .addSelect('ps.year', 'year')
      .addSelect('ps.total', 'total')
      .addSelect('ps.density', 'density')
      .innerJoin('ps.geoUnit', 'gu')
      .where("gu.type IN ('raion','municipiu')")
      .andWhere('ps.year IN (:...years)', { years: [2024, 2014] })
      .andWhere('ps.density IS NOT NULL')
      .orderBy('gu.name', 'ASC')
      .addOrderBy('ps.year', 'DESC')
      .getRawMany();

    const map = new Map<string, any>();
    for (const r of rows) {
      if (!map.has(r.cuatm)) {
        map.set(r.cuatm, { cuatm: r.cuatm, name: r.name, area_km2: r.area_km2 != null ? parseFloat(r.area_km2) : null });
      }
      const entry = map.get(r.cuatm);
      if (r.year === 2024) { entry.density_2024 = parseFloat(r.density); entry.total_2024 = r.total; }
      if (r.year === 2014) { entry.density_2014 = parseFloat(r.density); entry.total_2014 = r.total; }
    }
    return [...map.values()].map(e => ({
      ...e,
      density_change_pct: e.density_2024 != null && e.density_2014 != null
        ? Math.round((e.density_2024 / e.density_2014) * 10000) / 100
        : null,
    }));
  }

  getAgeDistribution(cuatm: string) {
    return this.ageDistributionRepo
      .createQueryBuilder('ad')
      .select(['ad.year', 'ad.age_group', 'ad.total', 'ad.male', 'ad.female', 'ad.urban', 'ad.rural'])
      .innerJoin('ad.geoUnit', 'gu')
      .where('gu.cuatm = :cuatm', { cuatm })
      .orderBy('ad.year', 'DESC')
      .addOrderBy('ad.age_group', 'ASC')
      .getMany();
  }

  getMaritalStatus(cuatm: string) {
    return this.maritalStatusRepo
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
      .getMany();
  }

  getEthnicity(cuatm: string) {
    return this.ethnicityRepo
      .createQueryBuilder('e')
      .select(['e.year', 'e.ethnicity_name', 'e.count', 'e.percent'])
      .innerJoin('e.geoUnit', 'gu')
      .where('gu.cuatm = :cuatm', { cuatm })
      .orderBy('e.year', 'DESC')
      .addOrderBy('e.count', 'DESC')
      .getMany();
  }

  getEthnicitySecondary(cuatm: string) {
    return this.ethnicitySecondaryRepo
      .createQueryBuilder('es')
      .select(['es.year', 'es.first_ethnicity', 'es.second_ethnicity', 'es.persons', 'es.percent'])
      .innerJoin('es.geoUnit', 'gu')
      .where('gu.cuatm = :cuatm', { cuatm })
      .orderBy('es.year', 'DESC')
      .addOrderBy('es.first_ethnicity', 'ASC')
      .addOrderBy('es.persons', 'DESC')
      .getMany();
  }

  getReligion(cuatm: string) {
    return this.religionRepo
      .createQueryBuilder('r')
      .select(['r.year', 'r.religion_name', 'r.count'])
      .innerJoin('r.geoUnit', 'gu')
      .where('gu.cuatm = :cuatm', { cuatm })
      .orderBy('r.year', 'DESC')
      .addOrderBy('r.count', 'DESC')
      .getMany();
  }

  getLanguage(cuatm: string) {
    return this.languageDataRepo
      .createQueryBuilder('l')
      .select(['l.year', 'l.type', 'l.language', 'l.total', 'l.urban', 'l.rural'])
      .innerJoin('l.geoUnit', 'gu')
      .where('gu.cuatm = :cuatm', { cuatm })
      .orderBy('l.year', 'DESC')
      .addOrderBy('l.type', 'ASC')
      .addOrderBy('l.total', 'DESC')
      .getMany();
  }

  getEducation(cuatm: string) {
    return this.educationRepo
      .createQueryBuilder('e')
      .select(['e.year', 'e.level', 'e.total', 'e.percent', 'e.male', 'e.female', 'e.urban', 'e.rural'])
      .innerJoin('e.geoUnit', 'gu')
      .where('gu.cuatm = :cuatm', { cuatm })
      .orderBy('e.year', 'DESC')
      .getMany();
  }

  getContinuingEducation(cuatm: string) {
    return this.continuingEducationRepo
      .createQueryBuilder('ce')
      .select(['ce.year', 'ce.age_group', 'ce.total', 'ce.continuing'])
      .innerJoin('ce.geoUnit', 'gu')
      .where('gu.cuatm = :cuatm', { cuatm })
      .orderBy('ce.year', 'DESC')
      .addOrderBy('ce.age_group', 'ASC')
      .getMany();
  }

  getLiteracy(cuatm: string) {
    return this.literacyRepo
      .createQueryBuilder('l')
      .select(['l.year', 'l.age_group', 'l.total_10plus', 'l.literate', 'l.illiterate'])
      .innerJoin('l.geoUnit', 'gu')
      .where('gu.cuatm = :cuatm', { cuatm })
      .orderBy('l.year', 'DESC')
      .addOrderBy('l.age_group', 'ASC')
      .getMany();
  }

  getEmployment(cuatm: string) {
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
  }

  getEconomicSectors(cuatm: string) {
    return this.economicSectorsRepo
      .createQueryBuilder('es')
      .select(['es.year', 'es.sector', 'es.count', 'es.percent'])
      .innerJoin('es.geoUnit', 'gu')
      .where('gu.cuatm = :cuatm', { cuatm })
      .orderBy('es.year', 'DESC')
      .addOrderBy('es.count', 'DESC')
      .getMany();
  }

  getOccupation(cuatm: string) {
    return this.occupationRepo
      .createQueryBuilder('o')
      .select(['o.year', 'o.occupation_group', 'o.persons', 'o.percent'])
      .innerJoin('o.geoUnit', 'gu')
      .where('gu.cuatm = :cuatm', { cuatm })
      .orderBy('o.year', 'DESC')
      .addOrderBy('o.persons', 'DESC')
      .getMany();
  }

  getWorkLocation(year: number) {
    return this.workLocationRepo
      .createQueryBuilder('wl')
      .select([
        'wl.region', 'wl.total_occupied', 'wl.same_locality', 'wl.other_locality_same_raion',
        'wl.other_raion', 'wl.same_region', 'wl.other_region', 'wl.no_fixed', 'wl.abroad',
      ])
      .where('wl.year = :year', { year })
      .orderBy('wl.total_occupied', 'DESC', 'NULLS LAST')
      .getMany();
  }

  getBirthPlace(cuatm: string) {
    return this.birthPlaceRepo
      .createQueryBuilder('bp')
      .select([
        'bp.year', 'bp.total', 'bp.total_declared', 'bp.born_in_moldova',
        'bp.born_abroad', 'bp.not_declared', 'bp.same_locality',
        'bp.same_raion_diff_locality', 'bp.diff_raion_municipiu',
      ])
      .innerJoin('bp.geoUnit', 'gu')
      .where('gu.cuatm = :cuatm', { cuatm })
      .orderBy('bp.year', 'DESC')
      .getMany();
  }
}
