import { Module } from '@nestjs/common';
import { QuizzesService } from './quizzes.service';
import { Question } from './question.model';
import { Quiz } from './quizzes.model';
import { SequelizeModule } from '@nestjs/sequelize/dist/sequelize.module';
import { QuizzesController } from './quizzes.controller';

@Module({
  imports: [SequelizeModule.forFeature([Quiz, Question])],
  providers: [QuizzesService],
  controllers: [QuizzesController],
})
export class QuizzesModule {}
