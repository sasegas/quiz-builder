import {
  IsString,
  IsNotEmpty,
  IsArray,
  ValidateNested,
  IsEnum,
} from 'class-validator';
import { Type } from 'class-transformer';

export class CreateQuestionDto {
  @IsString()
  @IsNotEmpty()
  text!: string;

  @IsEnum(['boolean', 'input', 'checkbox'])
  type!: 'boolean' | 'input' | 'checkbox';

  @IsArray()
  options!: string[];

  @IsNotEmpty()
  correctAnswer!: string | boolean | string[];
}

export class CreateQuizDto {
  @IsString()
  @IsNotEmpty()
  title!: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateQuestionDto)
  questions!: CreateQuestionDto[];

  @IsString()
  @IsNotEmpty()
  description!: string;
}
