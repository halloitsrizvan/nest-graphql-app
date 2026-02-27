import { Field, ID, Int, ObjectType } from '@nestjs/graphql';
import { Product } from '../../products/models/product.model';

@ObjectType()
export class CartItem {
    @Field(() => ID)
    id: number;

    @Field(() => Product)
    product: Product;

    @Field(() => Int)
    productId: number;

    @Field(() => Int)
    quantity: number;
}
