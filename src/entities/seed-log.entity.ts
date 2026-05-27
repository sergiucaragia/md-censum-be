import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('seed_log')
export class SeedLog {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ nullable: true })
  source: string;

  @Column({ name: 'seeded_at', type: 'timestamp', default: () => 'NOW()' })
  seeded_at: Date;
}
