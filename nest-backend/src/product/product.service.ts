import { Injectable } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { Product } from './interface/Product.interface';
import { InjectRepository } from '@nestjs/typeorm';
import { ProductEntity } from './entities/product.entity';
import { Repository } from 'typeorm';

const product:Product[] = [
  {
    id: 1,
    title: "Wireless Mouse",
    description: "Ergonomic wireless mouse with adjustable DPI",
    price: 799,
    category: "Electronics",
    inStock: true,
  },
  {
    id: 2,
    title: "Mechanical Keyboard",
    description: "RGB mechanical keyboard with blue switches",
    price: 2499,
    category: "Electronics",
    inStock: true,
  },
  {
    id: 3,
    title: "Running Shoes",
    description: "Lightweight running shoes for daily workout",
    price: 1999,
    category: "Footwear",
    inStock: false,
  },
  {
    id: 4,
    title: "Water Bottle",
    description: "Stainless steel water bottle 1L",
    price: 499,
    category: "Accessories",
    inStock: true,
  },
]

@Injectable()
export class ProductService {
  constructor(@InjectRepository(ProductEntity) private productRepo: Repository<ProductEntity>){}
  create(createProductDto: CreateProductDto) {
    const newData:Product = {
      id:Date.now(),
      ...createProductDto
    }
    product.push(newData)
    return {
      status:200,
      message:'This action adds a new product',
      data:product
    };
  }

  findAll() {
    const responce = this.productRepo.find()
   return {
      status:200,
      message:'get all product',
      data:responce
    };
  }

  findOne(id: number) {
    return `This action returns a #${id} product`;
  }

  update(id: number, updateProductDto: UpdateProductDto) {
    return `This action updates a #${id} product`;
  }

  remove(id: number) {
    return `This action removes a #${id} product`;
  }
}
