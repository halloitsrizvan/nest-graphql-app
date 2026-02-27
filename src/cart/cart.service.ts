import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class CartService {
    constructor(private prisma: PrismaService) { }

    async findAll() {
        return this.prisma.cartItem.findMany({ include: { product: true } });
    }

    async addToCart(productId: number, quantity: number) {
        const existing = await this.prisma.cartItem.findFirst({ where: { productId } });
        if (existing) {
            return this.prisma.cartItem.update({
                where: { id: existing.id },
                data: { quantity: existing.quantity + quantity },
                include: { product: true },
            });
        }
        return this.prisma.cartItem.create({
            data: { productId, quantity },
            include: { product: true },
        });
    }

    async removeFromCart(id: number) {
        return this.prisma.cartItem.delete({ where: { id }, include: { product: true } });
    }

    async clearCart() {
        return this.prisma.cartItem.deleteMany();
    }
}
