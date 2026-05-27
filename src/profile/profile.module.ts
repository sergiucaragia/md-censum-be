import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProfileController } from './profile.controller';
import { ProfileService } from './profile.service';
import { GeographicUnit } from '../entities/geographic-unit.entity';
import { PopulationStats } from '../entities/population-stats.entity';
import { AgeDistribution } from '../entities/age-distribution.entity';
import { MaritalStatus } from '../entities/marital-status.entity';
import { Ethnicity } from '../entities/ethnicity.entity';
import { EthnicitySecondary } from '../entities/ethnicity-secondary.entity';
import { Religion } from '../entities/religion.entity';
import { LanguageData } from '../entities/language-data.entity';
import { Education } from '../entities/education.entity';
import { ContinuingEducation } from '../entities/continuing-education.entity';
import { Literacy } from '../entities/literacy.entity';
import { Employment } from '../entities/employment.entity';
import { EconomicSectors } from '../entities/economic-sectors.entity';
import { Occupation } from '../entities/occupation.entity';
import { WorkLocation } from '../entities/work-location.entity';
import { BirthPlace } from '../entities/birth-place.entity';
import { PopulationHistory } from '../entities/population-history.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      GeographicUnit,
      PopulationHistory,
      PopulationStats,
      AgeDistribution,
      MaritalStatus,
      Ethnicity,
      EthnicitySecondary,
      Religion,
      LanguageData,
      Education,
      ContinuingEducation,
      Literacy,
      Employment,
      EconomicSectors,
      Occupation,
      WorkLocation,
      BirthPlace,
    ]),
  ],
  controllers: [ProfileController],
  providers: [ProfileService],
  exports: [ProfileService],
})
export class ProfileModule {}
