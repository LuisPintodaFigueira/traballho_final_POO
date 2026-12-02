import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { TipoMovimentacao } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateMovimentacaoDto } from './dto/create-movimentacao.dto';

@Injectable()
export class MovimentacoesService {
  constructor(private prisma: PrismaService) {}

  listar() {
    return this.prisma.movimentacao.findMany({
      orderBy: { criadoEm: 'desc' },
      include: {
        produto: { include: { categoria: { select: { id: true, nome: true } } } },
      },
    });
  }

  async criar(dados: CreateMovimentacaoDto) {
    return this.prisma.$transaction(async (transacao) => {
      const produto = await transacao.produto.findUnique({ where: { id: dados.produtoId } });
      if (!produto) {
        throw new NotFoundException(`Produto ${dados.produtoId} não encontrado`);
      }

      let quantidade = produto.quantidade;
      if (dados.tipo === TipoMovimentacao.ENTRADA) {
        quantidade += dados.quantidade;
      } else {
        if (dados.quantidade > produto.quantidade) {
          throw new BadRequestException(
            `Estoque insuficiente. Disponível: ${produto.quantidade}, solicitado: ${dados.quantidade}`,
          );
        }
        quantidade -= dados.quantidade;
      }

      await transacao.produto.update({ where: { id: dados.produtoId }, data: { quantidade } });
      return transacao.movimentacao.create({
        data: dados,
        include: {
          produto: { include: { categoria: { select: { id: true, nome: true } } } },
        },
      });
    });
  }
}
