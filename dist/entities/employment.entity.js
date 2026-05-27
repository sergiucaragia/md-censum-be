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
Object.defineProperty(exports, "__esModule", { value: true });
exports.Employment = void 0;
const typeorm_1 = require("typeorm");
const geographic_unit_entity_1 = require("./geographic-unit.entity");
let Employment = class Employment {
};
exports.Employment = Employment;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], Employment.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'geo_unit_id' }),
    __metadata("design:type", Number)
], Employment.prototype, "geo_unit_id", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", Number)
], Employment.prototype, "year", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'total_15plus' }),
    __metadata("design:type", Number)
], Employment.prototype, "total_15plus", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'labor_force' }),
    __metadata("design:type", Number)
], Employment.prototype, "labor_force", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", Number)
], Employment.prototype, "occupied", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", Number)
], Employment.prototype, "unemployed", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", Number)
], Employment.prototype, "inactive", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'participation_rate', type: 'numeric' }),
    __metadata("design:type", Number)
], Employment.prototype, "participation_rate", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'inactivity_rate', type: 'numeric' }),
    __metadata("design:type", Number)
], Employment.prototype, "inactivity_rate", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => geographic_unit_entity_1.GeographicUnit),
    (0, typeorm_1.JoinColumn)({ name: 'geo_unit_id' }),
    __metadata("design:type", geographic_unit_entity_1.GeographicUnit)
], Employment.prototype, "geoUnit", void 0);
exports.Employment = Employment = __decorate([
    (0, typeorm_1.Entity)('employment')
], Employment);
//# sourceMappingURL=employment.entity.js.map