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
exports.InfographicsController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const infographics_service_1 = require("./infographics.service");
const SLUGS = [
    'population-history', 'population-pyramid', 'population-by-region',
    'ethnic-composition', 'language-distribution', 'religion-distribution',
    'education-levels', 'employment-status', 'economic-sectors', 'occupation-groups',
];
let InfographicsController = class InfographicsController {
    constructor(svc) {
        this.svc = svc;
    }
    listInfographics() {
        const data = this.svc.listInfographics();
        return { success: true, count: data.length, data };
    }
    async getInfographicData(slug, cuatm) {
        const item = this.svc.getInfographic(slug);
        if (!item)
            throw new common_1.NotFoundException('Infografic negăsit');
        const resolvedCuatm = cuatm || '0000000';
        const data = await this.svc.fetchData(slug, resolvedCuatm);
        return {
            success: true,
            infographic: item,
            cuatm: resolvedCuatm,
            count: Array.isArray(data) ? data.length : null,
            data,
        };
    }
    getInfographic(slug) {
        const data = this.svc.getInfographic(slug);
        if (!data)
            throw new common_1.NotFoundException('Infografic negăsit');
        return { success: true, data };
    }
};
exports.InfographicsController = InfographicsController;
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Catalog infografice disponibile' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], InfographicsController.prototype, "listInfographics", null);
__decorate([
    (0, common_1.Get)(':slug/data'),
    (0, swagger_1.ApiOperation)({ summary: 'Date pentru un infografic' }),
    (0, swagger_1.ApiParam)({ name: 'slug', enum: SLUGS, example: 'ethnic-composition' }),
    (0, swagger_1.ApiQuery)({ name: 'cuatm', required: false, example: '0000000', description: 'Default: `0000000` (național).' }),
    (0, swagger_1.ApiNotFoundResponse)({ description: 'Slug negăsit' }),
    __param(0, (0, common_1.Param)('slug')),
    __param(1, (0, common_1.Query)('cuatm')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], InfographicsController.prototype, "getInfographicData", null);
__decorate([
    (0, common_1.Get)(':slug'),
    (0, swagger_1.ApiOperation)({ summary: 'Metadate un infografic' }),
    (0, swagger_1.ApiParam)({ name: 'slug', enum: SLUGS, example: 'population-pyramid' }),
    (0, swagger_1.ApiNotFoundResponse)({ description: 'Slug negăsit' }),
    __param(0, (0, common_1.Param)('slug')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], InfographicsController.prototype, "getInfographic", null);
exports.InfographicsController = InfographicsController = __decorate([
    (0, swagger_1.ApiTags)('Infographics'),
    (0, common_1.Controller)('api/infographics'),
    __metadata("design:paramtypes", [infographics_service_1.InfographicsService])
], InfographicsController);
//# sourceMappingURL=infographics.controller.js.map