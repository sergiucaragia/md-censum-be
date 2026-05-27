import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { GeographicUnit } from './geographic-unit.entity';

@Entity('ethnicity_secondary')
export class EthnicitySecondary {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'geo_unit_id' })
  geo_unit_id: number;

  @Column()
  year: number;

  @Column({ name: 'first_ethnicity' })
  first_ethnicity: string;

  @Column({ name: 'second_ethnicity' })
  second_ethnicity: string;

  @Column()
  persons: number;

  @Column({ type: 'numeric' })
  percent: number;

  @ManyToOne(() => GeographicUnit)
  @JoinColumn({ name: 'geo_unit_id' })
  geoUnit: GeographicUnit;
}
