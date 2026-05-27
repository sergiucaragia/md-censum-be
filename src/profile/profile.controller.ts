import { Controller, Get, NotFoundException, Param } from "@nestjs/common";
import {
  ApiNotFoundResponse,
  ApiOperation,
  ApiParam,
  ApiTags,
} from "@nestjs/swagger";
import { ProfileService } from "./profile.service";

@ApiTags("Profile")
@Controller("api/profile")
export class ProfileController {
  constructor(private readonly svc: ProfileService) {}

  @Get(":cuatm")
  @ApiOperation({
    summary: "Profil complet localitate",
    description:
      "Returnează toate secțiunile de date pentru o unitate geografică într-un singur apel (16 query-uri în paralel).",
  })
  @ApiParam({
    name: "cuatm",
    description: "Cod CUATM 7 cifre",
    example: "0100000",
  })
  @ApiNotFoundResponse({ description: "cuatm not found" })
  async getProfile(@Param("cuatm") cuatm: string) {
    const data = await this.svc.getProfile(cuatm);
    if (!data) throw new NotFoundException("Localitate negăsită");
    return { success: true, data };
  }
}
