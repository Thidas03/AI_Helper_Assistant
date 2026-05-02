import mongoose, { Schema, Document } from "mongoose";

export interface IStudyPlan extends Document {
  userId: mongoose.Types.ObjectId;
  subjects: string[];
  schedule: Record<string, string>;
}

const StudyPlanSchema: Schema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  subjects: [{ type: String, required: true }],
  schedule: { type: Map, of: String },
}, { timestamps: true });

export default mongoose.models.StudyPlan || mongoose.model<IStudyPlan>("StudyPlan", StudyPlanSchema);
