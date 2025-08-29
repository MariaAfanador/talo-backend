import { IsString, IsNotEmpty, MaxLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateCountryDto {
  @ApiProperty({
    example: 'Colombia',
    description: 'El nombre del país',
    maxLength: 100,
    uniqueItems: true,
  })
  @IsNotEmpty()
  @IsString()
  @MaxLength(100)
  name: string;

  @ApiProperty({
    example: 'CO',
    description: 'Código del país',
    maxLength: 2,
  })
  @IsNotEmpty()
  @IsString()
  @MaxLength(2)
  code: string;
}
