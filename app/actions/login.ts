"use server";

import { compare } from "bcryptjs";
import { redirect } from "next/navigation";

import { createSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export type LoginState = {
  error?: string;
};

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function login(
  _prevState: LoginState,
  formData: FormData,
): Promise<LoginState> {
  const contact = formData.get("contact")?.toString().trim() ?? "";
  const password = formData.get("password")?.toString() ?? "";

  if (!contact || !password) {
    return {
      error:
        "Please enter your mobile number, username or email and password.",
    };
  }

  let user = null;

  if (emailRegex.test(contact)) {
    user = await prisma.user.findUnique({
      where: { email: contact.toLowerCase() },
    });
  } else if (/^\+?[\d\s-()]+$/.test(contact)) {
    user = await prisma.user.findUnique({
      where: { mobile: contact.replace(/\s/g, "") },
    });
  } else {
    user = await prisma.user.findUnique({
      where: { username: contact.toLowerCase() },
    });
  }

  if (!user) {
    return {
      error:
        "Sorry, your password was incorrect. Please double-check your password.",
    };
  }

  const isValidPassword = await compare(password, user.password);

  if (!isValidPassword) {
    return {
      error:
        "Sorry, your password was incorrect. Please double-check your password.",
    };
  }

  await createSession(user.id);
  redirect("/dashboard");
}
