import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { GeographicUnit } from './geographic-unit.entity';

@Entity('marital_status')
export class MaritalStatus {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'geo_unit_id' })
  geo_unit_id: number;

  @Column()
  year: number;

  @Column({ name: 'total_15plus' })
  total_15plus: number;

  @Column({ name: 'never_married' })
  never_married: number;

  @Column({ name: 'never_married_m' })
  never_married_m: number;

  @Column({ name: 'never_married_f' })
  never_married_f: number;

  @Column()
  married: number;

  @Column({ name: 'married_m' })
  married_m: number;

  @Column({ name: 'married_f' })
  married_f: number;

  @Column()
  widowed: number;

  @Column({ name: 'widowed_m' })
  widowed_m: number;

  @Column({ name: 'widowed_f' })
  widowed_f: number;

  @Column()
  divorced: number;

  @Column({ name: 'divorced_m' })
  divorced_m: number;

  @Column({ name: 'divorced_f' })
  divorced_f: number;

  @ManyToOne(() => GeographicUnit)
  @JoinColumn({ name: 'geo_unit_id' })
  geoUnit: GeographicUnit;
}
