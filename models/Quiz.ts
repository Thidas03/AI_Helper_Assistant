import mongoose, { Schema, Document } from "mongoose";

export interface IQuizQuestion {
  question: string;
  options: string[];
  correctAnswer: number;
}

export interface IQuiz extends Document {
  userId: mongoose.Types.ObjectId;
  noteId: mongoose.Types.ObjectId;
  questions: IQuizQuestion[];
}

const QuizQuestionSchema = new Schema({
  question: { type: String, required: true },
  options: [{ type: String, required: true }],
  correctAnswer: { type: Number, required: true },
});

const QuizSchema: Schema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  noteId: { type: Schema.Types.ObjectId, ref: 'Note', required: true },
  questions: [QuizQuestionSchema],
}, { timestamps: true });

export default mongoose.models.Quiz || mongoose.model<IQuiz>("Quiz", QuizSchema);
