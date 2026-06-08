import { useCustomerStore } from "../store";
import { Card, CardHeader, CardTitle, CardContent } from "~/components/shared/components/Card";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "~/components/ui/table";
import { Badge } from "~/components/ui/badge";
import { Button } from "~/components/shared/components/Button";

export function CustomerList() {
  const { customers } = useCustomerStore();

  return (
    <Card className="overflow-hidden p-0">
      <CardHeader className="p-8 pb-0">
        <CardTitle>Direktori Pelanggan</CardTitle>
      </CardHeader>
      
      <CardContent className="p-0">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent border-border italic">
              <TableHead className="pl-8 text-muted-foreground font-normal">Nama</TableHead>
              <TableHead className="text-muted-foreground font-normal">Email</TableHead>
              <TableHead className="text-muted-foreground font-normal">Status</TableHead>
              <TableHead className="pr-8 text-right text-muted-foreground font-normal">Aksi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {customers.length === 0 ? (
              <TableRow>
                <TableCell colSpan={4} className="py-12 text-center text-muted-foreground text-sm font-medium">
                  Tidak ada pelanggan ditemukan. Mulailah dengan menambahkan satu.
                </TableCell>
              </TableRow>
            ) : (
              customers.map((c) => (
                <TableRow key={c.id} className="group border-border">
                  <TableCell className="pl-8 py-4 font-bold">{c.name}</TableCell>
                  <TableCell className="py-4 text-muted-foreground">{c.email}</TableCell>
                  <TableCell className="py-4">
                    <Badge variant="secondary" className="bg-green-500/10 text-green-600 border-none rounded-full text-[10px] font-bold uppercase tracking-wider px-3">
                      Aktif
                    </Badge>
                  </TableCell>
                  <TableCell className="pr-8 py-4 text-right">
                    <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground font-bold text-xs uppercase tracking-widest">
                      Edit
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
