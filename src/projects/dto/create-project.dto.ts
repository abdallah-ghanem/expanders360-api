import { IsString, IsNumber, IsArray } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateProjectDto {
  @ApiProperty({ example: 1 })
  clientId: number;

  @ApiProperty({ example: 'Egypt' })
  @IsString()
  country: string;

  @ApiProperty({ example: ['Marketing', 'Logistics'] })
  @IsArray()
  services_needed: string[];

  @ApiProperty({ example: 50000 })
  @IsNumber()
  budget: number;

  @ApiProperty({ example: 'active' })
  @IsString()
  status?: 'active' | 'paused' | 'closed';
}
