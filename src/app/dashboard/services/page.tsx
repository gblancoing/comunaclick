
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
import { Button } from "@/components/ui/button"
import { businesses } from "@/lib/data"
import { PlusCircle, Pencil, Trash2, Settings, Clock } from "lucide-react"

// --- Mock Data ---
const business = businesses.find(b => b.category === 'hairdresser');
// --- End Mock Data ---


export default function ServicesPage() {
  return (
    <div className="space-y-6">
       <Card>
           <CardHeader className="flex flex-row items-center justify-between">
              <div>
                  <CardTitle className="text-2xl font-headline flex items-center">
                    <Settings className="mr-3"/>
                    Gestión de Servicios
                  </CardTitle>
                  <CardDescription>
                      Administra los servicios que ofreces a tus clientes.
                  </CardDescription>
              </div>
              <Button size="sm" variant="outline">
                  <PlusCircle className="h-4 w-4 mr-2"/>
                  Agregar Servicio
              </Button>
          </CardHeader>
          <CardContent>
               <Table>
                  <TableHeader>
                      <TableRow>
                      <TableHead>Servicio</TableHead>
                      <TableHead>Descripción</TableHead>
                      <TableHead>Duración</TableHead>
                      <TableHead>Precio</TableHead>
                      <TableHead className="text-right">Acciones</TableHead>
                      </TableRow>
                  </TableHeader>
                  <TableBody>
                      {business?.services?.map(service => (
                          <TableRow key={service.id}>
                              <TableCell className="font-medium">{service.name}</TableCell>
                               <TableCell className="text-muted-foreground">{service.description}</TableCell>
                              <TableCell>
                                <div className="flex items-center">
                                  <Clock className="h-4 w-4 mr-2 text-muted-foreground"/>
                                  {service.duration} min
                                </div>
                              </TableCell>
                              <TableCell>
                                {new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP' }).format(service.price)}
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
