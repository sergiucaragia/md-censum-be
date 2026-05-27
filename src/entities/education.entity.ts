import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { GeographicUnit } from './geographic-unit.entity';

@Entity('education')
export class Education {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'geo_unit_id' })
  geo_unit_id: number;

  @Column()
  year: number;

  @Column()
  level: string;

  @Column()
  total: number;

  @Column({ type: 'numeric' })
  percent: number;

  @Column()
  male: number;

  @Column()
  female: number;

  @Column()
  urban: number;

  @Column()
  rural: number;

  @ManyToOne(() => GeographicUnit)
  @JoinColumn({ name: 'geo_unit_id' })
  geoUnit: GeographicUnit;
}
