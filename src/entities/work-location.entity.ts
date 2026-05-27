import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('work_location')
export class WorkLocation {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  year: number;

  @Column()
  region: string;

  @Column({ name: 'total_occupied', nullable: true })
  total_occupied: number;

  @Column({ name: 'same_locality', nullable: true })
  same_locality: number;

  @Column({ name: 'other_locality_same_raion', nullable: true })
  other_locality_same_raion: number;

  @Column({ name: 'other_raion', nullable: true })
  other_raion: number;

  @Column({ name: 'same_region', nullable: true })
  same_region: number;

  @Column({ name: 'other_region', nullable: true })
  other_region: number;

  @Column({ name: 'no_fixed', nullable: true })
  no_fixed: number;

  @Column({ nullable: true })
  abroad: number;
}
