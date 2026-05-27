import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { InfographicsController } from './infographics.controller';
import { InfographicsService } from './infographics.service';
import { PopulationHistory } from '../entities/population-history.entity';
import { AgeDistribution } from '../entities/age-distribution.entity';
import { PopulationStats } from '../entities/population-stats.entity';
import { Ethnicity } from '../entities/ethnicity.entity';
import { LanguageData } from '../entities/language-data.entity';
import { Religion } from '../entities/religion.entity';
import { Education } from '../entities/education.entity';
import { Employment } from '../entities/employment.entity';
import { EconomicSectors } from '../entities/economic-sectors.entity';
import { Occupation } from '../entities/occupation.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      PopulationHistory,
      AgeDistribution,
      PopulationStats,
      Ethnicity,
      LanguageData,
      Religion,
      Education,
      Employment,
      EconomicSectors,
      Occupation,
    ]),
  ],
  controllers: [InfographicsController],
  providers: [InfographicsService],
})
export class InfographicsModule {}
