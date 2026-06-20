export const picsum = (seed: string, width: number, height: number) =>
  `https://picsum.photos/seed/${seed}/${width}/${height}`;

export const storyImages = {
  itsdougthepu: picsum("itsdougthepu", 150, 150),
  openaiDalle: picsum("openai-dalle", 150, 150),
  lewishamilton: picsum("lewishamilton", 150, 150),
  user1: picsum("story-user1", 150, 150),
  user2: picsum("story-user2", 150, 150),
  user3: picsum("story-user3", 150, 150),
  user4: picsum("story-user4", 150, 150),
} as const;

export const feedImages = {
  lewishamiltonPost: picsum("lewis-post", 800, 800),
  lewishamiltonAvatar: picsum("lewis-avatar", 80, 80),
  natgeoPost: picsum("natgeo-post", 800, 800),
  natgeoAvatar: picsum("natgeo-avatar", 80, 80),
} as const;

export const heroImages = {
  main: picsum("hero-main", 320, 480),
  sideLeft: picsum("hero-side-left", 200, 300),
  sideRight: picsum("hero-side-right", 200, 300),
  floatLeft: picsum("hero-float-left", 120, 120),
  floatRight: picsum("hero-float-right", 120, 120),
} as const;

export const currentUserAvatar = "/images/haris.png";
