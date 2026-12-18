import {
  BookOpen,
  Calendar1,
  ChartNoAxesColumnIncreasing,
  Handshake,
  House,
  Images,
  MessageCircleMore,
  WalletMinimal,
  Zap,
  type LucideIcon,
} from "lucide-react";

export type NavItem = {
  label: string;
  icon: LucideIcon;
  /** Route of the screen. Items without one are outside this prototype. */
  href?: string;
  badge?: number;
};

export type NavGroup = {
  label: string;
  items: NavItem[];
};

/** Sidebar navigation exactly as drawn in C1. */
export const NAV_GROUPS: NavGroup[] = [
  {
    label: "OVERVIEW",
    items: [
      { label: "Home", icon: House, href: "/home" },
      { label: "Bookings", icon: Calendar1, href: "/bookings" },
      { label: "Messages", icon: MessageCircleMore },
      { label: "Analytics", icon: ChartNoAxesColumnIncreasing },
    ],
  },
  {
    label: "MAIN",
    items: [
      { label: "Brands & Work", icon: Handshake, badge: 3 },
      { label: "DM Automation", icon: Zap },
      { label: "Scheduling Posts", icon: Images },
    ],
  },
  {
    label: "MORE",
    items: [
      { label: "Wallet & Earnings", icon: WalletMinimal },
      { label: "Learn & Earn", icon: BookOpen },
    ],
  },
];
