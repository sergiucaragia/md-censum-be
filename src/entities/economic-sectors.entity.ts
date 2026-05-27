import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { GeographicUnit } from './geographic-unit.entity';

@Entity('economic_sectors')
export class EconomicSectors {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'geo_unit_id' })
  geo_unit_id: number;

  @Column()
  year: number;

  @Column()
  sector: string;

  @Column()
  count: number;

  @Column({ type: 'numeric' })
  percent: number;

  @ManyToOne(() => GeographicUnit)
  @JoinColumn({ name: 'geo_unit_id' })
  geoUnit: GeographicUnit;
}
