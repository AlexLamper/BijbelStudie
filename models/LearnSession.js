import mongoose from "mongoose";

/**
 * A running practice, test or review round. The exercises and their answers
 * live here so grading happens on the server only.
 */
const LearnSessionSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    studyId: { type: String, default: null },
    kind: { type: String, enum: ["lesson", "practice", "test", "review"], required: true },
    /** lesson and practice: the lesson day. test: the part. review: null. */
    ref: { type: Number, default: null },
    exercises: { type: [mongoose.Schema.Types.Mixed], default: [] },
    /** First answer per exercise: { <exerciseId>: true|false }. */
    results: { type: mongoose.Schema.Types.Mixed, default: {} },
    finishedAt: { type: Date, default: null },
    expireAt: { type: Date, required: true },
  },
  { timestamps: true, collection: "learnsessions", minimize: false },
);

LearnSessionSchema.index({ userId: 1, kind: 1, studyId: 1, ref: 1, createdAt: -1 });
LearnSessionSchema.index({ expireAt: 1 }, { expireAfterSeconds: 0 });

export default mongoose.models.LearnSession || mongoose.model("LearnSession", LearnSessionSchema);
