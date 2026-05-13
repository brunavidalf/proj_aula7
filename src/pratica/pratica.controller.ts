import {
  Body,
  Controller,
  Get,
  Post,
  Query,
} from '@nestjs/common';

import { PraticaService } from './pratica.service';

@Controller()
export class PraticaController {

  constructor(
    private readonly praticaService:
      PraticaService,
  ) {}

  @Post('pratica')
  cadastrar(@Body() body: any) {
    return this.praticaService.cadastrar(body);
  }

  @Get('historico')
  listarHistorico(@Query() query: any) {
    return this.praticaService
      .listarHistorico(query);
  }

  @Get('estatisticas')
  gerarEstatisticas() {
    return this.praticaService
      .gerarEstatisticas();
  }
}