import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function RegisterBusinessPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <Card className="max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle className="font-headline text-3xl">Registra tu Negocio</CardTitle>
          <CardDescription>
            Completa el siguiente formulario para que tu negocio aparezca en ComunaClick.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="business-name">Nombre del Negocio</Label>
              <Input id="business-name" placeholder="Ej: Restaurante Buen Sabor" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Descripción</Label>
              <Textarea id="description" placeholder="Describe tu negocio, qué lo hace especial..." />
            </div>
            <div className="space-y-2">
              <Label htmlFor="address">Dirección</Label>
              <Input id="address" placeholder="Ej: Av. Principal 123, Vitacura" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Teléfono de Contacto</Label>
              <Input id="phone" type="tel" placeholder="+56912345678" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email de Contacto</Label>
              <Input id="email" type="email" placeholder="contacto@tu-negocio.cl" />
            </div>
            <Button type="submit" size="lg" className="w-full">
              Enviar Registro
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
