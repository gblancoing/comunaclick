"use client";

import * as React from "react";
import { add, format } from "date-fns";
import { es } from "date-fns/locale";
import { Calendar as CalendarIcon, CheckCircle, Clock, Loader2, Send, User, AtSign, Calendar as CalendarIconSolid } from "lucide-react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { cn } from "@/lib/utils";
import { getAvailableSlots, bookAppointment } from "@/ai/flows/appointment-booking";
import type { Business } from "@/lib/types";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { useToast } from "@/hooks/use-toast";
import { Skeleton } from "./ui/skeleton";

type AppointmentSchedulerProps = {
  business: Business;
};

const professionals = ["Juan Pérez", "María González", "Cualquiera disponible"];

const FormSchema = z.object({
  professional: z.string({
    required_error: "Por favor selecciona un profesional.",
  }),
  service: z.string({
    required_error: "Por favor selecciona un servicio.",
  }),
  date: z.date({
    required_error: "Por favor selecciona una fecha.",
  }),
});

type FormValues = z.infer<typeof FormSchema>;

export function AppointmentScheduler({ business }: AppointmentSchedulerProps) {
  const { toast } = useToast();
  const [step, setStep] = React.useState<"details" | "time" | "confirm" | "booked">("details");
  const [availableSlots, setAvailableSlots] = React.useState<string[]>([]);
  const [isLoadingSlots, setIsLoadingSlots] = React.useState(false);
  const [selectedTime, setSelectedTime] = React.useState<string | null>(null);
  const [isBooking, setIsBooking] = React.useState(false);
  const [bookingDetails, setBookingDetails] = React.useState<any>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      professional: "Cualquiera disponible",
      service: business.services?.[0]?.id,
    }
  });
  const { professional, service, date } = form.watch();

  const handleDateSelect = async (selectedDate: Date | undefined) => {
      if(!selectedDate || !professional || !service) return;
      form.setValue("date", selectedDate);
      setIsLoadingSlots(true);
      setAvailableSlots([]);
      try {
        const slots = await getAvailableSlots(format(selectedDate, "yyyy-MM-dd"), professional, service);
        setAvailableSlots(slots);
      } catch (error) {
        toast({
          title: "Error",
          description: "No se pudieron cargar los horarios. Inténtalo de nuevo.",
          variant: "destructive",
        });
      } finally {
        setIsLoadingSlots(false);
      }
  }

  function onDetailsSubmit(data: FormValues) {
    if (availableSlots.length > 0) {
      setStep("time");
    } else {
      toast({
        title: "Sin horarios",
        description: "No hay horarios disponibles para la fecha seleccionada. Por favor, elige otra fecha.",
        variant: "destructive",
      });
    }
  }

  const handleTimeSelect = (time: string) => {
    setSelectedTime(time);
    setStep("confirm");
  };
  
  const handleBooking = async (customerDetails: {name: string, email: string}) => {
    setIsBooking(true);
    try {
        const selectedService = business.services?.find(s => s.id === service);
        if (!date || !selectedTime || !selectedService) {
            throw new Error("Faltan detalles para la reserva.");
        }

        const result = await bookAppointment({
            businessName: business.name,
            service: selectedService.name,
            professional,
            date: format(date, 'yyyy-MM-dd'),
            time: selectedTime,
            customer: customerDetails,
        });

        if (result.success) {
            setBookingDetails(result);
            setStep("booked");
        } else {
            throw new Error(result.confirmationMessage || "No se pudo completar la reserva.");
        }

    } catch (error: any) {
        toast({
            title: "Error en la reserva",
            description: error.message || "Ocurrió un error inesperado.",
            variant: "destructive"
        });
    } finally {
        setIsBooking(false);
    }
  };

  const resetFlow = () => {
    form.reset();
    setStep("details");
    setAvailableSlots([]);
    setSelectedTime(null);
    setBookingDetails(null);
  }

  const ConfirmationFormSchema = z.object({
    name: z.string().min(2, "El nombre es muy corto."),
    email: z.string().email("El correo no es válido."),
  });
  const confirmationForm = useForm<z.infer<typeof ConfirmationFormSchema>>({
    resolver: zodResolver(ConfirmationFormSchema),
    defaultValues: { name: "", email: "" },
  });


  const renderStep = () => {
    switch (step) {
      case "details":
        return (
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onDetailsSubmit)} className="space-y-4">
              <CardHeader>
                <CardTitle className="font-headline text-xl flex items-center"><CalendarIconSolid className="mr-2 text-primary" /> Agendar una Cita</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <FormField
                  control={form.control}
                  name="professional"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Peluquero/a</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger><SelectValue placeholder="Selecciona un profesional" /></SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {professionals.map(p => <SelectItem key={p} value={p}>{p}</SelectItem>)}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="service"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Servicio</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger><SelectValue placeholder="Selecciona un servicio" /></SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {business.services?.map(s => <SelectItem key={s.id} value={s.id}>{s.name}</SelectItem>)}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <FormField
                  control={form.control}
                  name="date"
                  render={({ field }) => (
                    <FormItem className="flex flex-col">
                      <FormLabel>Fecha</FormLabel>
                      <Popover>
                        <PopoverTrigger asChild>
                          <FormControl>
                            <Button
                              variant={"outline"}
                              className={cn("pl-3 text-left font-normal", !field.value && "text-muted-foreground")}
                            >
                              {field.value ? format(field.value, "PPP", { locale: es }) : <span>Elige una fecha</span>}
                              <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                            </Button>
                          </FormControl>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                          <Calendar
                            mode="single"
                            selected={field.value}
                            onSelect={handleDateSelect}
                            disabled={(date) => date < new Date(new Date().setDate(new Date().getDate() - 1)) || date > add(new Date(), {months: 2})}
                            initialFocus
                          />
                        </PopoverContent>
                      </Popover>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {date && (
                    <div>
                        <h4 className="text-sm font-medium mb-2">Horarios Disponibles</h4>
                        {isLoadingSlots ? (
                            <div className="grid grid-cols-4 gap-2">
                                {[...Array(8)].map((_, i) => <Skeleton key={i} className="h-9 w-full" />)}
                            </div>
                        ) : availableSlots.length > 0 ? (
                           <div className="grid grid-cols-4 gap-2">
                                {availableSlots.map(slot => (
                                    <Button key={slot} variant="outline" size="sm" onClick={() => { setStep("time"); handleTimeSelect(slot); }} >
                                        {slot}
                                    </Button>
                                ))}
                            </div>
                        ) : (
                            <p className="text-sm text-muted-foreground text-center bg-muted/50 p-3 rounded-md">
                                No hay horarios disponibles para este día.
                            </p>
                        )}
                    </div>
                )}
              </CardContent>
            </form>
          </Form>
        );
      case "time":
        return (
             <CardContent>
                <Button variant="ghost" size="sm" onClick={() => setStep("details")} className="mb-4">← Volver a detalles</Button>
                <h4 className="font-semibold mb-2">Elige un horario para el {format(date, "d 'de' MMMM", { locale: es })}</h4>
                 {isLoadingSlots ? (
                    <div className="grid grid-cols-4 gap-2">
                        {[...Array(8)].map((_, i) => <Skeleton key={i} className="h-9 w-full" />)}
                    </div>
                ) : availableSlots.length > 0 ? (
                    <div className="grid grid-cols-4 gap-2">
                        {availableSlots.map((time) => (
                            <Button key={time} variant="outline" onClick={() => handleTimeSelect(time)}>
                                {time}
                            </Button>
                        ))}
                    </div>
                ) : (
                    <p className="text-sm text-muted-foreground">No hay horarios disponibles.</p>
                )}
            </CardContent>
        );
       case "confirm":
        const selectedService = business.services?.find(s => s.id === service);
        return (
            <>
            <CardHeader>
                <CardTitle className="font-headline text-xl">Confirma tu Cita</CardTitle>
                <CardDescription>Revisa los detalles y completa tu información.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                 <div className="bg-muted/50 p-4 rounded-lg space-y-2 text-sm">
                    <p><strong>Servicio:</strong> {selectedService?.name}</p>
                    <p><strong>Profesional:</strong> {professional}</p>
                    <p><strong>Fecha:</strong> {date && format(date, "EEEE d 'de' MMMM", { locale: es })}</p>
                    <p><strong>Hora:</strong> {selectedTime}</p>
                 </div>
                 <Form {...confirmationForm}>
                    <form onSubmit={confirmationForm.handleSubmit(handleBooking)} className="space-y-4">
                        <FormField control={confirmationForm.control} name="name" render={({ field }) => (
                            <FormItem>
                                <FormLabel>Nombre Completo</FormLabel>
                                <FormControl>
                                    <div className="relative"><User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" /><Input placeholder="Tu nombre" {...field} className="pl-10" /></div>
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}/>
                        <FormField control={confirmationForm.control} name="email" render={({ field }) => (
                            <FormItem>
                                <FormLabel>Email</FormLabel>
                                <FormControl>
                                   <div className="relative"><AtSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" /><Input type="email" placeholder="tu@correo.com" {...field} className="pl-10" /></div>
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}/>
                        <Button type="submit" disabled={isBooking} className="w-full">
                            {isBooking ? <Loader2 className="animate-spin" /> : <><Send className="mr-2"/>Confirmar Cita</>}
                        </Button>
                    </form>
                 </Form>
            </CardContent>
            <CardFooter>
                 <Button variant="ghost" size="sm" onClick={() => setStep("details")} className="w-full">← Cambiar selección</Button>
            </CardFooter>
            </>
        )
      case "booked":
        const bookedService = business.services?.find(s => s.id === service);
        return (
            <>
                <CardHeader className="items-center text-center">
                    <CheckCircle className="w-16 h-16 text-green-500 mb-2"/>
                    <CardTitle className="font-headline text-2xl">¡Cita Agendada!</CardTitle>
                    <CardDescription>{bookingDetails?.confirmationMessage}</CardDescription>
                </CardHeader>
                <CardContent className="text-sm text-center bg-muted/50 p-4 rounded-lg m-6 mt-0">
                     <p>Recibirás un correo de confirmación en breve.</p>
                     <p className="font-semibold mt-2">ID de Reserva: {bookingDetails?.bookingId}</p>
                </CardContent>
                <CardFooter className="flex-col gap-2">
                    <Button onClick={resetFlow} className="w-full">Agendar otra cita</Button>
                    <Button variant="outline" asChild className="w-full"><a href="/">Volver al inicio</a></Button>
                </CardFooter>
            </>
        )
    }
  };

  return (
    <Card className="w-full max-w-sm">
      {renderStep()}
    </Card>
  );
}
