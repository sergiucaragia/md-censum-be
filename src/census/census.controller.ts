import { Controller, Get, NotFoundException, Param, Query } from '@nestjs/common';
import {
  ApiOperation,
  ApiParam,
  ApiQuery,
  ApiTags,
  ApiOkResponse,
  ApiNotFoundResponse,
} from '@nestjs/swagger';
import { CensusService } from './census.service';

const CUATM_PARAM = {
  name: 'cuatm',
  description: 'Cod CUATM 7 cifre. Național: `0000000`, Mun. Chișinău: `0100000`.',
  example: '0100000',
};

@ApiTags('Census')
@Controller('api/census')
export class CensusController {
  constructor(private readonly svc: CensusService) {}

  // ── GEO UNITS ──────────────────────────────────────────────────────────────

  @Get('geo-units')
  @ApiOperation({ summary: 'Toate unitățile geografice' })
  @ApiOkResponse({ description: 'Listă completă' })
  async getGeoUnits() {
    const data = await this.svc.getGeoUnits();
    return { success: true, count: data.length, data };
  }

  @Get('geo-units/:cuatm')
  @ApiOperation({ summary: 'O unitate geografică' })
  @ApiParam(CUATM_PARAM)
  @ApiNotFoundResponse({ description: 'Negăsit' })
  async getGeoUnit(@Param('cuatm') cuatm: string) {
    const data = await this.svc.getGeoUnit(cuatm);
    if (!data.length) throw new NotFoundException('Unitate geografică negăsită');
    return { success: true, data: data[0] };
  }

  // ── POPULATION ─────────────────────────────────────────────────────────────

  @Get('population/history')
  @ApiOperation({ summary: 'Evoluție istorică populație (1959–2024) — național' })
  @ApiOkResponse({ description: 'Serii istorice cu M/F din 2024' })
  async getPopulationHistory() {
    const data = await this.svc.getPopulationHistory();
    return { success: true, count: data.length, data };
  }

  @Get('population/raions')
  @ApiOperation({ summary: 'Populație pentru toate raioanele și municipiile' })
  @ApiQuery({ name: 'year', required: false, example: 2024 })
  async getPopulationByRaions(@Query('year') year?: string) {
    const data = await this.svc.getPopulationByRaions(parseInt(year) || 2024);
    return { success: true, count: data.length, data };
  }

  @Get('population/:cuatm')
  @ApiOperation({ summary: 'Statistici populație pentru o localitate' })
  @ApiParam(CUATM_PARAM)
  @ApiNotFoundResponse({ description: 'Date negăsite' })
  async getPopulationStats(@Param('cuatm') cuatm: string) {
    const data = await this.svc.getPopulationStats(cuatm);
    if (!data.length) throw new NotFoundException('Date negăsite');
    return { success: true, data };
  }

  // ── DENSITY ────────────────────────────────────────────────────────────────

  @Get('density/raions')
  @ApiOperation({ summary: 'Densitate populație per raion/municipiu — comparație 2024 vs 2014' })
  @ApiOkResponse({ description: 'Lista cu densitate 2024, 2014, variație % și suprafață' })
  async getDensityRaions() {
    const data = await this.svc.getDensityRaions();
    return { success: true, count: data.length, data };
  }

  // ── AGE / MARITAL ──────────────────────────────────────────────────────────

  @Get('age/:cuatm')
  @ApiOperation({ summary: 'Distribuție pe vârste (grupe de 5 ani, M/F, urban/rural)' })
  @ApiParam(CUATM_PARAM)
  async getAgeDistribution(@Param('cuatm') cuatm: string) {
    const data = await this.svc.getAgeDistribution(cuatm);
    return { success: true, count: data.length, data };
  }

  @Get('marital-status/:cuatm')
  @ApiOperation({ summary: 'Starea civilă (15+ ani) cu defalcare pe sex' })
  @ApiParam(CUATM_PARAM)
  async getMaritalStatus(@Param('cuatm') cuatm: string) {
    const data = await this.svc.getMaritalStatus(cuatm);
    return { success: true, data };
  }

  // ── ETHNICITY ──────────────────────────────────────────────────────────────

  @Get('ethnicity/secondary/:cuatm')
  @ApiOperation({ summary: 'A doua etnie declarată' })
  @ApiParam(CUATM_PARAM)
  async getEthnicitySecondary(@Param('cuatm') cuatm: string) {
    const data = await this.svc.getEthnicitySecondary(cuatm);
    return { success: true, count: data.length, data };
  }

  @Get('ethnicity/:cuatm')
  @ApiOperation({ summary: 'Componența etnică' })
  @ApiParam(CUATM_PARAM)
  async getEthnicity(@Param('cuatm') cuatm: string) {
    const data = await this.svc.getEthnicity(cuatm);
    return { success: true, count: data.length, data };
  }

  // ── RELIGION / LANGUAGE ───────────────────────────────────────────────────

  @Get('religion/:cuatm')
  @ApiOperation({ summary: 'Apartenența religioasă' })
  @ApiParam(CUATM_PARAM)
  async getReligion(@Param('cuatm') cuatm: string) {
    const data = await this.svc.getReligion(cuatm);
    return { success: true, count: data.length, data };
  }

  @Get('language/:cuatm')
  @ApiOperation({ summary: 'Limbă maternă, vorbită și limbi cunoscute' })
  @ApiParam(CUATM_PARAM)
  async getLanguage(@Param('cuatm') cuatm: string) {
    const data = await this.svc.getLanguage(cuatm);
    return { success: true, count: data.length, data };
  }

  // ── EDUCATION ──────────────────────────────────────────────────────────────

  @Get('education/:cuatm')
  @ApiOperation({ summary: 'Nivelul de instruire (cu M/F, urban/rural)' })
  @ApiParam(CUATM_PARAM)
  async getEducation(@Param('cuatm') cuatm: string) {
    const data = await this.svc.getEducation(cuatm);
    return { success: true, count: data.length, data };
  }

  @Get('continuing-education/:cuatm')
  @ApiOperation({ summary: 'Educație continuă pe grupe de vârstă' })
  @ApiParam(CUATM_PARAM)
  async getContinuingEducation(@Param('cuatm') cuatm: string) {
    const data = await this.svc.getContinuingEducation(cuatm);
    return { success: true, count: data.length, data };
  }

  @Get('literacy')
  @ApiOperation({ summary: 'Alfabetizare (10+ ani) — național' })
  @ApiQuery({ name: 'cuatm', required: false, example: '0000000' })
  async getLiteracy(@Query('cuatm') cuatm?: string) {
    const data = await this.svc.getLiteracy(cuatm || '0000000');
    return { success: true, count: data.length, data };
  }

  // ── EMPLOYMENT ─────────────────────────────────────────────────────────────

  @Get('employment/:cuatm')
  @ApiOperation({ summary: 'Statut pe piața muncii (15+ ani)' })
  @ApiParam(CUATM_PARAM)
  async getEmployment(@Param('cuatm') cuatm: string) {
    const data = await this.svc.getEmployment(cuatm);
    return { success: true, data };
  }

  @Get('economic-sectors/:cuatm')
  @ApiOperation({ summary: 'Sectoare de activitate economică' })
  @ApiParam(CUATM_PARAM)
  async getEconomicSectors(@Param('cuatm') cuatm: string) {
    const data = await this.svc.getEconomicSectors(cuatm);
    return { success: true, count: data.length, data };
  }

  @Get('occupation/:cuatm')
  @ApiOperation({ summary: 'Grupe de ocupații' })
  @ApiParam(CUATM_PARAM)
  async getOccupation(@Param('cuatm') cuatm: string) {
    const data = await this.svc.getOccupation(cuatm);
    return { success: true, count: data.length, data };
  }

  @Get('work-location')
  @ApiOperation({ summary: 'Localizarea locului de muncă (național + regiuni)' })
  @ApiQuery({ name: 'year', required: false, example: 2024 })
  async getWorkLocation(@Query('year') year?: string) {
    const data = await this.svc.getWorkLocation(parseInt(year) || 2024);
    return { success: true, count: data.length, data };
  }

  @Get('birth-place/:cuatm')
  @ApiOperation({ summary: 'Locul nașterii' })
  @ApiParam(CUATM_PARAM)
  async getBirthPlace(@Param('cuatm') cuatm: string) {
    const data = await this.svc.getBirthPlace(cuatm);
    return { success: true, data };
  }
}
