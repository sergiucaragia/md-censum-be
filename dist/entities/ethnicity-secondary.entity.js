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
exports.EthnicitySecondary = void 0;
const typeorm_1 = require("typeorm");
const geographic_unit_entity_1 = require("./geographic-unit.entity");
let EthnicitySecondary = class EthnicitySecondary {
};
exports.EthnicitySecondary = EthnicitySecondary;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], EthnicitySecondary.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'geo_unit_id' }),
    __metadata("design:type", Number)
], EthnicitySecondary.prototype, "geo_unit_id", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", Number)
], EthnicitySecondary.prototype, "year", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'first_ethnicity' }),
    __metadata("design:type", String)
], EthnicitySecondary.prototype, "first_ethnicity", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'second_ethnicity' }),
    __metadata("design:type", String)
], EthnicitySecondary.prototype, "second_ethnicity", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", Number)
], EthnicitySecondary.prototype, "persons", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'numeric' }),
    __metadata("design:type", Number)
], EthnicitySecondary.prototype, "percent", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => geographic_unit_entity_1.GeographicUnit),
    (0, typeorm_1.JoinColumn)({ name: 'geo_unit_id' }),
    __metadata("design:type", geographic_unit_entity_1.GeographicUnit)
], EthnicitySecondary.prototype, "geoUnit", void 0);
exports.EthnicitySecondary = EthnicitySecondary = __decorate([
    (0, typeorm_1.Entity)('ethnicity_secondary')
], EthnicitySecondary);
//# sourceMappingURL=ethnicity-secondary.entity.js.map