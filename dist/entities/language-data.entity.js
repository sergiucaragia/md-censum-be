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
exports.LanguageData = void 0;
const typeorm_1 = require("typeorm");
const geographic_unit_entity_1 = require("./geographic-unit.entity");
let LanguageData = class LanguageData {
};
exports.LanguageData = LanguageData;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], LanguageData.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'geo_unit_id' }),
    __metadata("design:type", Number)
], LanguageData.prototype, "geo_unit_id", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", Number)
], LanguageData.prototype, "year", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], LanguageData.prototype, "type", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], LanguageData.prototype, "language", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", Number)
], LanguageData.prototype, "total", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", Number)
], LanguageData.prototype, "urban", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", Number)
], LanguageData.prototype, "rural", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => geographic_unit_entity_1.GeographicUnit),
    (0, typeorm_1.JoinColumn)({ name: 'geo_unit_id' }),
    __metadata("design:type", geographic_unit_entity_1.GeographicUnit)
], LanguageData.prototype, "geoUnit", void 0);
exports.LanguageData = LanguageData = __decorate([
    (0, typeorm_1.Entity)('language_data')
], LanguageData);
//# sourceMappingURL=language-data.entity.js.map