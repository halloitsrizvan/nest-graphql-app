import { Args, Mutation, Query, Resolver, Int } from '@nestjs/graphql';
import { CartService } from './cart.service';
import { CartItem } from './models/cart-item.model';

@Resolver(() => CartItem)
export class CartResolver {
    constructor(private cartService: CartService) { }

    @Query(() => [CartItem], { name: 'cart' })
    async getCart() {
        return this.cartService.findAll();
    }

    @Mutation(() => CartItem)
    async addToCart(
        @Args('productId', { type: () => Int }) productId: number,
        @Args('quantity', { type: () => Int, defaultValue: 1 }) quantity: number,
    ) {
        return this.cartService.addToCart(productId, quantity);
    }

    @Mutation(() => CartItem)
    async removeFromCart(@Args('id', { type: () => Int }) id: number) {
        return this.cartService.removeFromCart(id);
    }

    @Mutation(() => Boolean)
    async clearCart() {
        await this.cartService.clearCart();
        return true;
    }
}
