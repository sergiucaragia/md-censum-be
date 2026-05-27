import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany, JoinColumn } from 'typeorm';

@Entity('geographic_units')
export class GeographicUnit {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  cuatm: string;

  @Column()
  name: string;

  @Column()
  type: string;

  @Column({ name: 'parent_id', nullable: true })
  parent_id: number | null;

  @Column({ name: 'area_km2', type: 'numeric', nullable: true })
  area_km2: number | null;

  @ManyToOne(() => GeographicUnit, (gu) => gu.children, { nullable: true })
  @JoinColumn({ name: 'parent_id' })
  parent: GeographicUnit;

  @OneToMany(() => GeographicUnit, (gu) => gu.parent)
  children: GeographicUnit[];
}
