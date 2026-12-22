import {
  LayoutDashboard,
  House,
  HeartPulse,
  Droplet,
  ShoppingBasket,
  Capsule,
  Users,
  CalendarCheck,
  Wallet,
  UserRound,
  Receipt,
  WalletCards,
  ChartNoAxesCombined,
  Settings,
  LogOut,
  type LucideIcon,
} from "lucide-react";

export type NavItem = {
  title: string;
  href: string;
  icon: LucideIcon;
  disabled?: boolean;
};

export type NavSection = { header: string; items: NavItem[] };

/** Smart Farm sidebar. Pages other than Dashboard are visual placeholders for now. */
export const navigation: NavSection[] = [
  {
    header: "Main Menu",
    items: [
      { title: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
    ],
  },
  {
    header: "Farm Operations",
    items: [
      { title: "Farm Management", href: "/admin/farms", icon: House, disabled: true },
      { title: "Animal Management", href: "/admin/animals", icon: HeartPulse, disabled: true },
      { title: "Production Management", href: "/admin/productions", icon: Droplet, disabled: true },
      { title: "Feed Management", href: "/admin/feeds", icon: ShoppingBasket, disabled: true },
      { title: "Medical Management", href: "/admin/medical", icon: Capsule, disabled: true },
    ],
  },
  {
    header: "Human Resources",
    items: [
      { title: "Employee Management", href: "/admin/employees", icon: Users, disabled: true },
      { title: "Attendance", href: "/admin/attendance", icon: CalendarCheck, disabled: true },
      { title: "Salary", href: "/admin/salaries", icon: Wallet, disabled: true },
    ],
  },
  {
    header: "Business & Finance",
    items: [
      { title: "Customers", href: "/admin/customers", icon: UserRound, disabled: true },
      { title: "Sales & Invoice", href: "/admin/sales", icon: Receipt, disabled: true },
      { title: "Expenses & Income", href: "/admin/finance", icon: WalletCards, disabled: true },
    ],
  },
  {
    header: "System",
    items: [
      { title: "Reports", href: "/admin/reports", icon: ChartNoAxesCombined, disabled: true },
      { title: "Settings", href: "/admin/settings", icon: Settings, disabled: true },
      { title: "Logout", href: "/logout", icon: LogOut, disabled: true },
    ],
  },
];
