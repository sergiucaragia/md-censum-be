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
exports.CensusController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const census_service_1 = require("./census.service");
const CUATM_PARAM = {
    name: 'cuatm',
    description: 'Cod CUATM 7 cifre. Național: `0000000`, Mun. Chișinău: `0100000`.',
    example: '0100000',
};
let CensusController = class CensusController {
    constructor(svc) {
        this.svc = svc;
    }
    async getGeoUnits() {
        const data = await this.svc.getGeoUnits();
        return { success: true, count: data.length, data };
    }
    async getGeoUnit(cuatm) {
        const data = await this.svc.getGeoUnit(cuatm);
        if (!data.length)
            throw new common_1.NotFoundException('Unitate geografică negăsită');
        return { success: true, data: data[0] };
    }
    async getPopulationHistory() {
        const data = await this.svc.getPopulationHistory();
        return { success: true, count: data.length, data };
    }
    async getPopulationByRaions(year) {
        const data = await this.svc.getPopulationByRaions(parseInt(year) || 2024);
        return { success: true, count: data.length, data };
    }
    async getPopulationStats(cuatm) {
        const data = await this.svc.getPopulationStats(cuatm);
        if (!data.length)
            throw new common_1.NotFoundException('Date negăsite');
        return { success: true, data };
    }
    async getAgeDistribution(cuatm) {
        const data = await this.svc.getAgeDistribution(cuatm);
        return { success: true, count: data.length, data };
    }
    async getMaritalStatus(cuatm) {
        const data = await this.svc.getMaritalStatus(cuatm);
        return { success: true, data };
    }
    async getEthnicitySecondary(cuatm) {
        const data = await this.svc.getEthnicitySecondary(cuatm);
        return { success: true, count: data.length, data };
    }
    async getEthnicity(cuatm) {
        const data = await this.svc.getEthnicity(cuatm);
        return { success: true, count: data.length, data };
    }
    async getReligion(cuatm) {
        const data = await this.svc.getReligion(cuatm);
        return { success: true, count: data.length, data };
    }
    async getLanguage(cuatm) {
        const data = await this.svc.getLanguage(cuatm);
        return { success: true, count: data.length, data };
    }
    async getEducation(cuatm) {
        const data = await this.svc.getEducation(cuatm);
        return { success: true, count: data.length, data };
    }
    async getContinuingEducation(cuatm) {
        const data = await this.svc.getContinuingEducation(cuatm);
        return { success: true, count: data.length, data };
    }
    async getLiteracy(cuatm) {
        const data = await this.svc.getLiteracy(cuatm || '0000000');
        return { success: true, count: data.length, data };
    }
    async getEmployment(cuatm) {
        const data = await this.svc.getEmployment(cuatm);
        return { success: true, data };
    }
    async getEconomicSectors(cuatm) {
        const data = await this.svc.getEconomicSectors(cuatm);
        return { success: true, count: data.length, data };
    }
    async getOccupation(cuatm) {
        const data = await this.svc.getOccupation(cuatm);
        return { success: true, count: data.length, data };
    }
    async getWorkLocation(year) {
        const data = await this.svc.getWorkLocation(parseInt(year) || 2024);
        return { success: true, count: data.length, data };
    }
    async getBirthPlace(cuatm) {
        const data = await this.svc.getBirthPlace(cuatm);
        return { success: true, data };
    }
};
exports.CensusController = CensusController;
__decorate([
    (0, common_1.Get)('geo-units'),
    (0, swagger_1.ApiOperation)({ summary: 'Toate unitățile geografice' }),
    (0, swagger_1.ApiOkResponse)({ description: 'Listă completă' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], CensusController.prototype, "getGeoUnits", null);
__decorate([
    (0, common_1.Get)('geo-units/:cuatm'),
    (0, swagger_1.ApiOperation)({ summary: 'O unitate geografică' }),
    (0, swagger_1.ApiParam)(CUATM_PARAM),
    (0, swagger_1.ApiNotFoundResponse)({ description: 'Negăsit' }),
    __param(0, (0, common_1.Param)('cuatm')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], CensusController.prototype, "getGeoUnit", null);
__decorate([
    (0, common_1.Get)('population/history'),
    (0, swagger_1.ApiOperation)({ summary: 'Evoluție istorică populație (1959–2024) — național' }),
    (0, swagger_1.ApiOkResponse)({ description: 'Serii istorice cu M/F din 2024' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], CensusController.prototype, "getPopulationHistory", null);
__decorate([
    (0, common_1.Get)('population/raions'),
    (0, swagger_1.ApiOperation)({ summary: 'Populație pentru toate raioanele și municipiile' }),
    (0, swagger_1.ApiQuery)({ name: 'year', required: false, example: 2024 }),
    __param(0, (0, common_1.Query)('year')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], CensusController.prototype, "getPopulationByRaions", null);
__decorate([
    (0, common_1.Get)('population/:cuatm'),
    (0, swagger_1.ApiOperation)({ summary: 'Statistici populație pentru o localitate' }),
    (0, swagger_1.ApiParam)(CUATM_PARAM),
    (0, swagger_1.ApiNotFoundResponse)({ description: 'Date negăsite' }),
    __param(0, (0, common_1.Param)('cuatm')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], CensusController.prototype, "getPopulationStats", null);
__decorate([
    (0, common_1.Get)('age/:cuatm'),
    (0, swagger_1.ApiOperation)({ summary: 'Distribuție pe vârste (grupe de 5 ani, M/F, urban/rural)' }),
    (0, swagger_1.ApiParam)(CUATM_PARAM),
    __param(0, (0, common_1.Param)('cuatm')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], CensusController.prototype, "getAgeDistribution", null);
__decorate([
    (0, common_1.Get)('marital-status/:cuatm'),
    (0, swagger_1.ApiOperation)({ summary: 'Starea civilă (15+ ani) cu defalcare pe sex' }),
    (0, swagger_1.ApiParam)(CUATM_PARAM),
    __param(0, (0, common_1.Param)('cuatm')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], CensusController.prototype, "getMaritalStatus", null);
__decorate([
    (0, common_1.Get)('ethnicity/secondary/:cuatm'),
    (0, swagger_1.ApiOperation)({ summary: 'A doua etnie declarată' }),
    (0, swagger_1.ApiParam)(CUATM_PARAM),
    __param(0, (0, common_1.Param)('cuatm')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], CensusController.prototype, "getEthnicitySecondary", null);
__decorate([
    (0, common_1.Get)('ethnicity/:cuatm'),
    (0, swagger_1.ApiOperation)({ summary: 'Componența etnică' }),
    (0, swagger_1.ApiParam)(CUATM_PARAM),
    __param(0, (0, common_1.Param)('cuatm')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], CensusController.prototype, "getEthnicity", null);
__decorate([
    (0, common_1.Get)('religion/:cuatm'),
    (0, swagger_1.ApiOperation)({ summary: 'Apartenența religioasă' }),
    (0, swagger_1.ApiParam)(CUATM_PARAM),
    __param(0, (0, common_1.Param)('cuatm')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], CensusController.prototype, "getReligion", null);
__decorate([
    (0, common_1.Get)('language/:cuatm'),
    (0, swagger_1.ApiOperation)({ summary: 'Limbă maternă, vorbită și limbi cunoscute' }),
    (0, swagger_1.ApiParam)(CUATM_PARAM),
    __param(0, (0, common_1.Param)('cuatm')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], CensusController.prototype, "getLanguage", null);
__decorate([
    (0, common_1.Get)('education/:cuatm'),
    (0, swagger_1.ApiOperation)({ summary: 'Nivelul de instruire (cu M/F, urban/rural)' }),
    (0, swagger_1.ApiParam)(CUATM_PARAM),
    __param(0, (0, common_1.Param)('cuatm')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], CensusController.prototype, "getEducation", null);
__decorate([
    (0, common_1.Get)('continuing-education/:cuatm'),
    (0, swagger_1.ApiOperation)({ summary: 'Educație continuă pe grupe de vârstă' }),
    (0, swagger_1.ApiParam)(CUATM_PARAM),
    __param(0, (0, common_1.Param)('cuatm')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], CensusController.prototype, "getContinuingEducation", null);
__decorate([
    (0, common_1.Get)('literacy'),
    (0, swagger_1.ApiOperation)({ summary: 'Alfabetizare (10+ ani) — național' }),
    (0, swagger_1.ApiQuery)({ name: 'cuatm', required: false, example: '0000000' }),
    __param(0, (0, common_1.Query)('cuatm')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], CensusController.prototype, "getLiteracy", null);
__decorate([
    (0, common_1.Get)('employment/:cuatm'),
    (0, swagger_1.ApiOperation)({ summary: 'Statut pe piața muncii (15+ ani)' }),
    (0, swagger_1.ApiParam)(CUATM_PARAM),
    __param(0, (0, common_1.Param)('cuatm')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], CensusController.prototype, "getEmployment", null);
__decorate([
    (0, common_1.Get)('economic-sectors/:cuatm'),
    (0, swagger_1.ApiOperation)({ summary: 'Sectoare de activitate economică' }),
    (0, swagger_1.ApiParam)(CUATM_PARAM),
    __param(0, (0, common_1.Param)('cuatm')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], CensusController.prototype, "getEconomicSectors", null);
__decorate([
    (0, common_1.Get)('occupation/:cuatm'),
    (0, swagger_1.ApiOperation)({ summary: 'Grupe de ocupații' }),
    (0, swagger_1.ApiParam)(CUATM_PARAM),
    __param(0, (0, common_1.Param)('cuatm')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], CensusController.prototype, "getOccupation", null);
__decorate([
    (0, common_1.Get)('work-location'),
    (0, swagger_1.ApiOperation)({ summary: 'Localizarea locului de muncă (național + regiuni)' }),
    (0, swagger_1.ApiQuery)({ name: 'year', required: false, example: 2024 }),
    __param(0, (0, common_1.Query)('year')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], CensusController.prototype, "getWorkLocation", null);
__decorate([
    (0, common_1.Get)('birth-place/:cuatm'),
    (0, swagger_1.ApiOperation)({ summary: 'Locul nașterii' }),
    (0, swagger_1.ApiParam)(CUATM_PARAM),
    __param(0, (0, common_1.Param)('cuatm')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], CensusController.prototype, "getBirthPlace", null);
exports.CensusController = CensusController = __decorate([
    (0, swagger_1.ApiTags)('Census'),
    (0, common_1.Controller)('api/census'),
    __metadata("design:paramtypes", [census_service_1.CensusService])
], CensusController);
//# sourceMappingURL=census.controller.js.map