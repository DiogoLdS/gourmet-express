import React from 'react';
import { Search } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative bg-orange-50 py-16 md:py-24 overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 text-center md:text-left">
            <span className="inline-block px-4 py-1.5 rounded-full bg-orange-100 text-orange-700 font-semibold text-sm mb-6">
              Receitas Práticas & Criativas
            </span>
            <h1 className="text-4xl md:text-6xl font-bold text-stone-900 mb-6 leading-tight">
              Descubra o Prazer de <span className="text-orange-600">Cozinhar</span> em Casa
            </h1>
            <p className="text-lg text-stone-600 mb-8 max-w-xl mx-auto md:mx-0">
              Encontre inspiração para suas refeições diárias com nossas receitas testadas e aprovadas. 
              Do café da manhã ao jantar, temos o prato perfeito para você.
            </p>
            
            <div className="relative max-w-md mx-auto md:mx-0">
              <input 
                type="text" 
                placeholder="O que você quer cozinhar hoje?" 
                className="w-full pl-12 pr-4 py-4 rounded-xl border-none shadow-lg focus:ring-2 focus:ring-orange-500 outline-none text-stone-700"
              />
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400" size={20} />
            </div>
          </div>
          
          <div className="flex-1 relative">
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl transform rotate-2 hover:rotate-0 transition-transform duration-500">
              <img 
                src="https://images.unsplash.com/photo-1555895059-ec5aff52bc17?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080" 
                alt="Cooking" 
                className="w-full h-[400px] object-cover"
              />
            </div>
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-orange-200 rounded-full blur-2xl opacity-50"></div>
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-yellow-200 rounded-full blur-2xl opacity-50"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
