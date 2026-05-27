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
exports.LocationsController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const locations_service_1 = require("./locations.service");
const profile_service_1 = require("../profile/profile.service");
let LocationsController = class LocationsController {
    constructor(svc, profileSvc) {
        this.svc = svc;
        this.profileSvc = profileSvc;
    }
    async search(q, type, limit) {
        const data = await this.svc.searchLocations(q, type, parseInt(limit) || 20);
        return { success: true, count: data.length, data };
    }
    async getTree() {
        const data = await this.svc.getLocationsTree();
        return { success: true, data };
    }
    async getLocations(type) {
        const data = await this.svc.getLocations(type);
        return { success: true, count: data.length, data };
    }
    async getLocationProfile(cuatm) {
        const data = await this.profileSvc.getProfile(cuatm);
        if (!data)
            throw new common_1.NotFoundException("Localitate negăsită");
        return { success: true, data };
    }
    async getLocation(cuatm) {
        const data = await this.svc.getLocation(cuatm);
        if (!data)
            throw new common_1.NotFoundException("Localitate negăsită");
        return { success: true, data };
    }
};
exports.LocationsController = LocationsController;
__decorate([
    (0, common_1.Get)("search"),
    (0, swagger_1.ApiOperation)({
        summary: "Căutare localitate după denumire (minim 2 caractere)",
    }),
    (0, swagger_1.ApiQuery)({ name: "q", required: true, example: "Soroca" }),
    (0, swagger_1.ApiQuery)({ name: "type", required: false, example: "raion" }),
    (0, swagger_1.ApiQuery)({ name: "limit", required: false, example: 20 }),
    __param(0, (0, common_1.Query)("q")),
    __param(1, (0, common_1.Query)("type")),
    __param(2, (0, common_1.Query)("limit")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String]),
    __metadata("design:returntype", Promise)
], LocationsController.prototype, "search", null);
__decorate([
    (0, common_1.Get)("tree"),
    (0, swagger_1.ApiOperation)({ summary: "Arbore ierarhic național → raion → localitate" }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], LocationsController.prototype, "getTree", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: "Listă unități geografice" }),
    (0, swagger_1.ApiQuery)({
        name: "type",
        required: false,
        enum: ["national", "municipiu", "raion", "oras", "localitate"],
    }),
    __param(0, (0, common_1.Query)("type")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], LocationsController.prototype, "getLocations", null);
__decorate([
    (0, common_1.Get)(":cuatm/profile"),
    (0, swagger_1.ApiOperation)({
        summary: "Profil complet (alias pentru /api/profile/:cuatm)",
    }),
    (0, swagger_1.ApiParam)({ name: "cuatm", example: "0100000" }),
    (0, swagger_1.ApiNotFoundResponse)({ description: "cuatm not found" }),
    __param(0, (0, common_1.Param)("cuatm")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], LocationsController.prototype, "getLocationProfile", null);
__decorate([
    (0, common_1.Get)(":cuatm"),
    (0, swagger_1.ApiOperation)({ summary: "Metadate o unitate geografică" }),
    (0, swagger_1.ApiParam)({ name: "cuatm", example: "0100000" }),
    (0, swagger_1.ApiNotFoundResponse)({ description: "cuatm not found" }),
    __param(0, (0, common_1.Param)("cuatm")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], LocationsController.prototype, "getLocation", null);
exports.LocationsController = LocationsController = __decorate([
    (0, swagger_1.ApiTags)("Locations"),
    (0, common_1.Controller)("api/locations"),
    __metadata("design:paramtypes", [locations_service_1.LocationsService,
        profile_service_1.ProfileService])
], LocationsController);
//# sourceMappingURL=locations.controller.js.map