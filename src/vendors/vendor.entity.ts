import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('vendors')
export class Vendor {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  // List of countries this vendor supports
  @Column('simple-array')
  countries_supported: string[];

  // List of services this vendor offers
  @Column('simple-array')
  services_offered: string[];

  // Vendor rating (0–5)
  @Column({ type: 'float', default: 0 })
  rating: number;

  // Response SLA in hours
  @Column({ type: 'int', default: 0 })
  response_sla_hours: number;
}
