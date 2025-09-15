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
import { Button } from "@/components/ui/button"

import type { Sale } from "@/lib/types"
import { businesses } from "@/lib/data"
import { DollarSign, Users, CreditCard, Activity, Package, PlusCircle, Pencil, Trash2 } from "lucide-react"

// --- Mock Data ---
// In a real app, this would come from your database
const business = businesses[0]; // Using "Restaurante Buen Sabor" as an example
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


export default function DashboardPage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-muted/40">
      <div className="flex flex-col sm:gap-4 sm:py-4 sm:pl-14">
        <main className="flex-1 items-start gap-4 p-4 sm:px-6 sm:py-0 md:gap-8">
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-headline">Panel de {business.name}</h1>
                        <p className="text-muted-foreground">Aquí tienes un resumen de la actividad de tu negocio.</p>
                    </div>
                </div>
                
                {/* Stats Cards */}
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">
                            Ingresos Totales
                        </CardTitle>
                        <DollarSign className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                        <div className="text-2xl font-bold">{formatCurrency(250300)}</div>
                        <p className="text-xs text-muted-foreground">
                            +20.1% desde el mes pasado
                        </p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Clientes Nuevos</CardTitle>
                        <Users className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                        <div className="text-2xl font-bold">+23</div>
                        <p className="text-xs text-muted-foreground">
                            +180.1% desde el mes pasado
                        </p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Ventas</CardTitle>
                        <CreditCard className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                        <div className="text-2xl font-bold">+52</div>
                        <p className="text-xs text-muted-foreground">
                            +19% desde el mes pasado
                        </p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Actividad</CardTitle>
                        <Activity className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                        <div className="text-2xl font-bold">+573</div>
                        <p className="text-xs text-muted-foreground">
                            +201 desde la semana pasada
                        </p>
                        </CardContent>
                    </Card>
                </div>
                
                <div className="grid gap-6 md:grid-cols-2">
                    {/* Recent Sales Table */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Ventas Recientes</CardTitle>
                            <CardDescription>
                                Un listado de las ventas más recientes.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                             <Table>
                                <TableHeader>
                                    <TableRow>
                                    <TableHead>Cliente</TableHead>
                                    <TableHead>Producto</TableHead>
                                    <TableHead>Estado</TableHead>
                                    <TableHead className="text-right">Monto</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {sales.map(sale => (
                                        <TableRow key={sale.id}>
                                            <TableCell>{sale.customer}</TableCell>
                                            <TableCell>{sale.product}</TableCell>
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

                    {/* Product Management Table */}
                    <Card>
                         <CardHeader className="flex flex-row items-center justify-between">
                            <div>
                                <CardTitle>Gestión de Productos</CardTitle>
                                <CardDescription>
                                    Administra el inventario de tus productos.
                                </CardDescription>
                            </div>
                            <Button size="sm" variant="outline">
                                <PlusCircle className="h-4 w-4 mr-2"/>
                                Agregar Producto
                            </Button>
                        </CardHeader>
                        <CardContent>
                             <Table>
                                <TableHeader>
                                    <TableRow>
                                    <TableHead>Producto</TableHead>
                                    <TableHead>Stock</TableHead>
                                    <TableHead className="text-right">Acciones</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {business.products?.map(product => (
                                        <TableRow key={product.id}>
                                            <TableCell className="font-medium">{product.name}</TableCell>
                                            <TableCell>
                                                <Badge variant={product.stock && product.stock > 10 ? 'default' : 'secondary'}>
                                                    {product.stock ?? 0} en stock
                                                </Badge>
                                            </TableCell>
                                            <TableCell className="text-right space-x-2">
                                                <Button variant="ghost" size="icon">
                                                    <Pencil className="h-4 w-4"/>
                                                </Button>
                                                <Button variant="ghost" size="icon">
                                                    <Trash2 className="h-4 w-4 text-destructive"/>
                                                </Button>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </main>
      </div>
    </div>
  )
}
