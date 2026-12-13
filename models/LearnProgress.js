import mongoose from "mongoose";

/**
 * What a reader finished on a study's path besides the lessons themselves
 * (those stay in StudyProgress): practice rounds, chests and part tests.
 */
const LearnProgressSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    studyId: { type: String, required: true },
    practice: { type: [Number], default: [] },
    chests: { type: [Number], default: [] },
    tests: { type: [Number], default: [] },
    answered: { type: Number, default: 0 },
    correct: { type: Number, default: 0 },
  },
  { timestamps: true, collection: "learnprogress" },
);

LearnProgressSchema.index({ userId: 1, studyId: 1 }, { unique: true });

export default mongoose.models.LearnProgress || mongoose.model("LearnProgress", LearnProgressSchema);
