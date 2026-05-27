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
exports.InfographicsService = exports.CATALOG = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const population_history_entity_1 = require("../entities/population-history.entity");
const age_distribution_entity_1 = require("../entities/age-distribution.entity");
const population_stats_entity_1 = require("../entities/population-stats.entity");
const ethnicity_entity_1 = require("../entities/ethnicity.entity");
const language_data_entity_1 = require("../entities/language-data.entity");
const religion_entity_1 = require("../entities/religion.entity");
const education_entity_1 = require("../entities/education.entity");
const employment_entity_1 = require("../entities/employment.entity");
const economic_sectors_entity_1 = require("../entities/economic-sectors.entity");
const occupation_entity_1 = require("../entities/occupation.entity");
exports.CATALOG = [
    { slug: 'population-history', title: 'Evoluția populației (1959–2024)', description: 'Populația totală, urbană și rurală la fiecare recensământ.', data_type: 'time_series', geo_level: 'national' },
    { slug: 'population-pyramid', title: 'Piramida vârstelor (2024)', description: 'Distribuția populației pe grupe de vârstă și sex.', data_type: 'age_pyramid', geo_level: 'any' },
    { slug: 'population-by-region', title: 'Populația pe raioane (2024)', description: 'Total, urban, rural pentru fiecare raion și municipiu.', data_type: 'bar_chart', geo_level: 'raion' },
    { slug: 'ethnic-composition', title: 'Componența etnică (2024)', description: 'Distribuția populației după etnie la nivel național.', data_type: 'pie_chart', geo_level: 'national' },
    { slug: 'language-distribution', title: 'Limbă maternă și vorbită (2024)', description: 'Limbile materne și vorbite cel mai frecvent la nivel național.', data_type: 'grouped_bar', geo_level: 'national' },
    { slug: 'religion-distribution', title: 'Distribuția religioasă (2024)', description: 'Apartenența religioasă a populației la nivel național.', data_type: 'pie_chart', geo_level: 'national' },
    { slug: 'education-levels', title: 'Nivelul de instruire (2024)', description: 'Distribuția populației după nivelul cel mai înalt de educație absolvit.', data_type: 'bar_chart', geo_level: 'national' },
    { slug: 'employment-status', title: 'Statutul pe piața muncii (2024)', description: 'Forță de muncă, ocupați, șomeri și inactivi la nivel național.', data_type: 'donut_chart', geo_level: 'national' },
    { slug: 'economic-sectors', title: 'Sectoare de activitate economică (2024)', description: 'Repartizarea persoanelor ocupate pe sectoare economice.', data_type: 'bar_chart', geo_level: 'national' },
    { slug: 'occupation-groups', title: 'Grupe de ocupații (2024)', description: 'Distribuția ocupaților pe grupe majore de ocupații.', data_type: 'bar_chart', geo_level: 'national' },
];
const SLUG_MAP = Object.fromEntries(exports.CATALOG.map(c => [c.slug, c]));
let InfographicsService = class InfographicsService {
    constructor(populationHistoryRepo, ageDistributionRepo, populationStatsRepo, ethnicityRepo, languageDataRepo, religionRepo, educationRepo, employmentRepo, economicSectorsRepo, occupationRepo) {
        this.populationHistoryRepo = populationHistoryRepo;
        this.ageDistributionRepo = ageDistributionRepo;
        this.populationStatsRepo = populationStatsRepo;
        this.ethnicityRepo = ethnicityRepo;
        this.languageDataRepo = languageDataRepo;
        this.religionRepo = religionRepo;
        this.educationRepo = educationRepo;
        this.employmentRepo = employmentRepo;
        this.economicSectorsRepo = economicSectorsRepo;
        this.occupationRepo = occupationRepo;
    }
    listInfographics() {
        return exports.CATALOG;
    }
    getInfographic(slug) {
        return SLUG_MAP[slug] ?? null;
    }
    async fetchData(slug, cuatm) {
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
                    .select(['gu.cuatm', 'gu.name', 'ps.year', 'ps.total', 'ps.urban', 'ps.rural', 'ps.male', 'ps.female', 'ps.density'])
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
};
exports.InfographicsService = InfographicsService;
exports.InfographicsService = InfographicsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(population_history_entity_1.PopulationHistory)),
    __param(1, (0, typeorm_1.InjectRepository)(age_distribution_entity_1.AgeDistribution)),
    __param(2, (0, typeorm_1.InjectRepository)(population_stats_entity_1.PopulationStats)),
    __param(3, (0, typeorm_1.InjectRepository)(ethnicity_entity_1.Ethnicity)),
    __param(4, (0, typeorm_1.InjectRepository)(language_data_entity_1.LanguageData)),
    __param(5, (0, typeorm_1.InjectRepository)(religion_entity_1.Religion)),
    __param(6, (0, typeorm_1.InjectRepository)(education_entity_1.Education)),
    __param(7, (0, typeorm_1.InjectRepository)(employment_entity_1.Employment)),
    __param(8, (0, typeorm_1.InjectRepository)(economic_sectors_entity_1.EconomicSectors)),
    __param(9, (0, typeorm_1.InjectRepository)(occupation_entity_1.Occupation)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository])
], InfographicsService);
//# sourceMappingURL=infographics.service.js.map