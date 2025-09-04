import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { ResearchDoc, ResearchDocDocument } from './schemas/research-doc.schema';

@Injectable()
export class DocsService {
  constructor(
    @InjectModel(ResearchDoc.name)
    private readonly researchDocModel: Model<ResearchDocDocument>,
  ) {}

  async create(dto: Partial<ResearchDoc>): Promise<ResearchDoc> {
    const doc = new this.researchDocModel(dto);
    return doc.save();
  }

  async findById(id: string): Promise<ResearchDoc> {
    const doc = await this.researchDocModel.findById(id).exec();
    if (!doc) throw new NotFoundException(`Doc ${id} not found`);
    return doc;
  }

  async deleteById(id: string): Promise<void> {
    const res = await this.researchDocModel.findByIdAndDelete(id).exec();
    if (!res) throw new NotFoundException(`Doc ${id} not found`);
  }

  async search(params: { tag?: string; text?: string; projectId?: string }) {
    const filter: any = {};

    if (params.tag) {
      filter.tags = params.tag;
    }

    if (params.projectId) {
      filter.projectId = params.projectId;
    }

    if (params.text) {
      filter.$text = { $search: params.text }; // لازم تكون عامل text index
    }

    return this.researchDocModel.find(filter).exec();
  }
}
