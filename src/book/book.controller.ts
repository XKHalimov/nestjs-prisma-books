import {
  Controller,
  Post,
  Body,
  UseGuards,
  Req,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Delete,
} from '@nestjs/common';
import { BookService } from './book.service';
import { CreateBookDto } from './dto/create-book.dto.ts';
import { JwtAuthGuard } from 'src/auth/guard/jwt.guard';
import { UpdateBookDto } from './dto/update-book.dto';

@Controller('book')
export class BookController {
  constructor(private readonly bookService: BookService) {}

  @UseGuards(JwtAuthGuard)
  @Post()
  async create(@Body() dto: CreateBookDto, @Req() req: any) {
    const userId = Number(req.user.id);
    if (isNaN(userId)) {
      throw new Error('Invalid user ID in token');
    }
    return this.bookService.create(userId, dto);
  }
  @Get('findall')
  findAll() {
    return this.bookService.findAll();
  }
  @Get('findone/:id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.bookService.findOne(id);
  }
  @Patch('patch/:id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateBookDto) {
    return this.bookService.update(id, dto);
  }
  @Delete('delete/:id')
  revove(@Param('id',ParseIntPipe) id:number){
 return this.bookService.remove(id)
  }
}
