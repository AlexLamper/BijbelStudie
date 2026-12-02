import mongoose from "mongoose";

/**
 * Everything per-account that Vriendenkring needs, in its own collection
 * rather than as fields on `User`.
 *
 * That is deliberate: `User` is the document the 2026-09-08 incident was
 * about, its progress fields may only be touched with targeted operators, and
 * a hydrated `User` must never be `save()`d. Keeping the kring's settings here
 * means nothing in this feature can reach a progress field by accident.
 *
 * `phoneHashes` / `emailHashes` hold the owner's OWN identifiers, hashed, and
 * only when they chose to be findable. Hashes uploaded by someone else while
 * matching their address book never land here: when the uploader allows it
 * they are kept in their own collection, linked to the uploader only
 * (models/FriendContactBook.js), so the uploader can be told when a contact
 * joins.
 */
const FriendProfileSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },

    /**
     * May others find me - by name (GET /api/v1/friends/people) and by a
     * contact hash? ON by default since 2026-12; a reader switches it off in
     * their settings. Only an explicit `false` hides anyone: a user with no
     * profile row, or a legacy row without the field, is findable by name.
     * scripts/backfill-friend-discoverable.mjs flips the old `false` defaults.
     * A contact-hash match still needs hashes on file, which only exist once
     * the reader gave their own number or e-mail.
     */
    discoverable: { type: Boolean, default: true },

    /**
     * May what I share also be shown on Ontdek, to people outside my kring?
     * Off until explicitly set, and separate from `discoverable` on purpose:
     * that one is about being FOUND by a contact hash, this one is about what
     * is PUBLISHED. One flag for both would have turned a findability switch
     * into a publishing permission nobody granted.
     */
    publicPosts: { type: Boolean, default: false },

    /**
     * May the app keep this reader's hashed address book, to tell them when a
     * contact joins (models/FriendContactBook.js)? On unless switched off;
     * switching it off deletes the stored book. Absent on older documents,
     * which reads as on - the book itself is only written when a current app
     * build asks for it, after showing the disclosure that says so.
     */
    contactJoinAlerts: { type: Boolean, default: true },

    /** HMAC-SHA256(pepper, normalised value), hex, truncated to 32 chars. */
    phoneHashes: { type: [String], default: [] },
    emailHashes: { type: [String], default: [] },

    /** Last time the owner opened Vriendenkring; drives newActivityCount. */
    feedSeenAt: { type: Date },

    /**
     * How far `GET /api/v1/notifications/social` has handed events to a
     * client. Deliberately not `feedSeenAt`: that one means "the reader
     * looked", this one means "a client was told". Sharing one field would
     * make opening the kring silence notifications nobody saw, and a
     * background poll clear the feed badge. Only a fallback for a client with
     * no cursor of its own, and only ever advanced with `$max`.
     */
    socialSeenAt: { type: Date },

    /**
     * Which categories post to the kring on their own. Milestones are the only
     * one on by default; a note or a verse is shared by hand (plan §8).
     */
    autoShare: {
      milestones: { type: Boolean, default: true },
      verses: { type: Boolean, default: false },
      notes: { type: Boolean, default: false },
    },

    blocked: {
      type: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
      default: [],
    },
  },
  { timestamps: true }
);

// Who publishes to Ontdek. Sparse-in-effect (nearly every document is
// `false`), and the one query the discover feed starts from.
FriendProfileSchema.index({ publicPosts: 1 });
// Multikey, for the contact match: one query per hash batch.
FriendProfileSchema.index({ phoneHashes: 1 });
FriendProfileSchema.index({ emailHashes: 1 });

export default mongoose.models.FriendProfile ||
  mongoose.model("FriendProfile", FriendProfileSchema);
