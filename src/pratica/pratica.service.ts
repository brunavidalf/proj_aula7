import { Injectable } from '@nestjs/common';

import { InjectModel } from '@nestjs/mongoose';

import { Model } from 'mongoose';

import {
  Pratica,
  PraticaDocument,
} from './pratica.model';

@Injectable()
export class PraticaService {

  constructor(
    @InjectModel(Pratica.name)
    private praticaModel: Model<PraticaDocument>,
  ) {}

  async cadastrar(dados: any) {
    const novaPratica =
      new this.praticaModel(dados);

    return novaPratica.save();
  }

  async listarHistorico(filtros: any) {

    const query: any = {};

    if (filtros.nomeUsuario) {
      query.nomeUsuario =
        filtros.nomeUsuario;
    }

    if (filtros.tipo) {
      query.tipo = filtros.tipo;
    }

    return this.praticaModel
      .find(query)
      .exec();
  }

  async gerarEstatisticas() {

    const praticas =
      await this.praticaModel.find().exec();

    const totalGeral = praticas.length;

    return {
      totalGeral,
    };
  }
}