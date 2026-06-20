"use server";

import { hash } from "bcryptjs";
import { redirect } from "next/navigation";

import { createSession } from "@/lib/auth";
import { Prisma } from "@/lib/generated/prisma/client";
import { prisma } from "@/lib/prisma";

export type SignupState = {
  error?: string;
};

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const usernameRegex = /^[a-zA-Z0-9._]+$/;

function getFieldError(
  contact: string,
  password: string,
  month: string,
  day: string,
  year: string,
  fullName: string,
  username: string,
): string | null {
  if (!contact) return "Mobile number or email is required.";
  if (password.length < 6) return "Password must be at least 6 characters.";
  if (!month || !day || !year) return "Birthday is required.";
  if (!fullName) return "Full name is required.";
  if (!username) return "Username is required.";
  if (!usernameRegex.test(username)) {
    return "Username can only contain letters, numbers, periods, and underscores.";
  }

  const birthday = new Date(Number(year), Number(month) - 1, Number(day));
  if (Number.isNaN(birthday.getTime())) return "Please enter a valid birthday.";

  const today = new Date();
  if (birthday > today) return "Birthday cannot be in the future.";

  const minAgeDate = new Date(
    today.getFullYear() - 13,
    today.getMonth(),
    today.getDate(),
  );
  if (birthday > minAgeDate) {
    return "You must be at least 13 years old to sign up.";
  }

  return null;
}

export async function signup(
  _prevState: SignupState,
  formData: FormData,
): Promise<SignupState> {
  const contact = formData.get("contact")?.toString().trim() ?? "";
  const password = formData.get("password")?.toString() ?? "";
  const month = formData.get("month")?.toString() ?? "";
  const day = formData.get("day")?.toString() ?? "";
  const year = formData.get("year")?.toString() ?? "";
  const fullName = formData.get("fullName")?.toString().trim() ?? "";
  const username = formData.get("username")?.toString().trim() ?? "";

  const validationError = getFieldError(
    contact,
    password,
    month,
    day,
    year,
    fullName,
    username,
  );
  if (validationError) {
    return { error: validationError };
  }

  const birthday = new Date(Number(year), Number(month) - 1, Number(day));
  const email = emailRegex.test(contact) ? contact.toLowerCase() : null;
  const mobile = email ? null : contact.replace(/\s/g, "");
  const hashedPassword = await hash(password, 12);

  try {
    const user = await prisma.user.create({
      data: {
        email,
        mobile,
        password: hashedPassword,
        fullName,
        username: username.toLowerCase(),
        birthday,
      },
    });

    await createSession(user.id);
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      return { error: "Email, mobile number, or username is already taken." };
    }

    console.error("Signup failed:", error);
    return { error: "Something went wrong. Please try again." };
  }

  redirect("/dashboard");
}
