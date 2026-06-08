import { Link, useLocation } from "react-router";
import { ChevronRight, Home } from "lucide-react";

interface BreadcrumbItem {
  label: string;
  href?: string;
  active?: boolean;
}

interface BreadcrumbProps {
  items?: BreadcrumbItem[];
}

export function Breadcrumb({ items }: BreadcrumbProps) {
  const location = useLocation();
  
  const generateBreadcrumbs = () => {
    const pathnames = location.pathname.split("/").filter((x) => x);
    return pathnames.map((value, index) => {
      const href = `/${pathnames.slice(0, index + 1).join("/")}`;
      const isLast = index === pathnames.length - 1;
      
      const label = value.charAt(0).toUpperCase() + value.slice(1).replace(/-/g, " ");
      
      return {
        label,
        href: isLast ? undefined : href,
        active: isLast,
      };
    });
  };

  const breadcrumbs = items || generateBreadcrumbs();

  return (
    <nav className="flex items-center gap-3 text-[13px] font-bold mb-8 overflow-x-auto pb-2 sm:pb-0">
      <Link 
        to="/" 
        className="text-muted-foreground hover:text-foreground transition-colors flex items-center gap-2"
      >
        <Home className="w-4 h-4" />
      </Link>
      
      {breadcrumbs.map((item, index) => (
        <div key={index} className="flex items-center gap-3">
          <ChevronRight className="w-4 h-4 text-muted-foreground" />
          {item.href && !item.active ? (
            <Link 
              to={item.href} 
              className="text-muted-foreground hover:text-foreground transition-colors whitespace-nowrap"
            >
              {item.label}
            </Link>
          ) : (
            <span className="text-foreground whitespace-nowrap">{item.label}</span>
          )}
        </div>
      ))}
    </nav>
  );
}
