import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Client } from '../clients/clients.entity';

@Entity('projects')
export class Project {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Client, (client) => client.projects)
  @JoinColumn({ name: 'client_id' })
  client: Client;

  @Column()
  country: string;

  @Column('simple-json')
  services_needed: string[];

  @Column('decimal', { precision: 12, scale: 2 })
  budget: number;

  @Column({ default: 'active' })
  status: 'active' | 'paused' | 'closed';
}
