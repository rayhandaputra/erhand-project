import { 
  LayoutDashboard, 
  ShoppingCart, 
  Package, 
  FileText, 
  Users, 
  User, 
  HelpCircle, 
  Settings,
  Plus,
  Clock,
  Loader2,
  CheckCircle2,
  LucideIcon,
  Layers,
  Briefcase,
  Wallet,
  BarChart3
} from "lucide-react";

export interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
  items?: { label: string; href: string; icon?: LucideIcon }[];
}

export interface NavGroup {
  title?: string;
  items: NavItem[];
}

export const ADMIN_NAVIGATION: NavGroup[] = [
  {
    title: "Menu",
    items: [
      {
        label: "Dasbor",
        href: "/admin",
        icon: LayoutDashboard,
      },
      {
        label: "Kombo AI",
        href: "/admin/combos",
        icon: Layers,
      },
      {
        label: "Pesanan",
        href: "/admin/orders",
        icon: ShoppingCart,
        items: [
          { label: "Baru", href: "/admin/orders/new", icon: Plus },
          { label: "Tertunda", href: "/admin/orders/pending", icon: Clock },
          { label: "Sedang Diproses", href: "/admin/orders/in-progress", icon: Loader2 },
          { label: "Selesai", href: "/admin/orders/completed", icon: CheckCircle2 },
        ],
      },
      {
        label: "Inventaris",
        href: "/admin/inventory",
        icon: Package,
      },
      {
        label: "Faktur",
        href: "/admin/invoices",
        icon: FileText,
      },
      {
        label: "Pelanggan",
        href: "/admin/customers",
        icon: Users,
      },
    ],
  },
  {
    title: "Workspace",
    items: [
      {
        label: "Proyek",
        href: "/admin/projects",
        icon: Briefcase,
      },
    ],
  },
  {
    title: "Finance",
    items: [
      {
        label: "Anggaran",
        href: "/admin/budget",
        icon: Wallet,
      },
      {
        label: "Laporan Keuangan",
        href: "/admin/financial-reports",
        icon: BarChart3,
      },
    ],
  },
  {
    title: "Pengguna",
    items: [
      {
        label: "Profil",
        href: "/admin/profile",
        icon: User,
      },
      {
        label: "Pusat Bantuan",
        href: "/admin/help",
        icon: HelpCircle,
      },
      {
        label: "Pengaturan",
        href: "/admin/settings",
        icon: Settings,
      },
    ],
  },
];
