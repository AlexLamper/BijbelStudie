import mongoose from "mongoose";

/** A question answered wrong, coming back after 1, 3, 7 and 21 days. */
const LearnReviewSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    studyId: { type: String, required: true },
    key: { type: String, required: true },
    exercise: { type: mongoose.Schema.Types.Mixed, required: true },
    stage: { type: Number, default: 0 },
    dueDay: { type: String, required: true },
  },
  { timestamps: true, collection: "learnreviews" },
);

LearnReviewSchema.index({ userId: 1, key: 1 }, { unique: true });
LearnReviewSchema.index({ userId: 1, dueDay: 1 });

export default mongoose.models.LearnReview || mongoose.model("LearnReview", LearnReviewSchema);
