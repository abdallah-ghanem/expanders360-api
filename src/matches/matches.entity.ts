import {
  Entity,
  PrimaryGeneratedColumn,
  ManyToOne,
  Column,
  Unique,
  CreateDateColumn,
} from 'typeorm';
import { Project } from '../projects/projects.entity';
import { Vendor } from '../vendors/vendors.entity';

@Entity('matches')
@Unique(['project', 'vendor'])
export class Match {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Project, { onDelete: 'CASCADE' })
  project: Project;

  @ManyToOne(() => Vendor, { onDelete: 'CASCADE' })
  vendor: Vendor;

  @Column('float')
  score: number;

  @CreateDateColumn()
  created_at: Date;
}
