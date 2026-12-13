import mongoose from "mongoose";

/**
 * One account's learning on one Amsterdam calendar day: the energy it spent
 * and the XP it earned from the path. `keys` names every question paid for, so
 * answering the same one twice (a retry, a late request) costs once.
 */
const LearnDaySchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    day: { type: String, required: true },
    keys: { type: [String], default: [] },
    energyUsed: { type: Number, default: 0 },
    xp: { type: Number, default: 0 },
    expireAt: { type: Date, required: true },
  },
  { timestamps: true, collection: "learndays" },
);

LearnDaySchema.index({ userId: 1, day: 1 }, { unique: true });
LearnDaySchema.index({ expireAt: 1 }, { expireAfterSeconds: 0 });

export default mongoose.models.LearnDay || mongoose.model("LearnDay", LearnDaySchema);
