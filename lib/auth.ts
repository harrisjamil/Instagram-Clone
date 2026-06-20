import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/session";

export {
  createSession,
  deleteSession,
  getSession,
  SESSION_COOKIE,
} from "@/lib/session";
export type { SessionPayload } from "@/lib/session";

export async function getCurrentUser() {
  const session = await getSession();

  if (!session) {
    return null;
  }

  return prisma.user.findUnique({
    where: { id: session.userId },
    select: {
      id: true,
      username: true,
      fullName: true,
      email: true,
      mobile: true,
    },
  });
}
