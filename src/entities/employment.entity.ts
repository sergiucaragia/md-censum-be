import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { GeographicUnit } from './geographic-unit.entity';

@Entity('employment')
export class Employment {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'geo_unit_id' })
  geo_unit_id: number;

  @Column()
  year: number;

  @Column({ name: 'total_15plus' })
  total_15plus: number;

  @Column({ name: 'labor_force' })
  labor_force: number;

  @Column()
  occupied: number;

  @Column()
  unemployed: number;

  @Column()
  inactive: number;

  @Column({ name: 'participation_rate', type: 'numeric' })
  participation_rate: number;

  @Column({ name: 'inactivity_rate', type: 'numeric' })
  inactivity_rate: number;

  @ManyToOne(() => GeographicUnit)
  @JoinColumn({ name: 'geo_unit_id' })
  geoUnit: GeographicUnit;
}
