// src/vendors/vendors.controller.ts
import { Controller, Post, Body, Get, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { VendorsService } from './vendors.service';
import { CreateVendorDto } from './dto/create-vendor.dto';
import { Vendor } from './vendor.entity';
import { ApiBearerAuth } from '@nestjs/swagger';
import { Roles } from '../auth/roles.decorator'; 
import { RolesGuard } from '../auth/roles.guard';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@ApiTags('Vendors') // 👈 هتظهر مجموعة اسمها Vendors في Swagger
@Controller('vendors')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
export class VendorsController {
  constructor(private readonly vendorsService: VendorsService) {}

  @Post()
  @Roles('admin')
  @ApiOperation({ summary: 'إضافة Vendor جديد' })
  @ApiResponse({ status: 201, description: 'Vendor Created', type: Vendor })
  async create(@Body() dto: CreateVendorDto): Promise<Vendor> {
    return this.vendorsService.create(dto);
  }

  @Get()
  @Roles('admin')
  @ApiOperation({ summary: 'جلب قائمة Vendors' })
  @ApiResponse({ status: 200, description: 'List of vendors', type: [Vendor] })
  async findAll(): Promise<Vendor[]> {
    return this.vendorsService.findAll();
  }
}
