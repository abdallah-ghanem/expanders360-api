// src/vendors/dto/create-vendor.dto.ts
import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsArray, IsNumber, Min, Max } from 'class-validator';

export class CreateVendorDto {
  @ApiProperty({
    example: 'CloudVendorX',
    description: 'اسم الـ Vendor',
  })
  @IsString()
  name: string;

  @ApiProperty({
    example: ['Egypt', 'UAE', 'Saudi Arabia'],
    description: 'الدول اللي بيدعمها الـ Vendor',
    type: [String],
  })
  @IsArray()
  countries_supported: string[];

  @ApiProperty({
    example: ['Cloud Hosting', 'Data Backup', 'AI Services'],
    description: 'الخدمات اللي بيقدمها الـ Vendor',
    type: [String],
  })
  @IsArray()
  services_offered: string[];

  @ApiProperty({
    example: 4.5,
    description: 'التقييم (0 – 5)',
  })
  @IsNumber()
  @Min(0)
  @Max(5)
  rating: number;

  @ApiProperty({
    example: 24,
    description: 'SLA response time in hours',
  })
  @IsNumber()
  response_sla_hours: number;
}
