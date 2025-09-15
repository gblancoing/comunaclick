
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
import type { Appointment } from "@/lib/types"
import { ClipboardList, MoreVertical } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"


// --- Mock Data ---
const appointments: Appointment[] = [
  { id: '1', service: 'Corte de Dama', customer: 'Isabel Torres', date: '2024-05-25', time: '11:00', status: 'confirmada', amount: 25000 },
  { id: '2', service: 'Corte de Varón', customer: 'Roberto Jimenez', date: '2024-05-25', time: '12:30', status: 'confirmada', amount: 15000 },
  { id: '3', service: 'Coloración Completa', customer: 'Carla Nuñez', date: '2024-05-26', time: '15:00', status: 'pendiente', amount: 45000 },
  { id: '4', service: 'Corte de Dama', customer: 'Ana Paredes', date: '2024-05-24', time: '10:00', status: 'completada', amount: 25000 },
  { id: '5', service: 'Corte de Varón', customer: 'Mario Gomez', date: '2024-05-23', time: '18:00', status: 'cancelada', amount: 15000 },
];

const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP' }).format(amount);
}

const getStatusVariant = (status: Appointment['status']) => {
    switch (status) {
        case 'confirmada': return 'default';
        case 'completada': return 'secondary';
        case 'pendiente': return 'outline';
        case 'cancelada': return 'destructive';
    }
}
// --- End Mock Data ---


export default function AppointmentsPage() {
  return (
    <div className="space-y-6">
        <Card>
            <CardHeader>
                <CardTitle className="text-2xl font-headline flex items-center">
                    <ClipboardList className="mr-3" />
                    Gestión de Citas
                </CardTitle>
                <CardDescription>
                    Revisa y administra todas las citas agendadas para tu negocio.
                </CardDescription>
            </CardHeader>
            <CardContent>
                 <Table>
                    <TableHeader>
                        <TableRow>
                        <TableHead>Cliente</TableHead>
                        <TableHead className="hidden md:table-cell">Servicio</TableHead>
                        <TableHead className="hidden sm:table-cell">Fecha y Hora</TableHead>
                        <TableHead>Estado</TableHead>
                        <TableHead className="text-right">Acciones</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {appointments.map(appt => (
                            <TableRow key={appt.id}>
                                <TableCell>
                                    <div className="font-medium">{appt.customer}</div>
                                    <div className="text-sm text-muted-foreground sm:hidden">{appt.date} - {appt.time}</div>
                                </TableCell>
                                <TableCell className="hidden md:table-cell">{appt.service}</TableCell>
                                <TableCell className="hidden sm:table-cell">{appt.date} <span className="text-muted-foreground">{appt.time}</span></TableCell>
                                <TableCell>
                                    <Badge variant={getStatusVariant(appt.status)} className="capitalize">{appt.status}</Badge>
                                </TableCell>
                                <TableCell className="text-right">
                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                        <Button aria-haspopup="true" size="icon" variant="ghost">
                                            <MoreVertical className="h-4 w-4" />
                                            <span className="sr-only">Toggle menu</span>
                                        </Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent align="end">
                                            <DropdownMenuItem>Confirmar</DropdownMenuItem>
                                            <DropdownMenuItem>Marcar como completada</DropdownMenuItem>
                                            <DropdownMenuItem>Cancelar Cita</DropdownMenuItem>
                                        </DropdownMenuContent>
                                    </DropdownMenu>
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
