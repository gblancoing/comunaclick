import Link from 'next/link';
import { Logo } from './logo';

export function Footer() {
  return (
    <footer className="bg-card border-t mt-12">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-6 md:mb-0">
            <Link href="/" className="flex items-center gap-2" prefetch={false}>
              <Logo className="h-8 w-auto text-primary" />
            </Link>
          </div>
          <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2 mb-6 md:mb-0 text-sm">
            <Link href="#" className="hover:text-primary transition-colors" prefetch={false}>
              Sobre nosotros
            </Link>
            <Link href="#" className="hover:text-primary transition-colors" prefetch={false}>
              Términos de servicio
            </Link>
            <Link href="#" className="hover:text-primary transition-colors" prefetch={false}>
              Política de privacidad
            </Link>
            <Link href="#" className="hover:text-primary transition-colors" prefetch={false}>
              Contacto
            </Link>
          </nav>
          <div className="text-center md:text-right">
            <p className="text-sm text-muted-foreground">&copy; {new Date().getFullYear()} ComunaClick. Todos los derechos reservados.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
