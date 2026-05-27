"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.InfographicsModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const infographics_controller_1 = require("./infographics.controller");
const infographics_service_1 = require("./infographics.service");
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
let InfographicsModule = class InfographicsModule {
};
exports.InfographicsModule = InfographicsModule;
exports.InfographicsModule = InfographicsModule = __decorate([
    (0, common_1.Module)({
        imports: [
            typeorm_1.TypeOrmModule.forFeature([
                population_history_entity_1.PopulationHistory,
                age_distribution_entity_1.AgeDistribution,
                population_stats_entity_1.PopulationStats,
                ethnicity_entity_1.Ethnicity,
                language_data_entity_1.LanguageData,
                religion_entity_1.Religion,
                education_entity_1.Education,
                employment_entity_1.Employment,
                economic_sectors_entity_1.EconomicSectors,
                occupation_entity_1.Occupation,
            ]),
        ],
        controllers: [infographics_controller_1.InfographicsController],
        providers: [infographics_service_1.InfographicsService],
    })
], InfographicsModule);
//# sourceMappingURL=infographics.module.js.map