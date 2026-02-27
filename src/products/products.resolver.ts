import { Args, Mutation, Query, Resolver, Int } from '@nestjs/graphql';
import { ProductsService } from './products.service';
import { Product } from './models/product.model';

@Resolver(() => Product)
export class ProductsResolver {
    constructor(private productsService: ProductsService) { }

    @Query(() => [Product], { name: 'products' })
    async getProducts() {
        return this.productsService.findAll();
    }

    @Query(() => Product, { name: 'product', nullable: true })
    async getProduct(@Args('id', { type: () => Int }) id: number) {
        return this.productsService.findOne(id);
    }

    @Mutation(() => Product)
    async createProduct(
        @Args('name') name: string,
        @Args('price') price: number,
        @Args('description', { nullable: true }) description?: string,
    ) {
        return this.productsService.create(name, price, description);
    }
}
