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
exports.AgeDistribution = void 0;
const typeorm_1 = require("typeorm");
const geographic_unit_entity_1 = require("./geographic-unit.entity");
let AgeDistribution = class AgeDistribution {
};
exports.AgeDistribution = AgeDistribution;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], AgeDistribution.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'geo_unit_id' }),
    __metadata("design:type", Number)
], AgeDistribution.prototype, "geo_unit_id", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", Number)
], AgeDistribution.prototype, "year", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'age_group' }),
    __metadata("design:type", String)
], AgeDistribution.prototype, "age_group", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", Number)
], AgeDistribution.prototype, "total", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", Number)
], AgeDistribution.prototype, "male", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", Number)
], AgeDistribution.prototype, "female", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", Number)
], AgeDistribution.prototype, "urban", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", Number)
], AgeDistribution.prototype, "rural", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => geographic_unit_entity_1.GeographicUnit),
    (0, typeorm_1.JoinColumn)({ name: 'geo_unit_id' }),
    __metadata("design:type", geographic_unit_entity_1.GeographicUnit)
], AgeDistribution.prototype, "geoUnit", void 0);
exports.AgeDistribution = AgeDistribution = __decorate([
    (0, typeorm_1.Entity)('age_distribution')
], AgeDistribution);
//# sourceMappingURL=age-distribution.entity.js.map