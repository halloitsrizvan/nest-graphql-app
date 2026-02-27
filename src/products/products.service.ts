import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ProductsService {
    constructor(private prisma: PrismaService) { }

    async findAll() {
        return this.prisma.product.findMany();
    }

    async findOne(id: number) {
        return this.prisma.product.findUnique({ where: { id } });
    }

    async create(name: string, price: number, description?: string) {
        return this.prisma.product.create({
            data: { name, price, description },
        });
    }
}
