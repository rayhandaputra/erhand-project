import { useState, ReactNode } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { 
  Search, 
  Bell, 
  Menu, 
  X, 
  ChevronDown,
  Leaf
} from "lucide-react";
import { auth } from "~/lib/firebase";
import { BRAND_NAME } from "~/constants/brand";
import { ADMIN_NAVIGATION, NavItem } from "~/constants/admin_navigation";
import { ThemeToggle } from "../widgets/ThemeToggle";
import { Breadcrumb } from "../components/Breadcrumb";
import { LogoutButton } from "../widgets/AuthWidgets";
import { NotificationObserver } from "../widgets/NotificationObserver";

interface AdminLayoutProps {
  children: ReactNode;
}

export function AdminLayout({ children }: AdminLayoutProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);
  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  const handleLogout = async () => {
    try {
      await auth.signOut();
      navigate("/auth/login");
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  return (
    <div className="min-h-screen bg-background dark:bg-zinc-950 transition-colors duration-300 relative overflow-x-hidden">
      <NotificationObserver />

      {/* Grid Background with Radial Mask */}
      <div 
        className="fixed inset-0 z-0 pointer-events-none text-foreground/5"
        style={{
          backgroundImage: `
            linear-gradient(to right, currentColor 1px, transparent 1px),
            linear-gradient(to bottom, currentColor 1px, transparent 1px)
          `,
          backgroundSize: '45px 45px',
          maskImage: 'radial-gradient(circle at center, black 0%, transparent 90%)',
          WebkitMaskImage: 'radial-gradient(circle at center, black 0%, transparent 90%)',
        }}
      />

      {/* Mobile Sidebar Overlay */}
        {isMobileMenuOpen && (
          <div
            onClick={toggleMobileMenu}
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 lg:hidden"
          />
        )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 bottom-0 z-50 bg-card border-r border-border transition-all duration-300 ${
          isSidebarOpen ? "w-64" : "w-20"
        } ${isMobileMenuOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}
      >
        <div className="flex flex-col h-full">
          {/* Logo Section */}
          <div className="p-6 flex items-center justify-between">
            <div className={`flex items-center gap-3 overflow-hidden ${!isSidebarOpen && "justify-center w-full"}`}>
              <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
                <Leaf className="w-6 h-6 text-primary" />
              </div>
              {isSidebarOpen && (
                <div className="flex flex-col truncate">
                  <span className="text-lg font-bold text-foreground font-display">{BRAND_NAME}</span>
                  <span className="text-[10px] text-muted-foreground font-bold uppercase tracking-wider font-body">Pusat Bisnis</span>
                </div>
              )}
            </div>
            {isSidebarOpen && (
              <button 
                onClick={toggleSidebar}
                className="hidden lg:flex w-6 h-6 items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 py-4 overflow-y-auto custom-scrollbar">
            <div className="space-y-6">
              {ADMIN_NAVIGATION.map((group, groupIdx) => (
                <div key={groupIdx} className="space-y-2">
                  {group.title && isSidebarOpen && (
                    <h3 className="px-4 text-[11px] font-bold text-muted-foreground uppercase tracking-widest">
                      {group.title}
                    </h3>
                  )}
                  <ul className="space-y-1">
                    {group.items.map((item) => (
                      <SidebarItem 
                        key={item.label} 
                        item={item} 
                        collapsed={!isSidebarOpen} 
                        active={location.pathname === item.href || location.pathname.startsWith(item.href + "/")} 
                      />
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </nav>

          {/* Footer Navigation */}
          <div className="p-4 border-t border-border">
            <LogoutButton />
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main 
        className={`relative z-10 transition-all duration-300 min-h-screen flex flex-col ${
          isSidebarOpen ? "lg:pl-64" : "lg:pl-20"
        }`}
      >
        {/* Topbar */}
        <header className="sticky top-0 z-40 bg-card/80 backdrop-blur-md border-b border-border transition-colors duration-300 font-sans">
          <div className="px-6 h-20 flex items-center justify-between gap-4">
            <div className="flex items-center gap-4 flex-1">
              <button 
                onClick={isMobileMenuOpen ? toggleMobileMenu : toggleSidebar}
                className="p-2 hover:bg-muted rounded-xl transition-colors lg:flex"
              >
                <Menu className="w-5 h-5 text-muted-foreground" />
              </button>

              <div className="relative max-w-md w-full hidden md:block">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input 
                  type="text" 
                  placeholder="Cari..."
                  className="w-full h-11 pl-10 pr-4 bg-muted/50 rounded-xl text-sm font-medium focus:bg-background border border-transparent focus:border-border transition-all outline-none"
                />
              </div>
            </div>

            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1 mr-2 border-r border-border pr-4">
                 <button className="relative p-2.5 hover:bg-muted rounded-full transition-colors text-muted-foreground hover:text-foreground">
                  <Bell className="w-5 h-5" />
                  <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-background" />
                </button>
                <ThemeToggle />
              </div>
              
                <div 
                  className="flex items-center gap-3 pl-2 cursor-pointer group"
                  onClick={handleLogout}
                  title="Logout"
                >
                  <div className="hidden sm:flex flex-col items-end">
                    <span className="text-sm font-bold text-foreground leading-tight group-hover:text-primary transition-colors">
                      {auth.currentUser?.displayName || auth.currentUser?.email?.split('@')[0] || "Administrator"}
                    </span>
                    <span className="text-[11px] text-muted-foreground font-medium uppercase tracking-widest">
                      {auth.currentUser?.email === "rayhandaputra10@gmail.com" ? "Super Admin" : "Administrator"}
                    </span>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-muted overflow-hidden ring-2 ring-background transition-all group-hover:ring-primary">
                    <img src={auth.currentUser?.photoURL || `https://api.dicebear.com/7.x/avataaars/svg?seed=${auth.currentUser?.uid || 'Hasan'}`} alt="Avatar" />
                  </div>
                  <ChevronDown className="w-4 h-4 text-muted-foreground group-hover:rotate-180 transition-transform" />
                </div>
            </div>
          </div>
        </header>

        {/* Content Body */}
        <div className="flex-1 p-8">
          <Breadcrumb />
          <div>
            {children}
          </div>
        </div>
      </main>
    </div>
  );
}

function SidebarItem({ item, collapsed, active }: { item: NavItem, collapsed: boolean, active: boolean }) {
  const [isOpen, setIsOpen] = useState(active);
  const location = useLocation();
  const Icon = item.icon;
  const hasSubItems = item.items && item.items.length > 0;

  return (
    <li>
      {hasSubItems ? (
        <div>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all group ${
              active 
                ? "bg-primary text-primary-foreground shadow-lg shadow-primary/10" 
                : "text-muted-foreground hover:bg-muted hover:text-foreground"
            }`}
          >
            <Icon className="w-5 h-5 shrink-0" />
            {!collapsed && (
              <>
                <span className="flex-1 text-left font-bold text-[14px]">{item.label}</span>
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} />
              </>
            )}
          </button>
          
            {isOpen && !collapsed && (
              <ul
                className="mt-1 ml-4 border-l border-border space-y-1 overflow-hidden transition-all duration-300"
                style={{ height: 'auto' }}
              >
                {item.items?.map((sub) => {
                  const subActive = location.pathname === sub.href;
                  return (
                    <li key={sub.label}>
                      <Link
                        to={sub.href}
                        className={`block px-8 py-2 rounded-lg text-[13px] font-bold transition-colors ${
                          subActive 
                            ? "text-primary" 
                            : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                        }`}
                      >
                        {sub.label}
                      </Link>
                    </li>
                  )
                })}
              </ul>
            )}
        </div>
      ) : (
        <Link
          to={item.href}
          className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all group ${
            active 
              ? "bg-primary text-primary-foreground shadow-lg shadow-primary/10" 
              : "text-muted-foreground hover:bg-muted hover:text-foreground"
          }`}
        >
          <Icon className="w-5 h-5 shrink-0" />
          {!collapsed && <span className="font-bold text-[14px]">{item.label}</span>}
        </Link>
      )}
    </li>
  );
}
