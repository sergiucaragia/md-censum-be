"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const typeorm_1 = require("@nestjs/typeorm");
const census_module_1 = require("./census/census.module");
const profile_module_1 = require("./profile/profile.module");
const locations_module_1 = require("./locations/locations.module");
const infographics_module_1 = require("./infographics/infographics.module");
const geographic_unit_entity_1 = require("./entities/geographic-unit.entity");
const population_history_entity_1 = require("./entities/population-history.entity");
const population_stats_entity_1 = require("./entities/population-stats.entity");
const age_distribution_entity_1 = require("./entities/age-distribution.entity");
const marital_status_entity_1 = require("./entities/marital-status.entity");
const ethnicity_entity_1 = require("./entities/ethnicity.entity");
const ethnicity_secondary_entity_1 = require("./entities/ethnicity-secondary.entity");
const religion_entity_1 = require("./entities/religion.entity");
const language_data_entity_1 = require("./entities/language-data.entity");
const education_entity_1 = require("./entities/education.entity");
const continuing_education_entity_1 = require("./entities/continuing-education.entity");
const literacy_entity_1 = require("./entities/literacy.entity");
const employment_entity_1 = require("./entities/employment.entity");
const economic_sectors_entity_1 = require("./entities/economic-sectors.entity");
const occupation_entity_1 = require("./entities/occupation.entity");
const work_location_entity_1 = require("./entities/work-location.entity");
const birth_place_entity_1 = require("./entities/birth-place.entity");
const seed_log_entity_1 = require("./entities/seed-log.entity");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({ isGlobal: true }),
            typeorm_1.TypeOrmModule.forRoot({
                type: 'postgres',
                host: process.env.DB_HOST,
                port: parseInt(process.env.DB_PORT, 10),
                username: process.env.DB_USER,
                password: process.env.DB_PASSWORD,
                database: process.env.DB_NAME,
                entities: [
                    geographic_unit_entity_1.GeographicUnit,
                    population_history_entity_1.PopulationHistory,
                    population_stats_entity_1.PopulationStats,
                    age_distribution_entity_1.AgeDistribution,
                    marital_status_entity_1.MaritalStatus,
                    ethnicity_entity_1.Ethnicity,
                    ethnicity_secondary_entity_1.EthnicitySecondary,
                    religion_entity_1.Religion,
                    language_data_entity_1.LanguageData,
                    education_entity_1.Education,
                    continuing_education_entity_1.ContinuingEducation,
                    literacy_entity_1.Literacy,
                    employment_entity_1.Employment,
                    economic_sectors_entity_1.EconomicSectors,
                    occupation_entity_1.Occupation,
                    work_location_entity_1.WorkLocation,
                    birth_place_entity_1.BirthPlace,
                    seed_log_entity_1.SeedLog,
                ],
                synchronize: false,
                retryAttempts: 5,
                retryDelay: 2000,
            }),
            census_module_1.CensusModule,
            profile_module_1.ProfileModule,
            locations_module_1.LocationsModule,
            infographics_module_1.InfographicsModule,
        ],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map