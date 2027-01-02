// ✏️ Everything on the page comes from this file. Replace the placeholder text, links and images with your own.
import { AboutMeData, Featured, Game, GameEngine, Link, MediaItem, MediaType, Platform } from "./types";

// Helpers: shots("folder", ["file1.jpg", ...]) for images in public/images/games/folder, video("YouTube id")
const shots = (folder: string, files: string[]): MediaItem[] =>
  files.map((f) => ({ source: `/images/games/${folder}/${f}`, type: MediaType.Image }));
const video = (id: string): MediaItem => ({ source: `https://www.youtube-nocookie.com/embed/${id}`, type: MediaType.YouTube });

export const PersonalInfo: AboutMeData = {
  name: "Nguyễn Sỹ Huân",
  role: "Game Developer",
  logo: undefined, // optional, e.g. "/images/logo.png". Without one, your initials are shown
  headline: "Hi, I'm Huân. I play games, ",
  headlineHighlight: "I make games.",
  introduction: "I'm a Unity Game Developer passionate about creating engaging and enjoyable gameplay experiences. I primarily work with Unity and C#, focusing on gameplay programming, game feel, game systems, and performance optimization. I'm currently developing my skills and exploring new chances to build better, more well-crafted games.",
  image: "/images/Profile.JPG",
  aboutImage: undefined, // optional second photo for the About section, defaults to image
  cvUrl: "/files/Nguyen_Sy_Huan_CV.pdf", // set to undefined to hide the CV buttons
  aboutTitle: "",
  bio: [
    "My journey into game development began with a desire to create something that I could truly call my own. What I love most about making games is that every game, when crafted with genuine passion and dedication, has its own way of shining. I enjoy refining the smallest details, knowing that each little improvement contributes to a more polished experience and makes a game feel great.",
    "Throughout my game development journey, I've primarily focused on Unity and C#, while also experimenting with other game engines like Godot and programming languages such as Lua. I have a strong interest in game feel, scalable game systems, and performance optimization. I enjoy solving technical challenges and continuously improving both my skills and the quality of the games I create.",
    "I'm currently looking for new opportunities as a Unity Game Developer, where I can contribute my skills, collaborate with passionate teams, grow as a developer, and be part of creating high-quality, well-crafted games.",
  ],
  skills: [
    { title: "Game development", items: ["Unity", "Godot", "Game Feel", "Game UI"] },
    { title: "Engineering", items: ["C#", "C++", "python", "Git"] },
  ],
  stats: [
    { value: "2+", label: "Years making games" },
    { value: "4", label: "Games released" },
    { value: "Steam · Mobile", label: "Platforms" },
  ],
  contactText: "I'm open to game development roles and collaborations. If you're hiring or building something cool, reach out.",
};

// Shown in the hero and the contact section. Remove the ones you don't use. Icons: see src/iconPaths.ts
export const socials: Link[] = [
  { icon: "linkedin", label: "Huan Nguyen Sy", url: "https://www.linkedin.com/in/huan-nguyen-sy/" },
  { icon: "github", label: "nshuan", url: "https://github.com/nshuan" },
  { icon: "email", label: "Email", url: "mailto:huanns.norman@gmail.com" },
];

// Optional big showcase for your main game. Set to undefined to hide it.
// It plays the game's first YouTube video. poster and logo are optional images.
export const featured: Featured | undefined = {
  game: "Ash Warden",
};

export const games: Game[] = [
  {
    name: "Ash Warden",
    description: "A dark fantasy incremental tower defense game built around strategic upgrades, satisfying progression, and powerful synergies. Ash Warden is the debut title of Another World (formerly Mgfa Studio), where I serve as Co-founder and Lead Developer.",
    genres: ["Tower Defense", "Incremental", "Strategy"],
    kind: "original",
    platforms: [Platform.Windows],
    engine: GameEngine.Unity,
    links: [
      { icon: "steam", label: "Available on Steam", url: "https://store.steampowered.com/app/3913310/Ash_Warden/" }
    ],
    media: [video("91fumuPHSAg"), ...shots("ASH_WARDEN", ["screenshot_0.jpg", "screenshot_1.jpg", "screenshot_2.jpg", "screenshot_3.jpg", "screenshot_4.jpg", "screenshot_5.jpg", "screenshot_6.jpg"])],
    stats: {
      revenue: "$65K+",
      copiesSold: "11K+",
      peakCcu: "",
      wishlists: "22K+",
      totalPlayers: "",
      medianPlaytime: "",
    },
  },
  {
    name: "Nullnest",
    description: "Nullnest is an incremental tower defense game where I served as Lead Developer, focusing on interconnected gameplay systems, including an extensive skill tree, a versatile gem system, and diverse build synergies.",
    genres: ["Tower Defense", "Incremental", "Bullet Heaven"],
    kind: "original",
    platforms: [Platform.Windows],
    engine: GameEngine.Unity,
    links: [{ icon: "steam", label: "Available on Steam", url: "https://store.steampowered.com/app/4996910/Nullnest/" }],
    media: [video("4hiXszU_Fvo"), ...shots("NULLNEST", ["screenshot_0.jpg", "screenshot_1.jpg", "screenshot_2.jpg", "screenshot_3.jpg", "screenshot_4.jpg", "screenshot_5.jpg", "screenshot_6.jpg", "screenshot_7.jpg", "screenshot_8.jpg"])],
    stats: {
      revenue: "$24K+",
      copiesSold: "",
      peakCcu: "343",
      wishlists: "",
      totalPlayers: "",
      medianPlaytime: "215 mins",
    },
  },
  {
    name: "1945 Air Force",
    description: "1945 Air Force is a popular mobile shoot 'em up game with over 100 million downloads on Google Play, where I contributed to post-launch development, focusing on live operations, UI improvements, and ongoing game maintenance.",
    genres: ["Action", "Shooter", "Multiplayer"],
    kind: "original",
    platforms: [Platform.iOS, Platform.Android],
    engine: GameEngine.Unity,
    links: [
      { icon: "googleplay", label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.os.airforce" },
      { icon: "appstore", label: "App Store", url: "https://apps.apple.com/us/app/1945-air-force-airplane-games/id1460632826" },
    ],
    media: [video("rIZ9ox36JYs"), ...shots("1945_AIR_FORCE", ["screenshot_000.jpg", "screenshot_00.jpg", "screenshot_0.jpg", "screenshot_1.jpg", "screenshot_2.jpg", "screenshot_3.jpg", "screenshot_4.jpg", "screenshot_5.jpg", "screenshot_6.jpg"])],
  },
  {
    name: "Hexa Sort",
    description: "Hexa Color: Sorting Puzzle is a mobile puzzle game with over 5 million downloads on Google Play, where I contributed as a Unity Developer from the early stages of development, implementing gameplay features and expanding in-game content.",
    genres: ["Puzzle", "Sort", "Casual"],
    kind: "original",
    platforms: [Platform.iOS, Platform.Android],
    engine: GameEngine.Unity,
    links: [
      { icon: "googleplay", label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.fc.hexa.sort.color.sorting.brain.puzzle" },
      { icon: "appstore", label: "App Store", url: "https://apps.apple.com/us/app/hexa-stack-color-sort-puzzle/id6479386856" },
    ],
    media: shots("HEXA_SORT", ["screenshot_0.jpg", "screenshot_1.jpg", "screenshot_2.jpg", "screenshot_3.jpg", "screenshot_4.jpg", "screenshot_5.jpg", "screenshot_6.jpg"]),
  },
];
