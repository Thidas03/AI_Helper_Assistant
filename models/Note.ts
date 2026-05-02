import mongoose, { Schema, Document } from "mongoose";

export interface INote extends Document {
  userId: mongoose.Types.ObjectId;
  title: string;
  content: string;
  uploadDate: Date;
}

const NoteSchema: Schema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  content: { type: String, required: true },
  uploadDate: { type: Date, default: Date.now },
}, { timestamps: true });

export default mongoose.models.Note || mongoose.model<INote>("Note", NoteSchema);
