import { picsum, currentUserAvatar } from "@/lib/image-urls";

export type ProfileHighlight = {
  id: string;
  label: string;
  image: string;
};

export type ProfilePost = {
  id: string;
  image: string;
  isCarousel?: boolean;
};

export type ProfileData = {
  username: string;
  fullName: string;
  bio: string;
  website?: string;
  verified: boolean;
  hasStory: boolean;
  postsCount: number;
  followersCount: string;
  followingCount: number;
  followedBy?: string;
  isOwnProfile: boolean;
  avatar: string;
  highlights: ProfileHighlight[];
  posts: ProfilePost[];
};

function hashString(value: string) {
  let hash = 0;

  for (let i = 0; i < value.length; i += 1) {
    hash = (hash << 5) - hash + value.charCodeAt(i);
    hash |= 0;
  }

  return Math.abs(hash);
}

const knownProfiles: Record<
  string,
  Omit<
    ProfileData,
    "username" | "fullName" | "isOwnProfile" | "avatar" | "posts" | "highlights"
  >
> = {
  lewishamilton: {
    bio: "Still I Rise.",
    website: "lewishamilton.com",
    verified: true,
    hasStory: true,
    postsCount: 1247,
    followersCount: "12.4M",
    followingCount: 892,
    followedBy: "natgeo",
  },
  natgeo: {
    bio: "Experience the world through the eyes of National Geographic photographers.",
    website: "natgeo.com",
    verified: true,
    hasStory: false,
    postsCount: 28456,
    followersCount: "283M",
    followingCount: 142,
  },
};

function buildHighlights(username: string): ProfileHighlight[] {
  return [
    {
      id: "1",
      label: "87K",
      image: picsum(`${username}-highlight-1`, 150, 150),
    },
    {
      id: "2",
      label: "Frisbee",
      image: picsum(`${username}-highlight-2`, 150, 150),
    },
  ];
}

function buildPosts(username: string): ProfilePost[] {
  return Array.from({ length: 9 }, (_, index) => ({
    id: String(index + 1),
    image: picsum(`${username}-post-${index + 1}`, 400, 400),
    isCarousel: index % 3 === 0,
  }));
}

export function getProfileData(
  username: string,
  fullName: string,
  isOwnProfile: boolean,
): ProfileData {
  const known = knownProfiles[username];
  const hash = hashString(username);

  return {
    username,
    fullName,
    bio: known?.bio ?? "Sharing moments, one post at a time.",
    website: known?.website ?? (isOwnProfile ? `${username}.com` : undefined),
    verified: known?.verified ?? false,
    hasStory: known?.hasStory ?? isOwnProfile,
    postsCount: known?.postsCount ?? 120 + (hash % 900),
    followersCount: known?.followersCount ?? `${(hash % 900) + 100}`,
    followingCount: known?.followingCount ?? 200 + (hash % 400),
    followedBy: known?.followedBy,
    isOwnProfile,
    avatar: isOwnProfile ? currentUserAvatar : picsum(`${username}-avatar`, 320, 320),
    highlights: buildHighlights(username),
    posts: buildPosts(username),
  };
}
