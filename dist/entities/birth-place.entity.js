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
exports.BirthPlace = void 0;
const typeorm_1 = require("typeorm");
const geographic_unit_entity_1 = require("./geographic-unit.entity");
let BirthPlace = class BirthPlace {
};
exports.BirthPlace = BirthPlace;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], BirthPlace.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'geo_unit_id' }),
    __metadata("design:type", Number)
], BirthPlace.prototype, "geo_unit_id", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", Number)
], BirthPlace.prototype, "year", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", Number)
], BirthPlace.prototype, "total", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'total_declared' }),
    __metadata("design:type", Number)
], BirthPlace.prototype, "total_declared", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'born_in_moldova' }),
    __metadata("design:type", Number)
], BirthPlace.prototype, "born_in_moldova", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'born_abroad' }),
    __metadata("design:type", Number)
], BirthPlace.prototype, "born_abroad", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'not_declared' }),
    __metadata("design:type", Number)
], BirthPlace.prototype, "not_declared", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'same_locality' }),
    __metadata("design:type", Number)
], BirthPlace.prototype, "same_locality", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'same_raion_diff_locality' }),
    __metadata("design:type", Number)
], BirthPlace.prototype, "same_raion_diff_locality", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'diff_raion_municipiu' }),
    __metadata("design:type", Number)
], BirthPlace.prototype, "diff_raion_municipiu", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => geographic_unit_entity_1.GeographicUnit),
    (0, typeorm_1.JoinColumn)({ name: 'geo_unit_id' }),
    __metadata("design:type", geographic_unit_entity_1.GeographicUnit)
], BirthPlace.prototype, "geoUnit", void 0);
exports.BirthPlace = BirthPlace = __decorate([
    (0, typeorm_1.Entity)('birth_place')
], BirthPlace);
//# sourceMappingURL=birth-place.entity.js.map