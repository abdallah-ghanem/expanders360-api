import { Controller, Post, Get, Delete, Param, Query, Body } from '@nestjs/common';
import { DocsService } from './docs.service';
import { ResearchDoc } from './schemas/research-doc.schema';

@Controller('docs')
export class DocsController {
  constructor(private readonly docsService: DocsService) {}

  @Post()
  create(@Body() body: Partial<ResearchDoc>) {
    return this.docsService.create(body);
  }

  // docs.controller.ts
@Get('search')
async search(
  @Query('projectId') projectId?: string,  // ✅ خليها string مش number
  @Query('tag') tag?: string,
  @Query('q') q?: string,
) {
  return this.docsService.search({ projectId, tag, text: q });
}


  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.docsService.findById(id);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.docsService.deleteById(id);
  }
}
