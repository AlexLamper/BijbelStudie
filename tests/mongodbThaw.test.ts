import { afterAll, beforeEach, describe, expect, it, vi } from "vitest";
import mongoose from "mongoose";
import { openBufferingCollections } from "../lib/mongodb";

const fake = (readyState: number, db: unknown, buffers: boolean[]) => {
  const collections = Object.fromEntries(
    buffers.map((buffer, i) => [`c${i}`, { buffer, onOpen: vi.fn() }]),
  );
  return { connection: { readyState, db, collections } as unknown as mongoose.Connection, collections };
};

describe("openBufferingCollections", () => {
  it("opens only the collections that are still buffering", () => {
    const { connection, collections } = fake(1, {}, [true, false]);
    openBufferingCollections(connection);
    expect(collections.c0.onOpen).toHaveBeenCalledTimes(1);
    expect(collections.c1.onOpen).not.toHaveBeenCalled();
  });

  it("leaves everything alone while the connection is down", () => {
    const { connection, collections } = fake(0, {}, [true]);
    openBufferingCollections(connection);
    expect(collections.c0.onOpen).not.toHaveBeenCalled();
  });
});

// Against a real server: TEST_MONGODB_URI=mongodb://127.0.0.1:27099/test
const uri = process.env.TEST_MONGODB_URI;
describe.runIf(uri)("a model registered while the container thaws", () => {
  beforeEach(() => { process.env.MONGODB_URI = uri; });
  afterAll(() => mongoose.disconnect());
  it("answers after the heartbeat returns", async () => {
    const { default: connect } = await import("../lib/mongodb");
    await connect();
    const conn = mongoose.connection as unknown as { _lastHeartbeatAt: number };
    conn._lastHeartbeatAt = Date.now() - 120_000;
    expect(mongoose.connection.readyState).toBe(0);
    const Late = mongoose.model("LateThaw", new mongoose.Schema({ x: Number }));
    conn._lastHeartbeatAt = Date.now();
    await connect();
    await expect(Late.countDocuments()).resolves.toBe(0);
  });
});
