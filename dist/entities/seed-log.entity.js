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
exports.SeedLog = void 0;
const typeorm_1 = require("typeorm");
let SeedLog = class SeedLog {
};
exports.SeedLog = SeedLog;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], SeedLog.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], SeedLog.prototype, "source", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'seeded_at', type: 'timestamp', default: () => 'NOW()' }),
    __metadata("design:type", Date)
], SeedLog.prototype, "seeded_at", void 0);
exports.SeedLog = SeedLog = __decorate([
    (0, typeorm_1.Entity)('seed_log')
], SeedLog);
//# sourceMappingURL=seed-log.entity.js.map