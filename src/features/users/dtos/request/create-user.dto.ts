import { REGEX } from '@/shared/constants/regex.constant';
import { SignupSource } from '@/shared/enums/users.enum';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import {
  IsNotEmpty,
  IsString,
  MinLength,
  MaxLength,
  IsEmail,
  IsOptional,
  IsEnum,
  Matches,
} from 'class-validator';

export class CreateUserDto {
  @ApiProperty()
  @IsNotEmpty()
  @IsString()
  @MinLength(2)
  @MaxLength(50)
  @Transform(({ value }): string | undefined =>
    typeof value === 'string' ? value.trim() : value,
  )
  @Matches(REGEX.LETTER_AND_SPACE)
  name: string;

  @ApiProperty()
  @IsNotEmpty()
  @IsString()
  @MinLength(2)
  @MaxLength(50)
  @Transform(({ value }): string | undefined =>
    typeof value === 'string' ? value.trim() : value,
  )
  @Matches(REGEX.LETTER_AND_SPACE)
  lastName: string;

  @ApiProperty()
  @IsNotEmpty()
  @MaxLength(320)
  @IsEmail()
  email: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsNotEmpty()
  @Matches(REGEX.PASSWORD)
  password?: string;

  @ApiProperty({ enum: SignupSource, default: SignupSource.LOCAL })
  @IsEnum(SignupSource)
  signupSource: SignupSource = SignupSource.LOCAL;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  @MinLength(2)
  image?: string;
}
