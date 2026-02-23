export interface ContrastTheme {
  name: string;
  swatch: string;
  primary: string;
  primaryHover: string;
  primaryShadow: string;
  logoBg: string;
  heroIconBg: string;
  featureAccents: [string, string, string];
  featureGradients: [string, string, string];
  iconHoverBg: string;
  iconHoverText: string;
}

export const contrastThemes: ContrastTheme[] = [
  {
    name: "Ocean",
    swatch: "#427EC7",
    primary: "#427EC7",
    primaryHover: "#3569AB",
    primaryShadow: "rgba(66,126,199,0.25)",
    logoBg: "#427EC7",
    heroIconBg: "#427EC7",
    featureAccents: ["#7BA8DE", "#427EC7", "#A2A8ED"],
    featureGradients: [
      "from-[#dce8f5] via-[#edf2fa] to-white",
      "from-[#d0e0f2] via-[#e4edf7] to-white",
      "from-[#E9EBFF] via-[#eef0ff] to-white",
    ],
    iconHoverBg: "bg-[#427EC7]",
    iconHoverText: "text-white",
  },
  {
    name: "Sunset",
    swatch: "#E8603C",
    primary: "#E8603C",
    primaryHover: "#D04E2D",
    primaryShadow: "rgba(232,96,60,0.25)",
    logoBg: "#E8603C",
    heroIconBg: "#E8603C",
    featureAccents: ["#F09A7D", "#E8603C", "#F4B89E"],
    featureGradients: [
      "from-[#fde8e0] via-[#fef0ea] to-white",
      "from-[#fbddd2] via-[#fde9e0] to-white",
      "from-[#FFE8DF] via-[#fff0ea] to-white",
    ],
    iconHoverBg: "bg-[#E8603C]",
    iconHoverText: "text-white",
  },
  {
    name: "Forest",
    swatch: "#2D9D6F",
    primary: "#2D9D6F",
    primaryHover: "#24845D",
    primaryShadow: "rgba(45,157,111,0.25)",
    logoBg: "#2D9D6F",
    heroIconBg: "#2D9D6F",
    featureAccents: ["#6DC4A0", "#2D9D6F", "#8ED4B6"],
    featureGradients: [
      "from-[#d8f2e7] via-[#e8f7f0] to-white",
      "from-[#cceedd] via-[#e0f5ec] to-white",
      "from-[#D5F5E8] via-[#e6faf1] to-white",
    ],
    iconHoverBg: "bg-[#2D9D6F]",
    iconHoverText: "text-white",
  },
  {
    name: "Violet",
    swatch: "#7C3AED",
    primary: "#7C3AED",
    primaryHover: "#6929D4",
    primaryShadow: "rgba(124,58,237,0.25)",
    logoBg: "#7C3AED",
    heroIconBg: "#7C3AED",
    featureAccents: ["#A78BFA", "#7C3AED", "#C4B5FD"],
    featureGradients: [
      "from-[#ede5ff] via-[#f3efff] to-white",
      "from-[#e4d9ff] via-[#efe8ff] to-white",
      "from-[#EDE8FF] via-[#f4f0ff] to-white",
    ],
    iconHoverBg: "bg-[#7C3AED]",
    iconHoverText: "text-white",
  },
  {
    name: "Rose",
    swatch: "#E11D63",
    primary: "#E11D63",
    primaryHover: "#C41854",
    primaryShadow: "rgba(225,29,99,0.25)",
    logoBg: "#E11D63",
    heroIconBg: "#E11D63",
    featureAccents: ["#F472A8", "#E11D63", "#F9A8C9"],
    featureGradients: [
      "from-[#fde2ed] via-[#feecf3] to-white",
      "from-[#fcd6e5] via-[#fee6f0] to-white",
      "from-[#FFE0EE] via-[#ffecf4] to-white",
    ],
    iconHoverBg: "bg-[#E11D63]",
    iconHoverText: "text-white",
  },
];
