import { feedImages, picsum, storyImages } from "@/lib/image-urls";

export const stories = [
  { username: "John Smith", image: storyImages.itsdougthepu },
  { username: "Emma Johnson", image: storyImages.openaiDalle },
  { username: "Michael Brown", image: storyImages.lewishamilton },
  { username: "Sophia Davis", image: storyImages.user1 },
  { username: "William Wilson", image: storyImages.user2 },
  { username: "Olivia Taylor", image: storyImages.user3 },
  { username: "James Anderson", image: storyImages.user4 },
];

export const feedPosts = [
  {
    id: "1",
    username: "lewishamilton",
    verified: true,
    timeAgo: "5h",
    image: feedImages.lewishamiltonPost,
    avatar: feedImages.lewishamiltonAvatar,
    likes: "128K",
    caption: "Race day energy. Always pushing limits.",
    carousel: true,
  },
  {
    id: "2",
    username: "natgeo",
    verified: true,
    timeAgo: "8h",
    image: feedImages.natgeoPost,
    avatar: feedImages.natgeoAvatar,
    likes: "45.2K",
    caption: "Nature at its finest.",
    carousel: false,
  },
];

export const suggestions = [
  { username: "imkir", subtitle: "Follows you", avatar: picsum("imkir", 80, 80) },
  {
    username: "organic___al",
    subtitle: "Followed by openai.dalle + 4 more",
    avatar: picsum("organic-al", 80, 80),
  },
  {
    username: "studio__m",
    subtitle: "Followed by lewishamilton + 2 more",
    avatar: picsum("studio-m", 80, 80),
  },
  {
    username: "travel.daily",
    subtitle: "Followed by lewishamilton + 1 more",
    avatar: picsum("travel-daily", 80, 80),
  },
  {
    username: "food.culture",
    subtitle: "Followed by lewishamilton + 2 more",
    avatar: picsum("food-culture", 80, 80),
  },
];

export const footerLinks = [
  "About",
  "Help",
  "Press",
  "API",
  "Jobs",
  "Privacy",
  "Terms",
  "Locations",
  "Language",
  "Meta Verified",
];
