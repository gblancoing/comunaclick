
'use client';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Calendar as CalendarIcon, Clock } from "lucide-react"
import { Calendar } from "@/components/ui/calendar"
import { useState } from "react"
import { format } from "date-fns"
import { es } from "date-fns/locale"

// --- Mock Data ---
// In a real app, this would be fetched based on the selected date
const dailyAppointments = [
    { time: '11:00', customer: 'Isabel Torres', service: 'Corte de Dama' },
    { time: '12:30', customer: 'Roberto Jimenez', service: 'Corte de Varón' },
];
// --- End Mock Data ---


export default function CalendarPage() {
    const [date, setDate] = useState<Date | undefined>(new Date())

    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle className="text-2xl font-headline flex items-center">
                        <CalendarIcon className="mr-3" />
                        Calendario de Citas
                    </CardTitle>
                    <CardDescription>
                        Visualiza tu agenda y los detalles de las citas para cada día.
                    </CardDescription>
                </CardHeader>
                <CardContent className="grid md:grid-cols-2 gap-8">
                   <div className="flex justify-center">
                     <Calendar
                        mode="single"
                        selected={date}
                        onSelect={setDate}
                        className="rounded-md border"
                        locale={es}
                    />
                   </div>
                   <div>
                        <h3 className="font-headline text-lg mb-4">
                           Citas para el {date ? format(date, "d 'de' MMMM, yyyy", { locale: es }) : '...'}
                        </h3>
                        <div className="space-y-4">
                           {dailyAppointments.map(appt => (
                                <Card key={appt.time} className="bg-muted/50">
                                    <CardContent className="p-4 flex items-start justify-between">
                                       <div>
                                         <p className="font-semibold">{appt.customer}</p>
                                         <p className="text-sm text-muted-foreground">{appt.service}</p>
                                       </div>
                                       <div className="flex items-center text-sm font-medium text-primary shrink-0">
                                            <Clock className="w-4 h-4 mr-2"/>
                                            {appt.time}
                                       </div>
                                    </CardContent>
                                </Card>
                           ))}
                           {dailyAppointments.length === 0 && (
                            <div className="text-center py-8 border-2 border-dashed rounded-md">
                                <p className="text-muted-foreground">No hay citas para este día.</p>
                            </div>
                           )}
                        </div>
                   </div>
                </CardContent>
            </Card>
        </div>
    )
}
