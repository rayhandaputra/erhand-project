import { BRAND_NAME } from "~/constants/brand";
import { AdminLayout } from "~/components/shared/layouts/AdminLayout";
import { Card } from "~/components/shared/components/Card";
import { Button } from "~/components/shared/components/Button";
import { 
  Code2, 
  Layers, 
  Cpu, 
  ShieldCheck, 
  Terminal, 
  Layout, 
  Table as TableIcon, 
  MessageSquare, 
  Database,
  CloudLightning,
  LucideIcon,
  Palette,
  BellRing
} from "lucide-react";
import { encryptParams } from "~/utils/crypto";
import { requestNotificationPermission } from "~/lib/firebase";
import { useUIStore } from "~/components/shared/store/ui";

export default function AdminDashboard() {
  return (
    <AdminLayout>
      <div className="space-y-10">
        {/* Header Section */}
        <div className="max-w-3xl">
          <h1 className="text-4xl font-bold text-foreground mb-4 italic tracking-tight">Dokumentasi {BRAND_NAME}.</h1>
          <p className="text-lg text-muted-foreground font-medium leading-relaxed">
            Selamat datang di area dokumentasi terpusat. Proyek ini mengikuti **Arsitektur Zygote**, 
            memprioritaskan hierarki yang ketat, gaya semantik, dan modularitas fungsional.
          </p>
        </div>

        {/* Tech Stack Grid */}
        <section>
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-primary/10 rounded-lg">
              <Layers className="w-5 h-5 text-primary" />
            </div>
            <h2 className="text-xl font-bold text-foreground">Stack Teknologi</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <TechCard 
              icon={CloudLightning}
              title="React Router 7"
              description="Routing generasi berikutnya dengan kemampuan full-stack, menggunakan Vite sebagai alat build."
              color="text-orange-500"
              bg="bg-orange-500/10"
            />
            <TechCard 
              icon={Database}
              title="Firestore"
              description="Database NoSQL tingkat perusahaan dengan sinkronisasi real-time dan aturan keamanan yang kuat."
              color="text-amber-500"
              bg="bg-amber-500/10"
            />
            <TechCard 
              icon={Layout}
              title="Tailwind CSS 4"
              description="Class utilitas semantik dengan variabel CSS untuk peralihan tema yang mulus."
              color="text-cyan-500"
              bg="bg-cyan-500/10"
            />
            <TechCard 
              icon={Cpu}
              title="Zustand"
              description="Manajemen state ringan untuk blok UI fungsional dan store global."
              color="text-indigo-500"
              bg="bg-indigo-500/10"
            />
          </div>
        </section>

        {/* Color Palette Section */}
        <section>
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-primary/10 rounded-lg">
              <Palette className="w-5 h-5 text-primary" />
            </div>
            <h2 className="text-xl font-bold text-foreground">Palet Warna (OKLCH)</h2>
          </div>
          <Card className="p-8">
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
              <ColorBox name="Primary" variable="var(--primary)" text="var(--primary-foreground)" />
              <ColorBox name="Background" variable="var(--background)" text="var(--foreground)" border />
              <ColorBox name="Muted" variable="var(--muted)" text="var(--muted-foreground)" />
              <ColorBox name="Accent" variable="var(--accent)" text="var(--accent-foreground)" />
              <ColorBox name="Card" variable="var(--card)" text="var(--card-foreground)" border />
              <ColorBox name="Destructive" variable="var(--destructive)" text="white" />
            </div>
            <div className="mt-8 text-sm text-muted-foreground font-medium">
              Kami menggunakan <code className="text-foreground font-bold">OKLCH</code> untuk warna guna memastikan kecerahan yang seragam 
              dan konsistensi yang lebih baik di seluruh mode terang/gelap.
            </div>
          </Card>
        </section>

        {/* Components Documentation */}
        <section>
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-primary/10 rounded-lg">
              <Code2 className="w-5 h-5 text-primary" />
            </div>
            <h2 className="text-xl font-bold text-foreground">Komponen Inti Bersama</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="p-8">
              <div className="flex items-start gap-5">
                <div className="p-3 bg-muted rounded-2xl">
                  <TableIcon className="w-6 h-6 text-foreground" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-foreground mb-2">DataTable Dapat Digunakan Kembali</h3>
                  <p className="text-sm text-muted-foreground font-medium mb-4">
                    Tabel dinamis dengan pencarian bawaan, penomoran halaman, dan filter berbasis tab. Terintegrasi dengan `react-data-table-component`.
                  </p>
                  <pre className="text-[11px] font-mono bg-muted p-4 rounded-xl text-foreground overflow-x-auto">
{`<ReusableTable 
  title="Pesanan" 
  columns={columns} 
  data={data}
  tabs={tabs}
/>`}
                  </pre>
                </div>
              </div>
            </Card>

            <Card className="p-8">
              <div className="flex items-start gap-5">
                <div className="p-3 bg-muted rounded-2xl">
                  <ShieldCheck className="w-6 h-6 text-foreground" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-foreground mb-2">Layanan APIProvider</h3>
                  <p className="text-sm text-muted-foreground font-medium mb-4">
                    Layanan API global dengan pembungkusan hasil standar, dukungan telemetri, dan penanganan batas kesalahan.
                  </p>
                  <pre className="text-[11px] font-mono bg-muted p-4 rounded-xl text-foreground overflow-x-auto">
{`const res = await APIProvider(session)
  .Endpoint("GET", "cms", "/api/data")
  .Result();`}
                  </pre>
                </div>
              </div>
            </Card>

            <Card className="p-8">
              <div className="flex items-start gap-5">
                <div className="p-3 bg-muted rounded-2xl">
                  <BellRing className="w-6 h-6 text-foreground" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-foreground mb-2">Widget ActionObserver</h3>
                  <p className="text-sm text-muted-foreground font-medium mb-4">
                    Pendengar notifikasi toast otomatis untuk aksi asinkron. Letakkan di dekat logika mutasi Anda.
                  </p>
                  <pre className="text-[11px] font-mono bg-muted p-4 rounded-xl text-foreground overflow-x-auto">
{`<ActionObserver 
  success={isSuccess} 
  message="Tersimpan!" 
  error={error} 
/>`}
                  </pre>
                </div>
              </div>
            </Card>

            <Card className="p-8">
              <div className="flex items-start gap-5">
                <div className="p-3 bg-muted rounded-2xl">
                  <Terminal className="w-6 h-6 text-foreground" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-foreground mb-2">Store UI (Zustand)</h3>
                  <p className="text-sm text-muted-foreground font-medium mb-4">
                    State UI terpusat untuk sidebar, loader, notifikasi, dan peralihan tema mode gelap.
                  </p>
                  <pre className="text-[11px] font-mono bg-muted p-4 rounded-xl text-foreground overflow-x-auto">
{`const { setAlert, setLoading } = useUIStore();
setAlert("success", "Operasi selesai");`}
                  </pre>
                </div>
              </div>
            </Card>
          </div>
        </section>

        {/* Security & Authentication */}
        <section>
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-green-50 dark:bg-green-500/10 rounded-lg">
              <ShieldCheck className="w-5 h-5 text-green-600" />
            </div>
            <h2 className="text-xl font-bold text-foreground">Keamanan & Autentikasi</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="p-8">
              <div className="flex items-center gap-4 mb-4">
                <ShieldCheck className="w-6 h-6 text-foreground" />
                <h3 className="text-lg font-bold text-foreground">RouteGuard</h3>
              </div>
              <p className="text-sm text-muted-foreground font-medium mb-4">
                Lindungi rute berdasarkan status autentikasi. Membungkus rute standar untuk memastikan privasi data.
              </p>
              <pre className="text-[11px] font-mono bg-muted p-4 rounded-xl text-foreground overflow-x-auto">
{`<RouteGuard>
  <AdminLayout>
    <Outlet />
  </AdminLayout>
</RouteGuard>`}
              </pre>
            </Card>

            <Card className="p-8">
              <div className="flex items-center gap-4 mb-4">
                <Database className="w-6 h-6 text-foreground" />
                <h3 className="text-lg font-bold text-foreground">Integrasi Firebase</h3>
              </div>
              <p className="text-sm text-muted-foreground font-medium mb-4">
                SDK Firebase yang sudah dikonfigurasi sebelumnya dengan Firestore dan Auth. Aturan keamanan dibuat otomatis melalui Blueprint.
              </p>
              <div className="flex gap-2">
                <div className="px-3 py-1 bg-muted rounded-full text-[10px] font-bold uppercase tracking-wider">Penyimpanan</div>
                <div className="px-3 py-1 bg-muted rounded-full text-[10px] font-bold uppercase tracking-wider">Auth</div>
                <div className="px-3 py-1 bg-muted rounded-full text-[10px] font-bold uppercase tracking-wider">Realtime</div>
              </div>
            </Card>

            <Card className="p-8">
              <div className="flex items-center gap-4 mb-4">
                <Terminal className="w-6 h-6 text-foreground" />
                <h3 className="text-lg font-bold text-foreground">Keamanan Parameter URL</h3>
              </div>
              <p className="text-sm text-muted-foreground font-medium mb-4">
                Pengidentifikasi sensitif dalam URL harus dienkripsi. Gunakan utilitas <code className="text-foreground font-bold">encryptParams</code> untuk menyembunyikan data mentah dari pengguna.
              </p>
              <div className="space-y-4">
                <pre className="text-[11px] font-mono bg-muted p-4 rounded-xl text-foreground overflow-x-auto">
{`// Contoh URL: /admin/orders?q=U2FsdGVkX1...
// Implementasi:
const cipher = encryptParams({ id: "order_123" });
navigation.navigate(\`/admin/orders?q=\${cipher}\`);`}
                </pre>
                <div className="p-4 bg-muted/50 rounded-xl border border-dashed border-border flex items-center justify-between">
                  <div>
                    <div className="text-[10px] font-bold uppercase text-muted-foreground mb-1">Tes Langsung</div>
                    <div className="text-sm font-medium text-foreground">Enkripsi: id="123"</div>
                  </div>
                  <Button 
                    variant="ghost" 
                    size="sm"
                    className="font-bold underline"
                    onClick={() => {
                        alert("Terenkripsi: " + encryptParams({ id: "123" }));
                    }}
                  >
                    Jalankan Tes
                  </Button>
                </div>
              </div>
            </Card>

            <Card className="p-8">
              <div className="flex items-center gap-4 mb-4">
                <BellRing className="w-6 h-6 text-foreground" />
                <h3 className="text-lg font-bold text-foreground">Notifikasi Push (FCM)</h3>
              </div>
              <p className="text-sm text-muted-foreground font-medium mb-4">
                Firebase Cloud Messaging terintegrasi untuk peringatan real-time. Pastikan <code className="text-foreground font-bold">NotificationObserver</code> aktif dalam layout.
              </p>
              <div className="space-y-4">
                <pre className="text-[11px] font-mono bg-muted p-4 rounded-xl text-foreground overflow-x-auto">
{`// Minta Izin & Ambil Token:
const token = await requestNotificationPermission();

// Observer menangani pesan lokal secara otomatis.`}
                </pre>
                <div className="flex gap-3">
                  <Button 
                    variant="primary" 
                    size="sm" 
                    className="flex-1 font-bold"
                    onClick={async () => {
                      const token = await requestNotificationPermission();
                      if (token) alert("Token dibuat: " + token.substring(0, 20) + "...");
                      else alert("Cek konsol untuk status izin");
                    }}
                  >
                    Ambil Token
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="flex-1 font-bold"
                    onClick={() => {
                      useUIStore.getState().setAlert("info", "Notifikasi tes diterima melalui Store UI!");
                    }}
                  >
                    Tes Push UI
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        </section>

        {/* Development Philosophy */}
        <Card className="p-10 border-l-4 border-primary">
          <div className="flex items-center gap-4 mb-6">
            <MessageSquare className="w-6 h-6 text-primary" />
            <h2 className="text-2xl font-bold text-foreground tracking-tight">Filosofi Pengembangan</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div>
              <h4 className="font-bold text-foreground mb-2">Codebase Modular</h4>
              <p className="text-muted-foreground text-sm font-medium leading-relaxed">
                Setiap fitur dalam **{BRAND_NAME}** harus modular. Hindari penggabungan logika yang ketat dengan rute. 
                Sebaliknya, bangun widget dan layanan terisolasi yang dapat disusun kemudian. 
              </p>
            </div>
            <div>
              <h4 className="font-bold text-foreground mb-2">Hierarki Desain</h4>
              <p className="text-muted-foreground text-sm font-medium leading-relaxed">
                Konsistensi adalah kunci. Gunakan variabel tailwind yang telah ditentukan sebelumnya untuk jarak dan warna. 
                **Komponen Atom {"->"} Widget Fungsional {"->"} Fitur Modular {"->"} Rute Tipis.**
              </p>
            </div>
          </div>
        </Card>
      </div>
    </AdminLayout>
  );
}

function TechCard({ icon: Icon, title, description, color, bg }: { icon: LucideIcon, title: string, description: string, color: string, bg: string }) {
  return (
    <Card className="p-6 transition-all hover:scale-[1.02] hover:shadow-xl hover:shadow-black/5 cursor-pointer">
      <div className={`w-12 h-12 ${bg} rounded-2xl flex items-center justify-center mb-5`}>
        <Icon className={`w-6 h-6 ${color}`} />
      </div>
      <h3 className="text-lg font-bold text-foreground mb-2 tracking-tight">{title}</h3>
      <p className="text-sm text-muted-foreground font-medium leading-relaxed">
        {description}
      </p>
    </Card>
  );
}

function ColorBox({ name, variable, text, border }: { name: string, variable: string, text: string, border?: boolean }) {
  return (
    <div className="space-y-3">
      <div 
        className={`h-16 w-full rounded-xl flex items-center justify-center text-[10px] font-bold uppercase tracking-widest ${border ? "border border-border" : ""}`}
        style={{ backgroundColor: variable, color: text }}
      >
        {name}
      </div>
      <div className="text-[11px] font-mono text-muted-foreground truncate">{variable}</div>
    </div>
  );
}

