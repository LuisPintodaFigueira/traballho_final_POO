import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsInt, IsNotEmpty, IsNumber, IsPositive, IsString, Min, MinLength } from 'class-validator';

export class CreateProdutoDto {
  @ApiProperty({ example: 'Suco de Uva' })
  @IsString({ message: 'O nome deve ser um texto' })
  @IsNotEmpty({ message: 'O nome é obrigatório' })
  @MinLength(2, { message: 'O nome precisa ter ao menos 2 caracteres' })
  nome!: string;

  @ApiProperty({ example: 6.0 })
  @Type(() => Number)
  @IsNotEmpty({ message: 'O preço é obrigatório' })
  @IsNumber({}, { message: 'O preço deve ser numérico' })
  @IsPositive({ message: 'O preço deve ser maior que zero' })
  preco!: number;

  @ApiProperty({ example: 10 })
  @Type(() => Number)
  @IsNotEmpty({ message: 'A quantidade é obrigatória' })
  @IsInt({ message: 'A quantidade deve ser um número inteiro' })
  @Min(0, { message: 'A quantidade deve ser maior ou igual a zero' })
  quantidade!: number;

  @ApiProperty({ example: 1 })
  @Type(() => Number)
  @IsNotEmpty({ message: 'A categoria é obrigatória' })
  @IsInt({ message: 'A categoria deve ser um número inteiro' })
  categoriaId!: number;
}
