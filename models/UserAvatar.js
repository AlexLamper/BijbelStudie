import mongoose from "mongoose";

/**
 * The ONE current profile photo of a reader, stored in MongoDB.
 *
 * Deliberately not in a blob store: the owner's hosting bill is fixed and a
 * metered store can exceed it. The app resizes to roughly 60 KB before
 * uploading and the route caps the body at 2 MB, so a row stays small. The
 * bytes are served by GET /api/v1/avatars/:userId with an immutable cache
 * header (the URL carries `?v=<updatedAt>`), so reads rarely reach Mongo.
 *
 * Kept out of the User document on purpose: User is read on every request and
 * must never drag a binary along. `userId` is unique, so an upload replaces
 * rather than accumulates.
 */
const UserAvatarSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
    unique: true,
    index: true,
  },
  /** image/jpeg | image/png | image/webp - decided by magic bytes, not the client. */
  contentType: { type: String, required: true },
  data: { type: Buffer, required: true },
  width: { type: Number },
  height: { type: Number },
  bytes: { type: Number, required: true },
  updatedAt: { type: Date, default: Date.now },
});

export default mongoose.models.UserAvatar ||
  mongoose.model("UserAvatar", UserAvatarSchema);
