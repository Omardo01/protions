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
];
