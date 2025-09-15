import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Building, FileText, MapPin, Phone, Mail, Fingerprint, Send, Briefcase } from "lucide-react";

export default function RegisterBusinessPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <Card className="max-w-4xl mx-auto shadow-lg">
        <CardHeader className="text-center">
          <CardTitle className="font-headline text-3xl md:text-4xl">Registra tu Negocio</CardTitle>
          <CardDescription>
            Únete a ComunaClick y conecta con miles de clientes en tu comuna.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form className="space-y-8">
            {/* Business Information */}
            <div className="space-y-6">
              <h3 className="text-lg font-semibold font-headline border-b pb-2">Información del Negocio</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="business-name">Nombre del Negocio</Label>
                  <div className="relative">
                    <Building className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input id="business-name" placeholder="Ej: Restaurante Buen Sabor" className="pl-10" />
                  </div>
                </div>
                 <div className="space-y-2">
                  <Label htmlFor="business-type">Su empresa ofrece</Label>
                   <div className="relative">
                     <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground z-10" />
                    <Select required>
                      <SelectTrigger id="business-type" className="pl-10">
                        <SelectValue placeholder="Seleccione una opción" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="service">Servicios</SelectItem>
                        <SelectItem value="product">Comercial de productos</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="business-rut">RUT de la Empresa o Representante</Label>
                  <div className="relative">
                    <Fingerprint className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input id="business-rut" placeholder="Ej: 76.123.456-7" className="pl-10" />
                  </div>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Descripción</Label>
                 <div className="relative">
                    <FileText className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Textarea id="description" placeholder="Describe tu negocio, qué lo hace especial, tus productos o servicios estrella..." className="pl-10" rows={4} />
                </div>
              </div>
               <div className="space-y-2">
                <Label htmlFor="address">Dirección</Label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input id="address" placeholder="Ej: Av. Principal 123, Vitacura" className="pl-10" />
                </div>
              </div>
            </div>

            {/* Contact Information */}
            <div className="space-y-6">
              <h3 className="text-lg font-semibold font-headline border-b pb-2">Información de Contacto</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="phone">Teléfono de Contacto</Label>
                   <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input id="phone" type="tel" placeholder="+56 9 1234 5678" className="pl-10" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email de Contacto</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input id="email" type="email" placeholder="contacto@tu-negocio.cl" className="pl-10" />
                  </div>
                </div>
              </div>
            </div>
            
            <div className="pt-6">
              <Button type="submit" size="lg" className="w-full text-lg">
                <Send className="mr-2 h-5 w-5" />
                Enviar Registro
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
