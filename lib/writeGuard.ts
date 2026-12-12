import { NextResponse } from "next/server";
import { hitLimits, type Limit } from "./sharedLimit";

const MESSAGE = "Dat was te veel achter elkaar. Probeer het later opnieuw.";

/** A 429 response when a limit is full, otherwise null. For the website routes. */
export async function tooMany(checks: Array<[Limit, string] | [Limit, string, number]>) {
  const result = await hitLimits(checks);
  if (result.allowed) return null;
  return NextResponse.json(
    { error: MESSAGE, code: "RATE_LIMITED" },
    { status: 429, headers: { "Retry-After": String(result.retryAfterSeconds) } },
  );
}

/** The same for /api/v1, in the shape the app reads, with CORS headers. */
export async function tooManyV1(checks: Array<[Limit, string] | [Limit, string, number]>) {
  const response = await tooMany(checks);
  if (!response) return null;
  return NextResponse.json(
    { error: "RATE_LIMITED", message: MESSAGE },
    {
      status: 429,
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Retry-After": response.headers.get("Retry-After") ?? "60",
      },
    },
  );
}
