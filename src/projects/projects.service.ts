import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Project } from './projects.entity';
import { CreateProjectDto } from './dto/create-project.dto';
import { UpdateProjectDto } from './dto/update-project.dto';
import { Client } from '../clients/clients.entity';

@Injectable()
export class ProjectsService {
  constructor(
    @InjectRepository(Project)
    private projectRepo: Repository<Project>,
    @InjectRepository(Client)
    private clientRepo: Repository<Client>,
  ) {}

  async create(dto: CreateProjectDto, user: any) {
    let client: Client | null = null;

    if (user.role === 'client') {
      client = await this.clientRepo.findOne({ where: { id: user.id } });
    } else if (user.role === 'admin') {
      client = await this.clientRepo.findOne({ where: { id: dto.clientId } });
    }

    if (!client) throw new NotFoundException('Client not found');

    const project = this.projectRepo.create({
      client,
      country: dto.country,
      services_needed: dto.services_needed,
      budget: dto.budget,
      status: dto.status ?? 'active',
    });
    return this.projectRepo.save(project);
  }

  async findAll() {
    return this.projectRepo.find({ relations: ['client'] });
  }

  async findById(id: number) {
    return this.projectRepo.findOne({ where: { id }, relations: ['client'] });
  }

  async update(id: number, dto: UpdateProjectDto, user: any) {
    const project = await this.projectRepo.findOne({ where: { id }, relations: ['client'] });
    if (!project) throw new NotFoundException('Project not found');

    // تحقق من صلاحيات التعديل
    if (user.role === 'client' && project.client.id !== user.id) {
      throw new ForbiddenException('You cannot edit this project');
    }

    Object.assign(project, dto);
    return this.projectRepo.save(project);
  }

  async remove(id: number, user: any) {
    const project = await this.projectRepo.findOne({ where: { id }, relations: ['client'] });
    if (!project) throw new NotFoundException('Project not found');

    // تحقق من صلاحيات الحذف
    if (user.role === 'client' && project.client.id !== user.id) {
      throw new ForbiddenException('You cannot delete this project');
    }

    await this.projectRepo.remove(project);
    return { message: 'Project deleted successfully' };
  }
  // projects.service.ts
async search(query: { country?: string; status?: string; service?: string }) {
  const qb = this.projectRepo.createQueryBuilder('project')
    .leftJoinAndSelect('project.client', 'client');

  if (query.country) {
    qb.andWhere('project.country = :country', { country: query.country });
  }

  if (query.status) {
    qb.andWhere('project.status = :status', { status: query.status });
  }

  if (query.service) {
    qb.andWhere('JSON_CONTAINS(project.services_needed, :service)', { service: `"${query.service}"` });
  }

  return qb.getMany();
}

}
