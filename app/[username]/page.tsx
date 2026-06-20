import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";

import { ProfileShell } from "@/components/profile/profile-shell";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { getProfileData } from "@/lib/profile-data";

type ProfilePageProps = {
  params: Promise<{ username: string }>;
};

export async function generateMetadata({
  params,
}: ProfilePageProps): Promise<Metadata> {
  const { username } = await params;

  return {
    title: `${username} • Instagram`,
    description: `${username} on Instagram`,
  };
}

export default async function ProfilePage({ params }: ProfilePageProps) {
  const currentUser = await getCurrentUser();

  if (!currentUser) {
    redirect("/");
  }

  const { username } = await params;
  const profileUser = await prisma.user.findUnique({
    where: { username },
    select: {
      username: true,
      fullName: true,
    },
  });

  if (!profileUser) {
    notFound();
  }

  const profile = getProfileData(
    profileUser.username,
    profileUser.fullName,
    profileUser.username === currentUser.username,
  );

  return (
    <ProfileShell profile={profile} currentUsername={currentUser.username} />
  );
}
