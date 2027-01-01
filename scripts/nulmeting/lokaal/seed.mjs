// A test account in the local throwaway database. The address is fixed on purpose: it can never reach a real one.
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import { randomBytes } from "node:crypto"; import fs from "node:fs";
const F = `${process.env.WERK}/test-login.json`;
const pw = fs.existsSync(F) ? JSON.parse(fs.readFileSync(F)).pw : randomBytes(12).toString("base64url");
fs.writeFileSync(F, JSON.stringify({ email: "test@example.test", pw }), { mode: 0o600 });
const c = await mongoose.connect("mongodb://127.0.0.1:27099/bstest");
const now = new Date("2026-12-01T10:00:00Z");
await c.connection.db.collection("users").deleteMany({ email: "test@example.test" });
await c.connection.db.collection("users").insertOne({ name: "Test Lezer", email: "test@example.test", password: await bcrypt.hash(pw, 10), createdAt: now, updatedAt: now, xp: 120, level: 2, streak: 0, preferences: { onboardingCompleted: true }, learn: { onboardingCompleted: true } });
console.log("klaar"); await mongoose.disconnect();
