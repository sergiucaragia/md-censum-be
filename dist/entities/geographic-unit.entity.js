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
exports.GeographicUnit = void 0;
const typeorm_1 = require("typeorm");
let GeographicUnit = class GeographicUnit {
};
exports.GeographicUnit = GeographicUnit;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], GeographicUnit.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ unique: true }),
    __metadata("design:type", String)
], GeographicUnit.prototype, "cuatm", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], GeographicUnit.prototype, "name", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], GeographicUnit.prototype, "type", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'parent_id', nullable: true }),
    __metadata("design:type", Number)
], GeographicUnit.prototype, "parent_id", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => GeographicUnit, (gu) => gu.children, { nullable: true }),
    (0, typeorm_1.JoinColumn)({ name: 'parent_id' }),
    __metadata("design:type", GeographicUnit)
], GeographicUnit.prototype, "parent", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => GeographicUnit, (gu) => gu.parent),
    __metadata("design:type", Array)
], GeographicUnit.prototype, "children", void 0);
exports.GeographicUnit = GeographicUnit = __decorate([
    (0, typeorm_1.Entity)('geographic_units')
], GeographicUnit);
//# sourceMappingURL=geographic-unit.entity.js.map