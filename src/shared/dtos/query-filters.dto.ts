import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsNotEmpty, IsString } from 'class-validator';

export class QueryFiltersDto {
  @ApiPropertyOptional({
    example: '',
    description: 'Texto a buscar en campos configurados',
  })
  @IsOptional()
  @IsNotEmpty()
  @IsString()
  search?: string;

  @ApiPropertyOptional({
    example: 'a1b2c3d4-e5f6-7g8h-9i0j-k1l2m3n4o5p6',
    description: 'ID de la ciudad',
  })
  @IsOptional()
  @IsNotEmpty()
  @IsString()
  cityId?: string;

  @ApiPropertyOptional({
    example: 'a1b2c3d4-e5f6-7g8h-9i0j-k1l2m3n4o5p6',
    description: 'ID de la categoría',
  })
  @IsOptional()
  @IsNotEmpty()
  @IsString()
  categoryId?: string;

  @ApiPropertyOptional({
    example: 'Calle 123',
    description: 'Municipio al que pertenece la ciudad',
  })
  @IsOptional()
  @IsNotEmpty()
  @IsString()
  municipality?: string;
}
