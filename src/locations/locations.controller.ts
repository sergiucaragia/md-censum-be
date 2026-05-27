import {
  Controller,
  Get,
  NotFoundException,
  Param,
  Query,
} from "@nestjs/common";
import {
  ApiNotFoundResponse,
  ApiOperation,
  ApiParam,
  ApiQuery,
  ApiTags,
} from "@nestjs/swagger";
import { LocationsService } from "./locations.service";
import { ProfileService } from "../profile/profile.service";

@ApiTags("Locations")
@Controller("api/locations")
export class LocationsController {
  constructor(
    private readonly svc: LocationsService,
    private readonly profileSvc: ProfileService,
  ) {}

  @Get("search")
  @ApiOperation({
    summary: "Căutare localitate după denumire (minim 2 caractere)",
  })
  @ApiQuery({ name: "q", required: true, example: "Soroca" })
  @ApiQuery({ name: "type", required: false, example: "raion" })
  @ApiQuery({ name: "limit", required: false, example: 20 })
  async search(
    @Query("q") q: string,
    @Query("type") type?: string,
    @Query("limit") limit?: string,
  ) {
    const data = await this.svc.searchLocations(q, type, parseInt(limit) || 20);
    return { success: true, count: data.length, data };
  }

  @Get("tree")
  @ApiOperation({ summary: "Arbore ierarhic național → raion → localitate" })
  async getTree() {
    const data = await this.svc.getLocationsTree();
    return { success: true, data };
  }

  @Get()
  @ApiOperation({ summary: "Listă unități geografice" })
  @ApiQuery({
    name: "type",
    required: false,
    enum: ["national", "municipiu", "raion", "oras", "localitate"],
  })
  async getLocations(@Query("type") type?: string) {
    const data = await this.svc.getLocations(type);
    return { success: true, count: data.length, data };
  }

  @Get(":cuatm/profile")
  @ApiOperation({
    summary: "Profil complet (alias pentru /api/profile/:cuatm)",
  })
  @ApiParam({ name: "cuatm", example: "0100000" })
  @ApiNotFoundResponse({ description: "cuatm not found" })
  async getLocationProfile(@Param("cuatm") cuatm: string) {
    const data = await this.profileSvc.getProfile(cuatm);
    if (!data) throw new NotFoundException("Localitate negăsită");
    return { success: true, data };
  }

  @Get(":cuatm")
  @ApiOperation({ summary: "Metadate o unitate geografică" })
  @ApiParam({ name: "cuatm", example: "0100000" })
  @ApiNotFoundResponse({ description: "cuatm not found" })
  async getLocation(@Param("cuatm") cuatm: string) {
    const data = await this.svc.getLocation(cuatm);
    if (!data) throw new NotFoundException("Localitate negăsită");
    return { success: true, data };
  }
}
