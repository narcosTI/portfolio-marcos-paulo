import { Heart } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full py-8 border-t border-gray-900 bg-[#0e0e0e] text-center text-gray-500 text-sm">
      <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p>
          &copy; {currentYear} Marcos Paulo de Souza Rocha. Todos os direitos reservados.
        </p>
        <p className="flex items-center gap-1.5 justify-center">
          Feito com <Heart size={14} className="text-[#ffd200] fill-[#ffd200]" /> e café.
        </p>
      </div>
    </footer>
  );
}
