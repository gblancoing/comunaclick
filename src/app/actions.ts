"use server";
import { updateStoreInfo, UpdateStoreInfoInput } from '@/ai/flows/real-time-info-integration';
import type { CartItem } from '@/lib/types';
import { MercadoPagoConfig, Preference } from 'mercadopago';
import { z } from 'zod';

const formSchema = z.object({
  storeName: z.string().min(1, 'Store name is required'),
  storeUrl: z.string().url('Please enter a valid URL'),
  infoType: z.string().min(1, 'Information type is required'),
});


export async function handleStoreInfoUpdate(prevState: any, formData: FormData) {
  try {
    const rawFormData = {
        storeName: formData.get('storeName'),
        storeUrl: formData.get('storeUrl'),
        infoType: formData.get('infoType'),
    };

    const parsed = formSchema.safeParse(rawFormData);
    if (!parsed.success) {
      return { success: false, message: parsed.error.errors.map(e => e.message).join(', ') };
    }

    const result = await updateStoreInfo(parsed.data);
    return { success: true, message: `Estado de actualización: ${result.updateStatus}` };
  } catch (error) {
    console.error(error);
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred.';
    return { success: false, message: `Ocurrió un error al actualizar: ${errorMessage}` };
  }
}

export async function checkout(items: CartItem[]): Promise<{id: string, url: string} | { error: string }> {
  const accessToken = process.env.MERCADOPAGO_ACCESS_TOKEN;

  if (!accessToken) {
    console.error("Mercado Pago access token is not configured.");
    return { error: "La configuración de pago no está completa. Contacta al administrador." };
  }

  const client = new MercadoPagoConfig({ accessToken });
  const preference = new Preference(client);
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:9002';

  try {
    const result = await preference.create({
      body: {
        items: items.map(item => ({
          id: item.id,
          title: item.name,
          quantity: 1, // Asumimos cantidad 1 por ahora
          unit_price: item.price,
          description: item.businessName,
          picture_url: `https://picsum.photos/seed/${item.imageId}/120/120` // Imagen de ejemplo
        })),
        back_urls: {
          success: `${baseUrl}/payment-success`,
          failure: `${baseUrl}/payment-failure`,
          pending: `${baseUrl}/payment-pending`,
        },
        auto_return: "approved",
      },
    });

    if (!result.id || !result.init_point) {
      throw new Error("Failed to create preference");
    }
    
    return { id: result.id, url: result.init_point };

  } catch (error) {
    console.error("Error creating Mercado Pago preference:", error);
    const errorMessage = error instanceof Error ? error.message : "Error desconocido al procesar el pago.";
    return { error: `No se pudo iniciar el checkout: ${errorMessage}` };
  }
}
