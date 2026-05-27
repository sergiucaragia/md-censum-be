import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('population_history')
export class PopulationHistory {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'census_year', nullable: true })
  census_year: number;

  @Column({ name: 'census_date', type: 'date', nullable: true })
  census_date: string;

  @Column({ type: 'numeric', nullable: true })
  total: number;

  @Column({ type: 'numeric', nullable: true })
  urban: number;

  @Column({ type: 'numeric', nullable: true })
  rural: number;

  @Column({ type: 'numeric', nullable: true })
  density: number;

  @Column({ type: 'numeric', nullable: true })
  male: number;

  @Column({ type: 'numeric', nullable: true })
  female: number;
}
