import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { GeographicUnit } from './geographic-unit.entity';

@Entity('birth_place')
export class BirthPlace {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'geo_unit_id' })
  geo_unit_id: number;

  @Column()
  year: number;

  @Column()
  total: number;

  @Column({ name: 'total_declared' })
  total_declared: number;

  @Column({ name: 'born_in_moldova' })
  born_in_moldova: number;

  @Column({ name: 'born_abroad' })
  born_abroad: number;

  @Column({ name: 'not_declared' })
  not_declared: number;

  @Column({ name: 'same_locality' })
  same_locality: number;

  @Column({ name: 'same_raion_diff_locality' })
  same_raion_diff_locality: number;

  @Column({ name: 'diff_raion_municipiu' })
  diff_raion_municipiu: number;

  @ManyToOne(() => GeographicUnit)
  @JoinColumn({ name: 'geo_unit_id' })
  geoUnit: GeographicUnit;
}
