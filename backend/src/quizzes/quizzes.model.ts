import { Table, Column, Model, DataType, HasMany } from 'sequelize-typescript';
import { Question } from './question.model';

@Table({
  tableName: 'quizzes',
  timestamps: true,
})
export class Quiz extends Model<Quiz> {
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
  declare title: string;

  @Column({
    type: DataType.TEXT,
    allowNull: true,
  })
  declare description: string;

  @HasMany(() => Question)
  declare questions: Question[];
}
