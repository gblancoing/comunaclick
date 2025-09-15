import { getPersonalizedRecommendations } from '@/ai/flows/personalized-recommendations';
import { Card, CardContent } from '@/components/ui/card';
import Image from 'next/image';
import { getImageById } from '@/lib/placeholder-images';

export async function Recommendations() {
  // Mock user data for demonstration
  const mockUserData = {
    userId: 'user-123',
    purchaseHistory: ['Lomo Saltado', 'Martillo Carpintero'],
    browsingHistory: ['Ceviche Mixto', 'Vitamina C Efervescente', 'Corte de Dama'],
  };

  let recommendations: string[] = [];
  try {
    const result = await getPersonalizedRecommendations(mockUserData);
    recommendations = result.recommendations;
  } catch (error) {
    console.error("Error fetching recommendations:", error);
    // Render nothing or a fallback message on error
    return (
        <div className="text-center text-muted-foreground">
            No pudimos cargar las recomendaciones en este momento.
        </div>
    );
  }
  
  if (recommendations.length === 0) {
    return <div className="text-center text-muted-foreground">No hay recomendaciones para ti en este momento.</div>
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {recommendations.map((item, index) => {
        const image = getImageById(`recommendation-${(index % 4) + 1}`);
        if (!image) return null;
        
        return (
          <Card key={index} className="overflow-hidden group">
            <CardContent className="p-0">
              <div className="relative h-40 w-full">
                <Image
                  src={image.imageUrl}
                  alt={item}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                  data-ai-hint={image.imageHint}
                />
              </div>
              <div className="p-4">
                <h3 className="font-semibold font-headline truncate">{item}</h3>
                <p className="text-sm text-muted-foreground">Sugerencia para ti</p>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
