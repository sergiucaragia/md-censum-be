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
exports.PopulationHistory = void 0;
const typeorm_1 = require("typeorm");
let PopulationHistory = class PopulationHistory {
};
exports.PopulationHistory = PopulationHistory;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], PopulationHistory.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'census_year', nullable: true }),
    __metadata("design:type", Number)
], PopulationHistory.prototype, "census_year", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'census_date', type: 'date', nullable: true }),
    __metadata("design:type", String)
], PopulationHistory.prototype, "census_date", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'numeric', nullable: true }),
    __metadata("design:type", Number)
], PopulationHistory.prototype, "total", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'numeric', nullable: true }),
    __metadata("design:type", Number)
], PopulationHistory.prototype, "urban", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'numeric', nullable: true }),
    __metadata("design:type", Number)
], PopulationHistory.prototype, "rural", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'numeric', nullable: true }),
    __metadata("design:type", Number)
], PopulationHistory.prototype, "density", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'numeric', nullable: true }),
    __metadata("design:type", Number)
], PopulationHistory.prototype, "male", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'numeric', nullable: true }),
    __metadata("design:type", Number)
], PopulationHistory.prototype, "female", void 0);
exports.PopulationHistory = PopulationHistory = __decorate([
    (0, typeorm_1.Entity)('population_history')
], PopulationHistory);
//# sourceMappingURL=population-history.entity.js.map