import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { GeographicUnit } from '../entities/geographic-unit.entity';

@Injectable()
export class LocationsService {
  constructor(
    @InjectRepository(GeographicUnit)
    private readonly geoUnitRepo: Repository<GeographicUnit>,
  ) {}

  getLocations(type?: string) {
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

    const byId: Record<number, any> = {};
    for (const r of rows) {
      (r as any).children = [];
      byId[r.id] = r;
    }

    const roots: any[] = [];
    for (const r of rows) {
      if (r.parent_id && byId[r.parent_id]) {
        byId[r.parent_id].children.push(r);
      } else if (!r.parent_id) {
        roots.push(r);
      }
    }
    return roots;
  }

  searchLocations(q: string, type?: string, limit = 20) {
    if (!q || q.trim().length < 2) {
      throw new BadRequestException('Minim 2 caractere');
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

  async getLocation(cuatm: string) {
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
}
