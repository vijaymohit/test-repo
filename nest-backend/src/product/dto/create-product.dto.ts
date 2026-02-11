import {
  IsBoolean,
  IsNotEmpty,
  IsNumber,
  isNumber,
  IsString,
  Max,
  Min,
  MinLength,
} from 'class-validator';

export class CreateProductDto {
  @IsString({ message: 'Product title must be a string' })
  @IsNotEmpty({ message: 'Product title must be a required' })
  title: string;

  @IsString()
  @IsNotEmpty()
  description: string;

  @IsNumber()
  @IsNotEmpty()
  @Min(3)
  @Max(5)
  price: number;

  @IsString()
  category: string;

  @IsBoolean()
  inStock: boolean;
}
