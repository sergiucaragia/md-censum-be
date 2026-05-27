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
exports.MaritalStatus = void 0;
const typeorm_1 = require("typeorm");
const geographic_unit_entity_1 = require("./geographic-unit.entity");
let MaritalStatus = class MaritalStatus {
};
exports.MaritalStatus = MaritalStatus;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], MaritalStatus.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'geo_unit_id' }),
    __metadata("design:type", Number)
], MaritalStatus.prototype, "geo_unit_id", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", Number)
], MaritalStatus.prototype, "year", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'total_15plus' }),
    __metadata("design:type", Number)
], MaritalStatus.prototype, "total_15plus", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'never_married' }),
    __metadata("design:type", Number)
], MaritalStatus.prototype, "never_married", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'never_married_m' }),
    __metadata("design:type", Number)
], MaritalStatus.prototype, "never_married_m", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'never_married_f' }),
    __metadata("design:type", Number)
], MaritalStatus.prototype, "never_married_f", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", Number)
], MaritalStatus.prototype, "married", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'married_m' }),
    __metadata("design:type", Number)
], MaritalStatus.prototype, "married_m", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'married_f' }),
    __metadata("design:type", Number)
], MaritalStatus.prototype, "married_f", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", Number)
], MaritalStatus.prototype, "widowed", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'widowed_m' }),
    __metadata("design:type", Number)
], MaritalStatus.prototype, "widowed_m", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'widowed_f' }),
    __metadata("design:type", Number)
], MaritalStatus.prototype, "widowed_f", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", Number)
], MaritalStatus.prototype, "divorced", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'divorced_m' }),
    __metadata("design:type", Number)
], MaritalStatus.prototype, "divorced_m", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'divorced_f' }),
    __metadata("design:type", Number)
], MaritalStatus.prototype, "divorced_f", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => geographic_unit_entity_1.GeographicUnit),
    (0, typeorm_1.JoinColumn)({ name: 'geo_unit_id' }),
    __metadata("design:type", geographic_unit_entity_1.GeographicUnit)
], MaritalStatus.prototype, "geoUnit", void 0);
exports.MaritalStatus = MaritalStatus = __decorate([
    (0, typeorm_1.Entity)('marital_status')
], MaritalStatus);
//# sourceMappingURL=marital-status.entity.js.map