import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('vendors')
export class Vendor {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column('simple-json')
  countries_supported: string[];

  @Column('simple-json')
  services_offered: string[];

  @Column('float', { default: 0 })
  rating: number; // 0..5

  @Column('int', { default: 24 })
  response_sla_hours: number; // e.g., 24

  /* @Column({ default: false })
  sla_expired: boolean; */
}
