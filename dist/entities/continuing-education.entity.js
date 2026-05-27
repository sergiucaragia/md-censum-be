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
exports.ContinuingEducation = void 0;
const typeorm_1 = require("typeorm");
const geographic_unit_entity_1 = require("./geographic-unit.entity");
let ContinuingEducation = class ContinuingEducation {
};
exports.ContinuingEducation = ContinuingEducation;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], ContinuingEducation.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'geo_unit_id' }),
    __metadata("design:type", Number)
], ContinuingEducation.prototype, "geo_unit_id", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", Number)
], ContinuingEducation.prototype, "year", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'age_group' }),
    __metadata("design:type", String)
], ContinuingEducation.prototype, "age_group", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", Number)
], ContinuingEducation.prototype, "total", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", Number)
], ContinuingEducation.prototype, "continuing", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => geographic_unit_entity_1.GeographicUnit),
    (0, typeorm_1.JoinColumn)({ name: 'geo_unit_id' }),
    __metadata("design:type", geographic_unit_entity_1.GeographicUnit)
], ContinuingEducation.prototype, "geoUnit", void 0);
exports.ContinuingEducation = ContinuingEducation = __decorate([
    (0, typeorm_1.Entity)('continuing_education')
], ContinuingEducation);
//# sourceMappingURL=continuing-education.entity.js.map