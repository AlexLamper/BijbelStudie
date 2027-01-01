import { tr } from "../../../../lib/i18n";
import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import connectMongoDB from "../../../../lib/mongodb";
import User from "../../../../models/User";
import { findUserByEmail, normaliseEmail } from "../../../../lib/userLookup";
import { checkSignup, signupInputError } from "../../../../lib/signupGuard";

export async function POST(request: NextRequest) {
  try {
    const { name, email, password } = await request.json();

    // Validate required fields
    if (!name || !email || !password) {
      return NextResponse.json(
        { error: "All fields are required" },
        { status: 400 }
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: tr("app.api.auth.register.route.please-enter-a-valid-email-address") },
        { status: 400 }
      );
    }

    // Validate password length
    if (password.length < 8) {
      return NextResponse.json(
        { error: tr("app.api.auth.register.route.password-must-be-at-least-8") },
        { status: 400 }
      );
    }

    const inputError = signupInputError(name, email, password);
    if (inputError) {
      return NextResponse.json({ error: inputError }, { status: 400 });
    }

    const blocked = await checkSignup(request);
    if (blocked) {
      return NextResponse.json({ error: blocked }, { status: 429 });
    }

    await connectMongoDB();

    // Check if user already exists (case-insensitive, so this can't be
    // bypassed by re-registering the same address with different casing)
    const existingUser = await findUserByEmail(email);
    if (existingUser) {
      return NextResponse.json(
        { error: "User with this email already exists" },
        { status: 400 }
      );
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12);

    // Create new user
    const newUser = new User({
      name,
      email: normaliseEmail(email),
      password: hashedPassword,
      provider: "credentials",
      emailVerified: false,
      signupPlatform: "web",
      createdAt: new Date(),
    });

    await newUser.save();

    return NextResponse.json(
      { message: "User created successfully" },
      { status: 201 }
    );
  } catch (error) {
    console.error("Registration error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
