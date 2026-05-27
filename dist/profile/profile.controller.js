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
exports.ProfileController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const profile_service_1 = require("./profile.service");
let ProfileController = class ProfileController {
    constructor(svc) {
        this.svc = svc;
    }
    async getProfile(cuatm) {
        const data = await this.svc.getProfile(cuatm);
        if (!data)
            throw new common_1.NotFoundException("Localitate negăsită");
        return { success: true, data };
    }
};
exports.ProfileController = ProfileController;
__decorate([
    (0, common_1.Get)(":cuatm"),
    (0, swagger_1.ApiOperation)({
        summary: "Profil complet localitate",
        description: "Returnează toate secțiunile de date pentru o unitate geografică într-un singur apel (16 query-uri în paralel).",
    }),
    (0, swagger_1.ApiParam)({
        name: "cuatm",
        description: "Cod CUATM 7 cifre",
        example: "0100000",
    }),
    (0, swagger_1.ApiNotFoundResponse)({ description: "cuatm not found" }),
    __param(0, (0, common_1.Param)("cuatm")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ProfileController.prototype, "getProfile", null);
exports.ProfileController = ProfileController = __decorate([
    (0, swagger_1.ApiTags)("Profile"),
    (0, common_1.Controller)("api/profile"),
    __metadata("design:paramtypes", [profile_service_1.ProfileService])
], ProfileController);
//# sourceMappingURL=profile.controller.js.map