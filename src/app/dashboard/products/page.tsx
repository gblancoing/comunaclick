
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
import { businesses } from "@/lib/data"
import { PlusCircle, Pencil, Trash2, Package } from "lucide-react"

// --- Mock Data ---
const business = businesses[0]; // Using "Restaurante Buen Sabor" as an example
// --- End Mock Data ---


export default function ProductsPage() {
  return (
    <div className="space-y-6">
       <Card>
           <CardHeader className="flex flex-row items-center justify-between">
              <div>
                  <CardTitle className="text-2xl font-headline flex items-center">
                    <Package className="mr-3"/>
                    Gestión de Productos
                  </CardTitle>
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
                      <TableHead>Precio</TableHead>
                      <TableHead>Stock</TableHead>
                      <TableHead className="text-right">Acciones</TableHead>
                      </TableRow>
                  </TableHeader>
                  <TableBody>
                      {business.products?.map(product => (
                          <TableRow key={product.id}>
                              <TableCell className="font-medium">{product.name}</TableCell>
                              <TableCell>
                                {new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP' }).format(product.price)}
                              </TableCell>
                              <TableCell>
                                  <Badge variant={product.stock && product.stock > 10 ? 'default' : 'secondary'}>
                                      {product.stock ?? 0} en stock
                                  </Badge>
                              </TableCell>
                              <TableCell className="text-right space-x-2">
                                  <Button variant="ghost" size="icon">
                                      <Pencil className="h-4 w-4"/>
                                      <span className="sr-only">Editar</span>
                                  </Button>
                                  <Button variant="ghost" size="icon">
                                      <Trash2 className="h-4 w-4 text-destructive"/>
                                       <span className="sr-only">Eliminar</span>
                                  </Button>
                              </TableCell>
                          </TableRow>
                      ))}
                  </TableBody>
              </Table>
          </CardContent>
      </Card>
    </div>
  )
}
