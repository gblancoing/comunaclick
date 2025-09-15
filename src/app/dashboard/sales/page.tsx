
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import type { Sale } from "@/lib/types"
import { CreditCard } from "lucide-react"

// --- Mock Data ---
const sales: Sale[] = [
  { id: '1', product: 'Lomo Saltado', customer: 'Ana Paredes', date: '2024-05-20', amount: 12500, status: 'completado' },
  { id: '2', product: 'Ceviche Mixto', customer: 'Mario Gomez', date: '2024-05-20', amount: 14000, status: 'completado' },
  { id: '3', product: 'Pastel de Choclo', customer: 'Lucía Fernández', date: '2024-05-19', amount: 10900, status: 'completado' },
  { id: '4', product: 'Lomo Saltado', customer: 'Carlos Diaz', date: '2024-05-19', amount: 12500, status: 'pendiente' },
  { id: '5', product: 'Ceviche Mixto', customer: 'Sofia Soto', date: '2024-05-18', amount: 14000, status: 'cancelado' },
];

const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP' }).format(amount);
}

const getStatusVariant = (status: Sale['status']) => {
    switch (status) {
        case 'completado': return 'default';
        case 'pendiente': return 'secondary';
        case 'cancelado': return 'destructive';
    }
}
// --- End Mock Data ---


export default function SalesPage() {
  return (
    <div className="space-y-6">
        <Card>
            <CardHeader>
                <CardTitle className="text-2xl font-headline flex items-center">
                    <CreditCard className="mr-3" />
                    Historial de Ventas
                </CardTitle>
                <CardDescription>
                    Un listado de todas las ventas realizadas a través de la plataforma.
                </CardDescription>
            </CardHeader>
            <CardContent>
                 <Table>
                    <TableHeader>
                        <TableRow>
                        <TableHead>Cliente</TableHead>
                        <TableHead className="hidden sm:table-cell">Producto</TableHead>
                        <TableHead className="hidden sm:table-cell">Fecha</TableHead>
                        <TableHead>Estado</TableHead>
                        <TableHead className="text-right">Monto</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {sales.map(sale => (
                            <TableRow key={sale.id}>
                                <TableCell>
                                    <div className="font-medium">{sale.customer}</div>
                                    <div className="text-sm text-muted-foreground sm:hidden">{sale.product} - {sale.date}</div>
                                </TableCell>
                                <TableCell className="hidden sm:table-cell">{sale.product}</TableCell>
                                <TableCell className="hidden sm:table-cell">{sale.date}</TableCell>
                                <TableCell>
                                    <Badge variant={getStatusVariant(sale.status)} className="capitalize">{sale.status}</Badge>
                                </TableCell>
                                <TableCell className="text-right">{formatCurrency(sale.amount)}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    </div>
  )
}
