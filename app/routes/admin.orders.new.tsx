import { AdminLayout } from "~/components/shared/layouts/AdminLayout";
import { Card } from "~/components/shared/components/Card";
import { Button } from "~/components/shared/components/Button";
import { Input } from "~/components/ui/input";
import { Upload, User, Phone, Mail, MapPin } from "lucide-react";

export default function CreateOrder() {
  return (
    <AdminLayout>
      <div className="max-w-5xl mx-auto space-y-8">
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2 tracking-tight">Buat pesanan baru</h1>
          <p className="text-sm text-muted-foreground font-medium">Silakan isi semua detail pesanan baru Anda</p>
        </div>

        {/* Steps Progress (Simplified for demo) */}
        <div className="flex items-center justify-between px-4">
          {["Informasi Pelanggan", "Detail pesanan", "Informasi Tambahan", "Status Pesanan", "Publikasikan"].map((step, i) => (
            <div key={step} className="flex flex-col items-center gap-2 group cursor-pointer">
              <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                i === 0 ? "bg-primary border-primary" : "border-border group-hover:border-primary/50"
              }`}>
                {i === 0 && <div className="w-1.5 h-1.5 bg-background rounded-full" />}
              </div>
              <span className={`text-[11px] font-bold transition-colors ${
                i === 0 ? "text-primary" : "text-muted-foreground group-hover:text-primary/50"
              }`}>{step}</span>
            </div>
          ))}
          {/* Connecting Line (Absolute positioned in real impl) */}
        </div>

        <Card className="p-10 border-dashed border-2 border-border/60 bg-transparent">
          <div className="flex flex-col items-center text-center py-12">
            <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mb-6">
              <Upload className="w-8 h-8 text-primary" />
            </div>
            <p className="text-sm font-bold text-foreground mb-1">Tarik & lepas atau <span className="text-primary hover:underline cursor-pointer">pilih file</span> untuk diunggah</p>
            <p className="text-xs text-muted-foreground">Format yang didukung: JPG, PNG, PDF (Maks 5MB)</p>
          </div>
        </Card>

        <section className="space-y-6">
          <div className="flex items-center gap-2 text-foreground font-bold">
            <User className="w-4 h-4" />
            <h3>Nama Pelanggan</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Nama Depan</label>
              <Input placeholder="Ketik nama depan.." className="h-12 rounded-xl" />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Nama Belakang</label>
              <Input placeholder="Ketik nama belakang.." className="h-12 rounded-xl" />
            </div>
          </div>
        </section>

        <section className="space-y-6">
          <div className="flex items-center gap-2 text-foreground font-bold">
            <Mail className="w-4 h-4" />
            <h3>Informasi Kontak</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Alamat email</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input placeholder="Ketik email.." className="h-12 pl-11 rounded-xl" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Nomor telepon</label>
              <div className="relative">
                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input placeholder="Ketik telepon.." className="h-12 pl-11 rounded-xl" />
              </div>
            </div>
          </div>
        </section>

        <section className="space-y-6">
          <div className="flex items-center gap-2 text-foreground font-bold">
            <MapPin className="w-4 h-4" />
            <h3>Alamat Penagihan</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Alamat jalan</label>
              <Input placeholder="Ketik alamat jalan.." className="h-12 rounded-xl" />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Kota</label>
              <Input placeholder="Ketik kota.." className="h-12 rounded-xl" />
            </div>
          </div>
        </section>

        <div className="flex items-center justify-end gap-4 pt-6">
          <Button variant="outline" className="px-8 h-12 rounded-xl font-bold">Batal</Button>
          <Button className="px-10 h-12 rounded-xl font-bold">Tahap Selanjutnya</Button>
        </div>
      </div>
    </AdminLayout>
  );
}
