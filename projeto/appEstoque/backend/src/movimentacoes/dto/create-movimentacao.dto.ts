import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsEnum, IsInt, IsNotEmpty, Min } from 'class-validator';
import { TipoMovimentacao } from '@prisma/client';

export class CreateMovimentacaoDto {
  @ApiProperty({ example: 1 })
  @Type(() => Number)
  @IsNotEmpty({ message: 'O produto é obrigatório' })
  @IsInt({ message: 'O produto deve ser um número inteiro' })
  produtoId!: number;

  @ApiProperty({ enum: TipoMovimentacao, example: TipoMovimentacao.ENTRADA })
  @IsNotEmpty({ message: 'O tipo é obrigatório' })
  @IsEnum(TipoMovimentacao, { message: 'O tipo deve ser ENTRADA ou SAIDA' })
  tipo!: TipoMovimentacao;

  @ApiProperty({ example: 10 })
  @Type(() => Number)
  @IsNotEmpty({ message: 'A quantidade é obrigatória' })
  @IsInt({ message: 'A quantidade deve ser um número inteiro' })
  @Min(1, { message: 'A quantidade deve ser maior que zero' })
  quantidade!: number;
}
