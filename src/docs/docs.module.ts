import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { DocsService } from './docs.service';
import { DocsController } from './docs.controller';
import { ResearchDoc, ResearchDocSchema } from './schemas/research-doc.schema';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: ResearchDoc.name, schema: ResearchDocSchema }]),
  ],
  controllers: [DocsController],
  providers: [DocsService],
  exports: [DocsService],
})
export class DocsModule {}
