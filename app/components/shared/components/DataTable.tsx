import DataTable, { TableProps } from "react-data-table-component";
import { Search } from "lucide-react";
import { Input } from "~/components/ui/input";
import { Card } from "./Card";
import { ReactNode } from "react";

interface CustomTableProps<T> extends TableProps<T> {
  title?: string;
  subtitle?: string;
  total?: number;
  tabs?: { label: string; value: string }[];
  activeTab?: string;
  onTabChange?: (value: string) => void;
  filters?: ReactNode;
  onSearch?: (value: string) => void;
}

const customStyles = {
  table: {
    style: {
      backgroundColor: "transparent",
    },
  },
  header: {
    style: {
      display: "none",
    },
  },
  headRow: {
    style: {
      backgroundColor: "var(--color-muted)",
      borderRadius: "0",
      borderBottom: "1px solid var(--color-border)",
      color: "var(--color-muted-foreground)",
      fontWeight: "600",
      fontSize: "12px",
      textTransform: "capitalize",
    },
  },
  headCells: {
    style: {
      paddingLeft: "24px",
      paddingRight: "24px",
    },
  },
  cells: {
    style: {
      paddingLeft: "24px",
      paddingRight: "24px",
      fontSize: "14px",
      color: "var(--color-foreground)",
    },
  },
  rows: {
    style: {
      backgroundColor: "transparent",
      borderBottom: "1px solid var(--color-border)",
      "&:hover": {
        backgroundColor: "var(--color-accent)",
      },
    },
  },
  pagination: {
    style: {
      border: "none",
      color: "var(--color-muted-foreground)",
      fontSize: "13px",
      fontWeight: "500",
    },
  },
};

export function ReusableTable<T>({
  title,
  subtitle,
  total,
  tabs,
  activeTab,
  onTabChange,
  filters,
  onSearch,
  ...props
}: CustomTableProps<T>) {
  return (
    <Card className="p-0 overflow-hidden bg-background dark:bg-zinc-900 border-border transition-colors duration-300">
      <div className="p-8 border-b border-border">
        <div className="flex items-center justify-between mb-6">
          <div>
            {title && <h3 className="text-xl font-bold text-foreground mb-1">{title}</h3>}
            {subtitle && <p className="text-sm text-muted-foreground font-medium">{subtitle}</p>}
          </div>
          {total !== undefined && (
            <div className="px-4 py-1.5 bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 rounded-full text-xs font-bold border border-blue-100 dark:border-blue-900">
              Total: {total} data
            </div>
          )}
        </div>

        {tabs && (
          <div className="flex items-center gap-8 border-b border-border -mb-[1px]">
            {tabs.map((tab) => (
              <button
                key={tab.value}
                onClick={() => onTabChange?.(tab.value)}
                className={`pb-4 text-sm font-bold transition-all relative ${
                  activeTab === tab.value
                    ? "text-zinc-950 dark:text-white"
                    : "text-muted-foreground"
                }`}
              >
                {tab.label}
                {activeTab === tab.value && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-zinc-950 dark:bg-white" />
                )}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="p-6 bg-zinc-50 dark:bg-zinc-900/50 flex flex-wrap items-center gap-4 transition-colors duration-300">
        <div className="flex-1 flex gap-4 overflow-x-auto pb-2 sm:pb-0">
          {filters}
        </div>
        
        <div className="relative w-full sm:w-64">
          <Input
            placeholder="Cari data"
            className="pl-10 h-10 border-border bg-background dark:bg-zinc-800 rounded-xl font-medium"
            onChange={(e) => onSearch?.(e.target.value)}
          />
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        </div>
      </div>

      <div className="dark:invert dark:hue-rotate-180 dark:brightness-110">
        <DataTable
          customStyles={customStyles as TableProps<T>["customStyles"]}
          pagination
          {...props}
        />
      </div>
    </Card>
  );
}
