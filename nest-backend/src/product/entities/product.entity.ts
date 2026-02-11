import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class ProductEntity {
    @PrimaryGeneratedColumn()
    id:number;

    @Column()
    title:string;

    @Column()
    description:string;

    @Column()
    price:number


    @Column()
    category:string

    @Column()
    inStock: boolean
}



// id: number;
//   title: string;
//   description: string;
//   price: number;
//   category: string;
//   inStock: boolean;