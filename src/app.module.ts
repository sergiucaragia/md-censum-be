import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CensusModule } from './census/census.module';
import { ProfileModule } from './profile/profile.module';
import { LocationsModule } from './locations/locations.module';
import { InfographicsModule } from './infographics/infographics.module';
import { GeographicUnit } from './entities/geographic-unit.entity';
import { PopulationHistory } from './entities/population-history.entity';
import { PopulationStats } from './entities/population-stats.entity';
import { AgeDistribution } from './entities/age-distribution.entity';
import { MaritalStatus } from './entities/marital-status.entity';
import { Ethnicity } from './entities/ethnicity.entity';
import { EthnicitySecondary } from './entities/ethnicity-secondary.entity';
import { Religion } from './entities/religion.entity';
import { LanguageData } from './entities/language-data.entity';
import { Education } from './entities/education.entity';
import { ContinuingEducation } from './entities/continuing-education.entity';
import { Literacy } from './entities/literacy.entity';
import { Employment } from './entities/employment.entity';
import { EconomicSectors } from './entities/economic-sectors.entity';
import { Occupation } from './entities/occupation.entity';
import { WorkLocation } from './entities/work-location.entity';
import { BirthPlace } from './entities/birth-place.entity';
import { SeedLog } from './entities/seed-log.entity';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST,
      port: parseInt(process.env.DB_PORT, 10),
      username: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      entities: [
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
        SeedLog,
      ],
      synchronize: false,
      retryAttempts: 5,
      retryDelay: 2000,
    }),
    CensusModule,
    ProfileModule,
    LocationsModule,
    InfographicsModule,
  ],
})
export class AppModule {}
