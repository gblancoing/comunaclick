"use server";
import { updateStoreInfo, UpdateStoreInfoInput } from '@/ai/flows/real-time-info-integration';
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
