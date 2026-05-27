import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { LocationsController } from './locations.controller';
import { LocationsService } from './locations.service';
import { ProfileModule } from '../profile/profile.module';
import { GeographicUnit } from '../entities/geographic-unit.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([GeographicUnit]),
    ProfileModule,
  ],
  controllers: [LocationsController],
  providers: [LocationsService],
})
export class LocationsModule {}
