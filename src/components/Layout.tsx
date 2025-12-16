import React from 'react';
import { Link } from 'react-router-dom';
import { ChefHat, Instagram, Facebook, Twitter } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col bg-stone-50 text-stone-800 font-sans">
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2 text-2xl font-bold text-orange-600 hover:text-orange-700 transition-colors">
            <ChefHat size={32} />
            <span>GourmetExpress</span>
          </Link>
          
          <nav className="hidden md:flex gap-8 font-medium text-stone-600">
            <Link to="/" className="hover:text-orange-600 transition-colors">Início</Link>
            <Link to="/" className="hover:text-orange-600 transition-colors">Receitas</Link>
            <Link to="/" className="hover:text-orange-600 transition-colors">Sobre</Link>
            <Link to="/" className="hover:text-orange-600 transition-colors">Contato</Link>
          </nav>

          <button className="md:hidden text-stone-600">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </header>

      <main className="flex-grow">
        {children}
      </main>

      <footer className="bg-stone-900 text-stone-300 py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center gap-2 text-xl font-bold text-orange-500 mb-4">
                <ChefHat size={24} />
                <span>GourmetExpress</span>
              </div>
              <p className="text-stone-400">
                Inspirando sua cozinha com receitas práticas, criativas e deliciosas para o dia a dia.
              </p>
            </div>
            
            <div>
              <h3 className="text-white font-semibold mb-4">Links Rápidos</h3>
              <ul className="space-y-2">
                <li><Link to="/" className="hover:text-orange-400 transition-colors">Receitas Populares</Link></li>
                <li><Link to="/" className="hover:text-orange-400 transition-colors">Novidades</Link></li>
                <li><Link to="/" className="hover:text-orange-400 transition-colors">Dicas de Culinária</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="text-white font-semibold mb-4">Siga-nos</h3>
              <div className="flex gap-4">
                <a href="#" className="hover:text-orange-400 transition-colors"><Instagram size={24} /></a>
                <a href="#" className="hover:text-orange-400 transition-colors"><Facebook size={24} /></a>
                <a href="#" className="hover:text-orange-400 transition-colors"><Twitter size={24} /></a>
              </div>
            </div>
          </div>
          <div className="border-t border-stone-800 mt-8 pt-8 text-center text-sm text-stone-500">
            © 2025 GourmetExpress. Todos os direitos reservados.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
