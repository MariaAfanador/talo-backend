import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, MinLength } from 'class-validator';

export class PaginationQueryDto {
  @ApiProperty({ example: 1, description: 'Número de página' })
  @IsNotEmpty()
  @MinLength(1)
  page: number | string;

  @ApiProperty({
    example: 10,
    description: 'Cantidad de elementos por página',
  })
  @IsNotEmpty()
  @MinLength(1)
  limit: number | string;
}
