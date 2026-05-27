import { Controller, Get, NotFoundException, Param, Query } from '@nestjs/common';
import { ApiNotFoundResponse, ApiOperation, ApiParam, ApiQuery, ApiTags } from '@nestjs/swagger';
import { InfographicsService } from './infographics.service';

const SLUGS = [
  'population-history', 'population-pyramid', 'population-by-region',
  'ethnic-composition', 'language-distribution', 'religion-distribution',
  'education-levels', 'employment-status', 'economic-sectors', 'occupation-groups',
];

@ApiTags('Infographics')
@Controller('api/infographics')
export class InfographicsController {
  constructor(private readonly svc: InfographicsService) {}

  @Get()
  @ApiOperation({ summary: 'Catalog infografice disponibile' })
  listInfographics() {
    const data = this.svc.listInfographics();
    return { success: true, count: data.length, data };
  }

  @Get(':slug/data')
  @ApiOperation({ summary: 'Date pentru un infografic' })
  @ApiParam({ name: 'slug', enum: SLUGS, example: 'ethnic-composition' })
  @ApiQuery({ name: 'cuatm', required: false, example: '0000000', description: 'Default: `0000000` (național).' })
  @ApiNotFoundResponse({ description: 'Slug negăsit' })
  async getInfographicData(
    @Param('slug') slug: string,
    @Query('cuatm') cuatm?: string,
  ) {
    const item = this.svc.getInfographic(slug);
    if (!item) throw new NotFoundException('Infografic negăsit');

    const resolvedCuatm = cuatm || '0000000';
    const data = await this.svc.fetchData(slug, resolvedCuatm);

    return {
      success: true,
      infographic: item,
      cuatm: resolvedCuatm,
      count: Array.isArray(data) ? data.length : null,
      data,
    };
  }

  @Get(':slug')
  @ApiOperation({ summary: 'Metadate un infografic' })
  @ApiParam({ name: 'slug', enum: SLUGS, example: 'population-pyramid' })
  @ApiNotFoundResponse({ description: 'Slug negăsit' })
  getInfographic(@Param('slug') slug: string) {
    const data = this.svc.getInfographic(slug);
    if (!data) throw new NotFoundException('Infografic negăsit');
    return { success: true, data };
  }
}
