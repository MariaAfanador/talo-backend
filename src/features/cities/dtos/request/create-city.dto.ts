import { IsString, IsNotEmpty, MaxLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateCityDto {
  @ApiProperty({
    example: 'Medellín',
    description: 'El nombre de la ciudad',
    maxLength: 100,
    uniqueItems: true,
  })
  @IsNotEmpty()
  @IsString()
  @MaxLength(100)
  name: string;

  @ApiProperty({
    example: '123e4567-e89b-12d3-a456-426614174000',
    description: 'ID del estado al que pertenece la ciudad',
  })
  @IsNotEmpty()
  @IsString()
  statesId: string;
}
