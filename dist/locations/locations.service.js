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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.LocationsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const geographic_unit_entity_1 = require("../entities/geographic-unit.entity");
let LocationsService = class LocationsService {
    constructor(geoUnitRepo) {
        this.geoUnitRepo = geoUnitRepo;
    }
    getLocations(type) {
        return this.geoUnitRepo.find({
            select: { id: true, cuatm: true, name: true, type: true, parent_id: true },
            where: type ? { type } : {},
            order: { type: 'ASC', name: 'ASC' },
        });
    }
    async getLocationsTree() {
        const rows = await this.geoUnitRepo.find({
            select: { id: true, cuatm: true, name: true, type: true, parent_id: true },
            order: { type: 'ASC', name: 'ASC' },
        });
        const byId = {};
        for (const r of rows) {
            r.children = [];
            byId[r.id] = r;
        }
        const roots = [];
        for (const r of rows) {
            if (r.parent_id && byId[r.parent_id]) {
                byId[r.parent_id].children.push(r);
            }
            else if (!r.parent_id) {
                roots.push(r);
            }
        }
        return roots;
    }
    searchLocations(q, type, limit = 20) {
        if (!q || q.trim().length < 2) {
            throw new common_1.BadRequestException('Minim 2 caractere');
        }
        const parsedLimit = parseInt(String(limit)) || 20;
        const qb = this.geoUnitRepo
            .createQueryBuilder('gu')
            .select('gu.id', 'id')
            .addSelect('gu.cuatm', 'cuatm')
            .addSelect('gu.name', 'name')
            .addSelect('gu.type', 'type')
            .addSelect('gu.parent_id', 'parent_id')
            .addSelect('p.name', 'parent_name')
            .leftJoin('gu.parent', 'p')
            .where('gu.name ILIKE :q', { q: `%${q.trim()}%` })
            .orderBy('gu.type', 'ASC')
            .addOrderBy('gu.name', 'ASC')
            .limit(parsedLimit);
        if (type) {
            qb.andWhere('gu.type = :type', { type });
        }
        return qb.getRawMany();
    }
    async getLocation(cuatm) {
        const row = await this.geoUnitRepo
            .createQueryBuilder('gu')
            .select('gu.id', 'id')
            .addSelect('gu.cuatm', 'cuatm')
            .addSelect('gu.name', 'name')
            .addSelect('gu.type', 'type')
            .addSelect('gu.parent_id', 'parent_id')
            .addSelect('p.name', 'parent_name')
            .leftJoin('gu.parent', 'p')
            .where('gu.cuatm = :cuatm', { cuatm })
            .getRawOne();
        return row ?? null;
    }
};
exports.LocationsService = LocationsService;
exports.LocationsService = LocationsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(geographic_unit_entity_1.GeographicUnit)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], LocationsService);
//# sourceMappingURL=locations.service.js.map