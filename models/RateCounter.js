import mongoose from "mongoose";

/**
 * One counter per (scope, key, time window), shared by every serverless
 * instance. See lib/sharedLimit.ts. Mongo's TTL monitor removes a counter once
 * its window is over, so the collection stays small.
 */
const RateCounterSchema = new mongoose.Schema(
  {
    _id: { type: String },
    count: { type: Number, default: 0 },
    expiresAt: { type: Date, required: true },
  },
  { versionKey: false },
);

RateCounterSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

export default mongoose.models.RateCounter || mongoose.model("RateCounter", RateCounterSchema);
