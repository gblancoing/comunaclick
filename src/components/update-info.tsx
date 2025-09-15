"use client";

import { useFormState } from 'react-dom';
import { handleStoreInfoUpdate } from '@/app/actions';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { useEffect, useRef } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Wand2 } from 'lucide-react';

const initialState = {
  message: '',
  success: false,
};

function SubmitButton() {
    // This component is not needed for useFormStatus, but if you have complex submit logic, it's useful.
    // For now, a simple button suffices.
    return (
      <Button type="submit" className="w-full">
        <Wand2 className="mr-2 h-4 w-4" />
        Actualizar con IA
      </Button>
    );
}


export function UpdateInfo({ storeName, storeUrl }: { storeName: string; storeUrl: string }) {
  const [state, formAction] = useFormState(handleStoreInfoUpdate, initialState);
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.message) {
      toast({
        title: state.success ? 'Proceso completado' : 'Error',
        description: state.message,
        variant: state.success ? 'default' : 'destructive',
      });
      if(state.success) {
        formRef.current?.reset();
      }
    }
  }, [state, toast]);

  return (
    <Card className="bg-background/50">
      <CardHeader>
        <CardTitle className="font-headline text-lg flex items-center"><Wand2 className="mr-2 text-primary"/> Herramienta IA</CardTitle>
        <CardDescription>
          Actualiza la información de este negocio usando su sitio web.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form ref={formRef} action={formAction} className="space-y-4">
          <input type="hidden" name="storeName" value={storeName} />
          <div className="space-y-2">
            <Label htmlFor="storeUrl">Sitio Web del Negocio</Label>
            <Input id="storeUrl" name="storeUrl" defaultValue={storeUrl} required/>
          </div>
          <div className="space-y-2">
            <Label htmlFor="infoType">Información a actualizar</Label>
            <Input id="infoType" name="infoType" placeholder="Ej: horario, ofertas, productos" required/>
          </div>
          <SubmitButton />
          {/* <p aria-live="polite" className="sr-only" role="status">{state?.message}</p> */}
        </form>
      </CardContent>
    </Card>
  );
}
