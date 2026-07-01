import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
} from '@nestjs/common';
import { CreateQuizDto } from './dto/create-quiz.dto';
import { QuizzesService } from './quizzes.service';

@Controller('quizzes')
export class QuizzesController {
  constructor(private readonly quizzesService: QuizzesService) {}

  @Post()
  async createQuiz(@Body() createQuizDto: CreateQuizDto) {
    return this.quizzesService.createQuiz(createQuizDto);
  }
  @Get()
  async getQuizzes() {
    return this.quizzesService.getQuizzes();
  }
  @Get(':id')
  async getQuizById(@Param('id', ParseIntPipe) id: number) {
    return this.quizzesService.getQuizById(id);
  }
  @Delete(':id')
  async deleteQuiz(@Param('id', ParseIntPipe) id: number) {
    return this.quizzesService.deleteQuiz(id);
  }
}
