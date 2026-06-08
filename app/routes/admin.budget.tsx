import { AdminLayout } from "~/components/shared/layouts/AdminLayout";
import { Card } from "~/components/shared/components/Card";
import { Wallet, TrendingUp, TrendingDown, DollarSign } from "lucide-react";

export default function AdminBudget() {
  return (
    <AdminLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold text-foreground font-display italic">Manajemen Anggaran</h1>
          <p className="text-muted-foreground font-medium">Pantau alokasi dana dan pengeluaran operasional.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="p-6 bg-primary text-primary-foreground">
            <div className="flex items-center justify-between mb-4">
              <p className="text-sm font-bold uppercase tracking-widest opacity-80">Total Anggaran</p>
              <DollarSign className="w-5 h-5 opacity-80" />
            </div>
            <h2 className="text-4xl font-bold font-display italic">Rp 2.450.000.000</h2>
            <div className="mt-4 flex items-center gap-2 text-sm font-bold">
              <span className="bg-white/20 px-2 py-0.5 rounded">+12.5%</span>
              <span className="opacity-80">vs bulan lalu</span>
            </div>
          </Card>

          <Card className="p-6 border-l-4 border-l-green-500">
            <div className="flex items-center justify-between mb-4">
              <p className="text-sm font-bold text-muted-foreground uppercase tracking-widest">Terserap</p>
              <TrendingUp className="w-5 h-5 text-green-500" />
            </div>
            <h2 className="text-4xl font-bold font-display italic">72%</h2>
            <div className="mt-4 h-2 w-full bg-muted rounded-full overflow-hidden">
              <div className="h-full bg-green-500" style={{ width: '72%' }} />
            </div>
          </Card>

          <Card className="p-6 border-l-4 border-l-orange-500">
            <div className="flex items-center justify-between mb-4">
              <p className="text-sm font-bold text-muted-foreground uppercase tracking-widest">Sisa Dana</p>
              <TrendingDown className="w-5 h-5 text-orange-500" />
            </div>
            <h2 className="text-4xl font-bold font-display italic">Rp 686.000.000</h2>
            <p className="mt-4 text-xs font-bold text-muted-foreground">Otomatisasi pembaruan harian aktif</p>
          </Card>
        </div>

        <Card className="p-8">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
              <Wallet className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-bold">Alokasi Departemen</h3>
              <p className="text-sm text-muted-foreground">Rincian penggunaan anggaran per kategori operasional.</p>
            </div>
          </div>

          <div className="space-y-6">
            <BudgetBar label="Pengembangan IT" percentage={45} amount="Rp 1.102.500.000" color="bg-blue-500" />
            <BudgetBar label="Pemasaran & Kreatif" percentage={25} amount="Rp 612.500.000" color="bg-purple-500" />
            <BudgetBar label="Operasional Kantor" percentage={15} amount="Rp 367.500.000" color="bg-orange-500" />
            <BudgetBar label="Cadangan Risiko" percentage={15} amount="Rp 367.500.000" color="bg-zinc-500" />
          </div>
        </Card>
      </div>
    </AdminLayout>
  );
}

function BudgetBar({ label, percentage, amount, color }: { label: string; percentage: number; amount: string; color: string }) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-sm">
        <span className="font-bold">{label}</span>
        <span className="font-mono text-muted-foreground">{amount} ({percentage}%)</span>
      </div>
      <div className="h-3 w-full bg-muted rounded-full overflow-hidden">
        <div className={`h-full ${color} transition-all duration-1000`} style={{ width: `${percentage}%` }} />
      </div>
    </div>
  );
}
