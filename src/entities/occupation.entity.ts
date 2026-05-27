import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { GeographicUnit } from './geographic-unit.entity';

@Entity('occupation')
export class Occupation {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'geo_unit_id' })
  geo_unit_id: number;

  @Column()
  year: number;

  @Column({ name: 'occupation_group' })
  occupation_group: string;

  @Column()
  persons: number;

  @Column({ type: 'numeric' })
  percent: number;

  @ManyToOne(() => GeographicUnit)
  @JoinColumn({ name: 'geo_unit_id' })
  geoUnit: GeographicUnit;
}
