import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Clock, Users, ChefHat, ArrowLeft, AlertCircle, CheckCircle2, Info } from 'lucide-react';
import { recipes } from '../data/recipes';

const RecipeDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const recipe = recipes.find(r => r.id === id);
  const [checkedIngredients, setCheckedIngredients] = useState<Set<number>>(new Set());

  if (!recipe) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h2 className="text-2xl font-bold text-stone-800 mb-4">Receita não encontrada</h2>
        <Link to="/" className="text-orange-600 hover:underline">Voltar para a página inicial</Link>
      </div>
    );
  }

  const toggleIngredient = (index: number) => {
    const newChecked = new Set(checkedIngredients);
    if (newChecked.has(index)) {
      newChecked.delete(index);
    } else {
      newChecked.add(index);
    }
    setCheckedIngredients(newChecked);
  };

  return (
    <article className="bg-white min-h-screen pb-16">
      {/* Hero Image */}
      <div className="relative h-[400px] md:h-[500px] w-full">
        <img 
          src={recipe.image} 
          alt={recipe.title} 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>
        <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12 container mx-auto">
          <Link to="/" className="inline-flex items-center text-white/80 hover:text-white mb-6 transition-colors">
            <ArrowLeft size={20} className="mr-2" /> Voltar
          </Link>
          <div className="flex gap-2 mb-4">
            {recipe.tags.map(tag => (
              <span key={tag} className="px-3 py-1 bg-orange-500 text-white text-xs font-bold rounded-full">
                {tag}
              </span>
            ))}
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">{recipe.title}</h1>
          <p className="text-lg text-white/90 max-w-2xl">{recipe.description}</p>
        </div>
      </div>

      <div className="container mx-auto px-4 -mt-8 relative z-10">
        <div className="bg-white rounded-3xl shadow-xl p-6 md:p-10 grid md:grid-cols-3 gap-12">
          
          {/* Main Content */}
          <div className="md:col-span-2 space-y-10">
            
            {/* Meta Info Bar */}
            <div className="flex flex-wrap gap-6 p-6 bg-orange-50 rounded-2xl border border-orange-100">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white rounded-full text-orange-600 shadow-sm">
                  <Clock size={24} />
                </div>
                <div>
                  <p className="text-xs text-stone-500 font-semibold uppercase">Preparo</p>
                  <p className="font-bold text-stone-800">{recipe.prepTime}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white rounded-full text-orange-600 shadow-sm">
                  <ChefHat size={24} />
                </div>
                <div>
                  <p className="text-xs text-stone-500 font-semibold uppercase">Cozimento</p>
                  <p className="font-bold text-stone-800">{recipe.cookTime}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white rounded-full text-orange-600 shadow-sm">
                  <Users size={24} />
                </div>
                <div>
                  <p className="text-xs text-stone-500 font-semibold uppercase">Porções</p>
                  <p className="font-bold text-stone-800">{recipe.servings} pessoas</p>
                </div>
              </div>
              <div className="flex items-center gap-3 ml-auto">
                <span className={`px-4 py-1 rounded-full text-sm font-bold ${
                  recipe.difficulty === 'Fácil' ? 'bg-green-100 text-green-700' :
                  recipe.difficulty === 'Médio' ? 'bg-yellow-100 text-yellow-700' :
                  'bg-red-100 text-red-700'
                }`}>
                  {recipe.difficulty}
                </span>
              </div>
            </div>

            {/* Ingredients */}
            <section>
              <h2 className="text-2xl font-bold text-stone-900 mb-6 flex items-center gap-2">
                Ingredientes
              </h2>
              <div className="space-y-3">
                {recipe.ingredients.map((ing, idx) => (
                  <div 
                    key={idx} 
                    className={`flex items-start gap-4 p-4 rounded-xl transition-all cursor-pointer border ${
                      checkedIngredients.has(idx) 
                        ? 'bg-stone-50 border-stone-100 opacity-60' 
                        : 'bg-white border-stone-200 hover:border-orange-200 hover:shadow-sm'
                    }`}
                    onClick={() => toggleIngredient(idx)}
                  >
                    <div className={`mt-1 w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-colors ${
                      checkedIngredients.has(idx) ? 'bg-green-500 border-green-500' : 'border-stone-300'
                    }`}>
                      {checkedIngredients.has(idx) && <CheckCircle2 size={14} className="text-white" />}
                    </div>
                    <div className="flex-grow">
                      <p className={`font-medium ${checkedIngredients.has(idx) ? 'line-through text-stone-400' : 'text-stone-800'}`}>
                        {ing.amount} {ing.item}
                      </p>
                      {ing.substitution && (
                        <p className="text-sm text-stone-500 mt-1 flex items-center gap-1">
                          <Info size={12} /> Substituição: {ing.substitution}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Method */}
            <section>
              <h2 className="text-2xl font-bold text-stone-900 mb-6">Modo de Preparo</h2>
              <div className="space-y-8">
                {recipe.method.map((step, idx) => (
                  <div key={idx} className="flex gap-6">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center font-bold text-lg">
                      {idx + 1}
                    </div>
                    <div className="pt-1">
                      <p className="text-stone-700 leading-relaxed text-lg">{step}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            
            {/* Intolerances */}
            {recipe.intolerances.length > 0 && (
              <div className="bg-red-50 p-6 rounded-2xl border border-red-100">
                <h3 className="text-red-800 font-bold mb-4 flex items-center gap-2">
                  <AlertCircle size={20} />
                  Alertas de Alergênicos
                </h3>
                <div className="flex flex-wrap gap-2">
                  {recipe.intolerances.map(item => (
                    <span key={item} className="px-3 py-1 bg-white text-red-600 text-sm font-medium rounded-lg border border-red-100 shadow-sm">
                      Contém {item}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Tips Card */}
            <div className="bg-stone-100 p-6 rounded-2xl">
              <h3 className="text-stone-800 font-bold mb-4">Dica do Chef</h3>
              <p className="text-stone-600 text-sm leading-relaxed">
                Para um resultado ainda melhor, tente usar ingredientes frescos e orgânicos sempre que possível. 
                O sabor final do prato depende muito da qualidade dos insumos!
              </p>
            </div>

            {/* Share */}
            <div className="text-center">
              <p className="text-stone-500 text-sm mb-4">Gostou dessa receita?</p>
              <button className="w-full py-3 bg-stone-800 text-white rounded-xl font-semibold hover:bg-stone-900 transition-colors">
                Compartilhar Receita
              </button>
            </div>

          </div>
        </div>
      </div>
    </article>
  );
};

export default RecipeDetails;
