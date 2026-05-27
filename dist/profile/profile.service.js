"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProfileService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const geographic_unit_entity_1 = require("../entities/geographic-unit.entity");
const population_stats_entity_1 = require("../entities/population-stats.entity");
const age_distribution_entity_1 = require("../entities/age-distribution.entity");
const marital_status_entity_1 = require("../entities/marital-status.entity");
const ethnicity_entity_1 = require("../entities/ethnicity.entity");
const ethnicity_secondary_entity_1 = require("../entities/ethnicity-secondary.entity");
const religion_entity_1 = require("../entities/religion.entity");
const language_data_entity_1 = require("../entities/language-data.entity");
const education_entity_1 = require("../entities/education.entity");
const continuing_education_entity_1 = require("../entities/continuing-education.entity");
const literacy_entity_1 = require("../entities/literacy.entity");
const employment_entity_1 = require("../entities/employment.entity");
const economic_sectors_entity_1 = require("../entities/economic-sectors.entity");
const occupation_entity_1 = require("../entities/occupation.entity");
const work_location_entity_1 = require("../entities/work-location.entity");
const birth_place_entity_1 = require("../entities/birth-place.entity");
let ProfileService = class ProfileService {
    constructor(geoUnitRepo, populationStatsRepo, ageDistributionRepo, maritalStatusRepo, ethnicityRepo, ethnicitySecondaryRepo, religionRepo, languageDataRepo, educationRepo, continuingEducationRepo, literacyRepo, employmentRepo, economicSectorsRepo, occupationRepo, workLocationRepo, birthPlaceRepo) {
        this.geoUnitRepo = geoUnitRepo;
        this.populationStatsRepo = populationStatsRepo;
        this.ageDistributionRepo = ageDistributionRepo;
        this.maritalStatusRepo = maritalStatusRepo;
        this.ethnicityRepo = ethnicityRepo;
        this.ethnicitySecondaryRepo = ethnicitySecondaryRepo;
        this.religionRepo = religionRepo;
        this.languageDataRepo = languageDataRepo;
        this.educationRepo = educationRepo;
        this.continuingEducationRepo = continuingEducationRepo;
        this.literacyRepo = literacyRepo;
        this.employmentRepo = employmentRepo;
        this.economicSectorsRepo = economicSectorsRepo;
        this.occupationRepo = occupationRepo;
        this.workLocationRepo = workLocationRepo;
        this.birthPlaceRepo = birthPlaceRepo;
    }
    async getProfile(cuatm) {
        const [metaRow, populationRows, ageRows, maritalRows, birthRows, ethnicityRows, ethnicitySecRows, languageRows, religionRows, educationRows, contEduRows, literacyRows, employmentRows, economicRows, occupationRows, workLocationRows,] = await Promise.all([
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
        if (!metaRow)
            return null;
        return {
            metadata: metaRow,
            population: populationRows,
            age_distribution: ageRows,
            marital_status: maritalRows,
            birth_place: birthRows,
            ethnicity: ethnicityRows,
            ethnicity_secondary: ethnicitySecRows,
            language: languageRows,
            religion: religionRows,
            education: educationRows,
            continuing_education: contEduRows,
            literacy: literacyRows,
            employment: employmentRows,
            economic_sectors: economicRows,
            occupation: occupationRows,
            work_location: workLocationRows,
            difficulties: null,
        };
    }
};
exports.ProfileService = ProfileService;
exports.ProfileService = ProfileService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(geographic_unit_entity_1.GeographicUnit)),
    __param(1, (0, typeorm_1.InjectRepository)(population_stats_entity_1.PopulationStats)),
    __param(2, (0, typeorm_1.InjectRepository)(age_distribution_entity_1.AgeDistribution)),
    __param(3, (0, typeorm_1.InjectRepository)(marital_status_entity_1.MaritalStatus)),
    __param(4, (0, typeorm_1.InjectRepository)(ethnicity_entity_1.Ethnicity)),
    __param(5, (0, typeorm_1.InjectRepository)(ethnicity_secondary_entity_1.EthnicitySecondary)),
    __param(6, (0, typeorm_1.InjectRepository)(religion_entity_1.Religion)),
    __param(7, (0, typeorm_1.InjectRepository)(language_data_entity_1.LanguageData)),
    __param(8, (0, typeorm_1.InjectRepository)(education_entity_1.Education)),
    __param(9, (0, typeorm_1.InjectRepository)(continuing_education_entity_1.ContinuingEducation)),
    __param(10, (0, typeorm_1.InjectRepository)(literacy_entity_1.Literacy)),
    __param(11, (0, typeorm_1.InjectRepository)(employment_entity_1.Employment)),
    __param(12, (0, typeorm_1.InjectRepository)(economic_sectors_entity_1.EconomicSectors)),
    __param(13, (0, typeorm_1.InjectRepository)(occupation_entity_1.Occupation)),
    __param(14, (0, typeorm_1.InjectRepository)(work_location_entity_1.WorkLocation)),
    __param(15, (0, typeorm_1.InjectRepository)(birth_place_entity_1.BirthPlace)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository])
], ProfileService);
//# sourceMappingURL=profile.service.js.map