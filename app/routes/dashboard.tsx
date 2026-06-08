import { motion, AnimatePresence } from "motion/react";
import { 
  BarChart3, 
  Users, 
  Settings, 
  Package, 
  DollarSign, 
  Bell, 
  Search, 
  Menu, 
  X,
  TrendingUp,
  ChevronRight,
  ArrowUpRight,
  ArrowDownRight
} from "lucide-react";
import { Link, useNavigate } from "react-router";
import { BRAND_NAME } from "~/constants/brand";
import { useUIStore } from "~/components/shared/store/ui";
import { auth } from "~/lib/firebase";
import { signOut } from "firebase/auth";
import { CustomerList } from "~/components/features/customers/widgets/CustomerList";

export default function Dashboard() {
  const { isSidebarOpen, setSidebarOpen } = useUIStore();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/auth/login");
  };

  return (
    <div className="flex h-screen bg-background text-foreground overflow-hidden font-sans">
      {/* Sidebar */}
      <AnimatePresence mode="wait">
        {isSidebarOpen && (
          <motion.aside
            initial={{ x: -280 }}
            animate={{ x: 0 }}
            exit={{ x: -280 }}
            className="w-72 bg-card border-r border-border flex flex-col z-20"
          >
            <div className="p-8 flex items-center justify-between">
              <Link to="/" className="text-2xl font-bold tracking-tighter italic font-display">{BRAND_NAME}.</Link>
              <button 
                onClick={() => setSidebarOpen(false)}
                className="lg:hidden p-2 hover:bg-muted rounded-lg"
              >
                <X className="w-5 h-5 text-muted-foreground" />
              </button>
            </div>

            <nav className="flex-1 px-4 space-y-1">
              <NavItem icon={BarChart3} label="Dasbor" active />
              <NavItem icon={Users} label="Pelanggan" />
              <NavItem icon={Package} label="Inventaris" />
              <NavItem icon={DollarSign} label="Keuangan" />
              <NavItem icon={Settings} label="Pengaturan" />
            </nav>

            <div className="p-6 mt-auto">
              <button 
                onClick={handleLogout}
                className="w-full py-3 bg-muted text-muted-foreground rounded-xl text-xs font-bold hover:bg-accent transition-colors uppercase tracking-widest"
              >
                Keluar Akun
              </button>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-full overflow-hidden">
        {/* Header */}
        <header className="h-20 bg-card border-b border-border flex items-center justify-between px-8 shrink-0">
          <div className="flex items-center gap-4">
            {!isSidebarOpen && (
              <button 
                onClick={() => setSidebarOpen(true)}
                className="p-2 hover:bg-muted rounded-lg mr-2"
              >
                <Menu className="w-5 h-5" />
              </button>
            )}
            <div className="relative group hidden sm:block">
              <input 
                type="text" 
                placeholder="Cari apa saja..." 
                className="pl-10 pr-4 py-2 bg-muted border-none rounded-xl text-sm w-64 focus:ring-2 focus:ring-primary/20 transition-all outline-none"
              />
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-muted rounded-xl relative">
              <Bell className="w-5 h-5 text-muted-foreground" />
              <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-primary rounded-full border-2 border-background" />
            </button>
            <div className="w-px h-8 bg-border mx-2" />
            <div className="flex items-center gap-3">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold">John Designer</p>
                <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest">Administrator</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center font-bold text-primary">
                JD
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="flex-1 overflow-y-auto p-8 space-y-8 bg-background">
          {/* Welcome Section */}
          <div className="flex items-end justify-between">
            <div>
              <h1 className="text-3xl font-bold tracking-tight">Ringkasan</h1>
              <p className="text-muted-foreground mt-1">Status: Analitika Operasional Aktif</p>
            </div>
          </div>

          <CustomerList />

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard label="Total Pendapatan" value="$128,430" change="+12.5%" icon={DollarSign} color="text-green-600 bg-green-500/10" />
            <StatCard label="Pengguna Aktif" value="43,219" change="+3.2%" icon={Users} color="text-primary bg-primary/10" />
            <StatCard label="Total Pesanan" value="1,240" change="-1.4%" icon={Package} color="text-accent-foreground bg-accent" trend="down" />
            <StatCard label="Pertumbuhan Penjualan" value="34.2%" change="+5.4%" icon={TrendingUp} color="text-secondary-foreground bg-secondary" />
          </div>
        </div>
      </main>
    </div>
  );
}

import type { LucideIcon } from "lucide-react";

function NavItem({ icon: Icon, label, active = false }: { icon: LucideIcon, label: string, active?: boolean }) {
  return (
    <Link 
      to="#" 
      className={`flex items-center gap-4 px-4 py-3 rounded-2xl text-sm font-bold transition-all ${
        active 
          ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20" 
          : "text-muted-foreground hover:text-foreground hover:bg-muted"
      }`}
    >
      <Icon className="w-5 h-5 shrink-0" />
      <span>{label}</span>
      {active && <ChevronRight className="ml-auto w-4 h-4 opacity-50" />}
    </Link>
  );
}

function StatCard({ label, value, change, icon: Icon, color, trend = "up" }: { label: string, value: string, change: string, icon: LucideIcon, color: string, trend?: 'up' | 'down' }) {
  return (
    <div className="bg-card border border-border rounded-3xl p-6 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between mb-4">
        <div className={`w-12 h-12 rounded-2xl ${color} flex items-center justify-center`}>
          <Icon className="w-6 h-6" />
        </div>
        <div className={`flex items-center gap-1 text-xs font-bold ${trend === 'up' ? 'text-green-600' : 'text-destructive'}`}>
          {trend === 'up' ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
          {change}
        </div>
      </div>
      <p className="text-muted-foreground text-xs font-bold uppercase tracking-widest mb-1">{label}</p>
      <h3 className="text-2xl font-bold">{value}</h3>
    </div>
  );
}
