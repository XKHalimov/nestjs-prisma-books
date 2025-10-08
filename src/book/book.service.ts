import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateBookDto } from './dto/create-book.dto.ts';
import { NotFoundError } from 'rxjs';
import { UpdateAuthDto } from 'src/auth/dto/update-auth.dto.js';
import { runInThisContext } from 'vm';

@Injectable()
export class BookService {
  constructor(private prisma: PrismaService) {}

  async create(userId: number, dto: CreateBookDto) {
    return this.prisma.book.create({
      data: {
        title: dto.title,
        author: dto.author,
        description: dto.description,
        published: new Date().getFullYear(),
        userId: userId,
      },
    });
  }
  async findAll() {
    return this.prisma.book.findMany({
      include: {
        user: { select: { id: true, email: true } },
      },
    });
  }
  async findOne(id: number) {
    const book = await this.prisma.book.findUnique({
      where: { id },
      include: {
        user: { select: { id: true, email: true } },
      },
    });
    if (!book) throw new NotFoundException('Book not found');
    return book;
  }
  async update(id: number, dto: UpdateAuthDto) {
    return this.prisma.book.update({
      where: { id },
      data: dto,
    });
  }
  async remove(id: number) {
    const book = await this.prisma.book.findUnique({
      where: { id },
    });
    if (!book) {
      throw new NotFoundException(`Book with id ${id} not found`);
    }
    await this.prisma.book.delete({ where: { id } });

    return {message: `Book with id ${id} deleted successfully`}
  }
}
