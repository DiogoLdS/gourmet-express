import React from 'react';
import Hero from '../components/Hero';
import RecipeCard from '../components/RecipeCard';
import { recipes } from '../data/recipes';
import { ArrowRight } from 'lucide-react';

const Home: React.FC = () => {
  return (
    <div>
      <Hero />
      
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-bold text-stone-900 mb-2">Receitas em Destaque</h2>
              <p className="text-stone-500">As favoritas da nossa comunidade esta semana</p>
            </div>
            <button className="hidden md:flex items-center gap-2 text-orange-600 font-semibold hover:text-orange-700 transition-colors">
              Ver todas <ArrowRight size={20} />
            </button>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {recipes.map(recipe => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
          </div>
          
          <div className="mt-12 text-center md:hidden">
            <button className="inline-flex items-center gap-2 text-orange-600 font-semibold hover:text-orange-700 transition-colors">
              Ver todas as receitas <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </section>

      <section className="py-16 bg-stone-50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-stone-900 mb-4">Categorias Populares</h2>
          <div className="flex flex-wrap justify-center gap-4 mt-8">
            {['Café da Manhã', 'Almoço Rápido', 'Jantar Saudável', 'Sobremesas', 'Vegano', 'Sem Glúten'].map(category => (
              <button key={category} className="px-6 py-3 bg-white rounded-full shadow-sm hover:shadow-md text-stone-700 font-medium hover:text-orange-600 transition-all">
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
