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
    const praticas = await this.praticaModel.find().exec();

    const totalGeral = praticas.length;

    const totalPorTipo = {};
    const totalPorUsuario = {};

    praticas.forEach((pratica) => {
      totalPorTipo[pratica.tipo] =
        (totalPorTipo[pratica.tipo] || 0) + 1;

      totalPorUsuario[pratica.nomeUsuario] =
        (totalPorUsuario[pratica.nomeUsuario] || 0) + 1;
    });

    const tipoMaisRegistrado = Object.keys(totalPorTipo).sort(
      (a, b) => totalPorTipo[b] - totalPorTipo[a],
    )[0];

    const usuarioComMaisRegistros = Object.keys(totalPorUsuario).sort(
      (a, b) => totalPorUsuario[b] - totalPorUsuario[a],
    )[0];

    const hoje = new Date();
    const trintaDiasAtras = new Date();
    trintaDiasAtras.setDate(hoje.getDate() - 30);

    const registrosUltimos30Dias = praticas.filter((pratica) => {
      const dataPratica = new Date(pratica.data);
      return dataPratica >= trintaDiasAtras && dataPratica <= hoje;
    });

    const mediaDiariaUltimos30Dias =
      registrosUltimos30Dias.length / 30;

    return {
      tipoMaisRegistrado: tipoMaisRegistrado || 'Nenhum registro',
      usuarioComMaisRegistros: usuarioComMaisRegistros || 'Nenhum registro',
      totalPorTipo,
      totalGeral,
      mediaDiariaUltimos30Dias,
    };
  }

}