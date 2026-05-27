import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { GeographicUnit } from './geographic-unit.entity';

@Entity('population_stats')
export class PopulationStats {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'geo_unit_id' })
  geo_unit_id: number;

  @Column()
  year: number;

  @Column()
  total: number;

  @Column()
  urban: number;

  @Column()
  rural: number;

  @Column()
  male: number;

  @Column()
  female: number;

  @Column({ type: 'numeric' })
  density: number;

  @ManyToOne(() => GeographicUnit)
  @JoinColumn({ name: 'geo_unit_id' })
  geoUnit: GeographicUnit;
}
