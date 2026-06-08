import { AdminLayout } from "~/components/shared/layouts/AdminLayout";
import { Card } from "~/components/shared/components/Card";
import { BarChart3, PieChart, ArrowUpRight, ArrowDownRight, Calendar } from "lucide-react";

export default function AdminFinancialReports() {
  return (
    <AdminLayout>
      <div className="space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground font-display italic">Laporan Keuangan</h1>
            <p className="text-muted-foreground font-medium">Analisis mendalam performa finansial strategis.</p>
          </div>
          <button className="flex items-center gap-2 px-6 py-3 border border-border rounded-xl font-bold hover:bg-muted transition-all">
            <Calendar className="w-5 h-5" />
            Januari - Mei 2026
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card className="p-8">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-xl font-bold flex items-center gap-2">
                <BarChart3 className="w-6 h-6 text-primary" />
                Pertumbuhan Pendapatan
              </h3>
              <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Bulanan</span>
            </div>
            
            <div className="h-[300px] w-full flex items-end gap-4">
              <ChartBar height="40%" label="Jan" />
              <ChartBar height="55%" label="Feb" />
              <ChartBar height="45%" label="Mar" />
              <ChartBar height="70%" label="Apr" />
              <ChartBar height="85%" label="Mei" highlight />
            </div>
          </Card>

          <Card className="p-8">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-xl font-bold flex items-center gap-2">
                <PieChart className="w-6 h-6 text-primary" />
                Aliran Arus Kas
              </h3>
              <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Q2 2026</span>
            </div>

            <div className="space-y-6">
              <div className="p-6 bg-green-500/5 rounded-2xl border border-green-500/10 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-green-500 rounded-xl text-white">
                    <ArrowUpRight className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-muted-foreground mb-0.5">Uang Masuk</p>
                    <p className="text-2xl font-bold font-display italic">Rp 4.2B</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs font-bold text-green-600">+18%</p>
                  <p className="text-[10px] text-muted-foreground">vs Q1</p>
                </div>
              </div>

              <div className="p-6 bg-red-500/5 rounded-2xl border border-red-500/10 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-red-500 rounded-xl text-white">
                    <ArrowDownRight className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-muted-foreground mb-0.5">Uang Keluar</p>
                    <p className="text-2xl font-bold font-display italic">Rp 1.1B</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs font-bold text-red-600">-4%</p>
                  <p className="text-[10px] text-muted-foreground">Efisien</p>
                </div>
              </div>
            </div>
          </Card>
        </div>

        <Card className="p-8">
          <h3 className="text-xl font-bold mb-6 italic font-display underline decoration-primary/30 underline-offset-8">Ringkasan Eksekutif</h3>
          <p className="text-muted-foreground font-medium leading-relaxed font-body">
            Laporan periode ini menunjukkan stabilitas aliran kas yang kuat dengan peningkatan margin laba bersih sebesar 12%. 
            Fokus pada optimasi infrastruktur cloud berhasil menekan biaya operasional sebesar 15% tanpa mengurangi reliabilitas sistem. 
            Direkomendasikan untuk meningkatkan alokasi pada "Analisis Pasar Aktif" di kuartal mendatang.
          </p>
        </Card>
      </div>
    </AdminLayout>
  );
}

function ChartBar({ height, label, highlight }: { height: string; label: string; highlight?: boolean }) {
  return (
    <div className="flex-1 flex flex-col items-center gap-3">
      <div className={`w-full rounded-t-xl transition-all duration-700 ${highlight ? 'bg-primary' : 'bg-muted-foreground/20'}`} style={{ height }} />
      <span className="text-xs font-bold text-muted-foreground font-body">{label}</span>
    </div>
  );
}
