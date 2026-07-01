import {
  Table,
  Column,
  Model,
  DataType,
  ForeignKey,
  BelongsTo,
} from 'sequelize-typescript';
import { Quiz } from './quizzes.model';

export type CorrectAnswer = string | boolean | string[];

export interface IQuestionCreation {
  text: string;
  type: 'boolean' | 'input' | 'checkbox';
  options: string[];
  quizId: number;
  correctAnswer: CorrectAnswer;
}

@Table({ tableName: 'questions' })
export class Question extends Model<Question> {
  @Column({
    type: DataType.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  })
  declare id: number;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  declare text: string;

  @Column({
    type: DataType.ENUM('boolean', 'input', 'checkbox'),
    allowNull: false,
  })
  declare type: 'boolean' | 'input' | 'checkbox';

  @Column({
    type: DataType.JSONB,
    allowNull: false,
  })
  declare correctAnswer: CorrectAnswer;

  @Column({
    type: DataType.JSONB,
    allowNull: true,
    defaultValue: [],
  })
  declare options: string[];

  @ForeignKey(() => Quiz)
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  declare quizId: number;

  @BelongsTo(() => Quiz)
  quiz!: Quiz;
}
