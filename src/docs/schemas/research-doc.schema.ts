import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { ApiProperty } from '@nestjs/swagger';

export type ResearchDocDocument = ResearchDoc & Document;

@Schema({ timestamps: true })
export class ResearchDoc {
  @ApiProperty({
    description: 'Foreign key reference to MySQL Project.id',
    example: 101,
  })
  @Prop({ type: Number, required: true })
  projectId: number;

  @ApiProperty({
    description: 'Title of the research document',
    example: 'Market Analysis Report',
  })
  @Prop({ required: true })
  title: string;

  @ApiProperty({
    description: 'Content or body of the research document',
    example: 'This document contains insights about...',
    required: false,
  })
  @Prop()
  content: string;

  @ApiProperty({
    description: 'Tags to categorize the document',
    example: ['finance', 'startup', 'expansion'],
    isArray: true,
    required: false,
  })
  @Prop([String])
  tags: string[];
}

export const ResearchDocSchema = SchemaFactory.createForClass(ResearchDoc);

// Indexes
// research-doc.schema.ts
ResearchDocSchema.index({
  title: 'text',
  content: 'text',
});

ResearchDocSchema.index({ tags: 1 });
ResearchDocSchema.index({ projectId: 1 });

