import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Quiz } from './quizzes.model';
import { IQuestionCreation, Question } from './question.model';
import { CreateQuizDto } from './dto/create-quiz.dto';
import { Sequelize } from 'sequelize-typescript';
import { CreationAttributes } from 'sequelize/lib/model';
import { col, fn } from 'sequelize/lib/sequelize';

@Injectable()
export class QuizzesService {
	constructor(
		@InjectModel(Quiz) private readonly quizModel: typeof Quiz,
		@InjectModel(Question) private readonly questionModel: typeof Question,
		private readonly sequelize: Sequelize,
	) { }

	async createQuiz(dto: CreateQuizDto): Promise<Quiz> {
		return await this.sequelize.transaction(async (transaction) => {
			const quiz = await this.quizModel.create(
				{
					title: dto.title,
					description: dto.description || '',
				} as CreationAttributes<Quiz>,
				{ transaction },
			);

			if (dto.questions && dto.questions.length > 0) {
				const questionsToCreate: IQuestionCreation[] = dto.questions.map(
					(q) => ({
						text: q.text,
						type: q.type,
						options: q.options,
						quizId: quiz.id,
						correctAnswer: q.correctAnswer,
					}),
				);

				await this.questionModel.bulkCreate(
					questionsToCreate as unknown as Question[],
					{ transaction },
				);
			}

			return quiz;
		});
	}

	async getQuizzes(): Promise<any[]> {
		return await this.quizModel.findAll({
			include: [
				{
					model: Question,
					attributes: [],
				},
			],
			attributes: {
				include: [[fn('COUNT', col('questions.id')), 'questionsCount']],
			},
			group: ['Quiz.id'],
		});
	}

	async getQuizById(id: number): Promise<Quiz> {
		const quiz = await this.quizModel.findByPk(id, { include: [Question] });
		if (!quiz) throw new NotFoundException(`Quiz with ID ${id} not found`);
		return quiz;
	}

	async deleteQuiz(id: number): Promise<void> {
		const quiz = await this.quizModel.findByPk(id);
		if (!quiz) throw new NotFoundException(`Quiz with ID ${id} not found`);
		await this.questionModel.destroy({ where: { quizId: id } });
		await quiz.destroy();
	}
}
