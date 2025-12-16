export interface Ingredient {
  item: string;
  amount: string;
  substitution?: string;
}

export interface Recipe {
  id: string;
  title: string;
  description: string;
  image: string;
  prepTime: string;
  cookTime: string;
  servings: number;
  difficulty: 'Fácil' | 'Médio' | 'Difícil';
  ingredients: Ingredient[];
  method: string[];
  tags: string[];
  intolerances: string[];
}

export const recipes: Recipe[] = [
  {
    id: '1',
    title: 'Macarrão ao Pesto com Ervas Frescas',
    description: 'Um prato clássico italiano, rápido de fazer e cheio de sabor com ervas frescas colhidas na hora.',
    image: 'https://images.unsplash.com/photo-1611270629569-8b357cb88da9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    prepTime: '15 min',
    cookTime: '10 min',
    servings: 2,
    difficulty: 'Fácil',
    ingredients: [
      { item: 'Macarrão Espaguete', amount: '250g', substitution: 'Macarrão sem glúten ou abobrinha spiralizada' },
      { item: 'Manjericão fresco', amount: '2 xícaras' },
      { item: 'Pinoli ou Nozes', amount: '1/4 xícara', substitution: 'Castanha de caju' },
      { item: 'Queijo Parmesão', amount: '1/2 xícara', substitution: 'Levedura nutricional (para veganos)' },
      { item: 'Azeite de Oliva', amount: '1/2 xícara' },
      { item: 'Alho', amount: '2 dentes' },
    ],
    method: [
      'Cozinhe o macarrão em água salgada fervente até ficar al dente.',
      'Enquanto isso, no processador, bata o manjericão, as nozes, o alho e o queijo.',
      'Adicione o azeite aos poucos até obter uma consistência cremosa.',
      'Escorra o macarrão (reserve um pouco da água do cozimento).',
      'Misture o pesto ao macarrão, adicionando água do cozimento se necessário para soltar.',
      'Sirva imediatamente com mais queijo por cima.'
    ],
    tags: ['Italiana', 'Vegetariano', 'Rápido'],
    intolerances: ['Glúten', 'Lactose', 'Nozes']
  },
  {
    id: '2',
    title: 'Bowl de Salada Colorida e Nutritiva',
    description: 'Uma explosão de cores e nutrientes para um almoço leve e revigorante.',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    prepTime: '20 min',
    cookTime: '0 min',
    servings: 1,
    difficulty: 'Fácil',
    ingredients: [
      { item: 'Mix de folhas verdes', amount: '2 xícaras' },
      { item: 'Grão de bico cozido', amount: '1/2 xícara', substitution: 'Feijão branco ou lentilha' },
      { item: 'Abacate', amount: '1/2 unidade' },
      { item: 'Tomate cereja', amount: '1/2 xícara' },
      { item: 'Pepino', amount: '1/2 unidade' },
      { item: 'Sementes de abóbora', amount: '1 colher de sopa' },
    ],
    method: [
      'Lave bem todas as folhas e vegetais.',
      'Corte o pepino em rodelas e o tomate ao meio.',
      'Fatie o abacate.',
      'Em um bowl grande, faça uma cama com as folhas.',
      'Arrume os outros ingredientes por cima de forma harmoniosa.',
      'Tempere com azeite, limão, sal e pimenta a gosto.'
    ],
    tags: ['Saudável', 'Vegano', 'Sem Glúten'],
    intolerances: []
  },
  {
    id: '3',
    title: 'Bolo de Chocolate Molhadinho',
    description: 'A sobremesa perfeita para os amantes de chocolate. Massa úmida e cobertura cremosa.',
    image: 'https://images.unsplash.com/photo-1576618148423-df549bcb6972?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    prepTime: '30 min',
    cookTime: '45 min',
    servings: 8,
    difficulty: 'Médio',
    ingredients: [
      { item: 'Farinha de trigo', amount: '2 xícaras', substitution: 'Mix de farinhas sem glúten' },
      { item: 'Açúcar', amount: '2 xícaras', substitution: 'Açúcar demerara ou xilitol' },
      { item: 'Cacau em pó', amount: '1 xícara' },
      { item: 'Ovos', amount: '3 unidades', substitution: 'Ovo de linhaça (para veganos)' },
      { item: 'Óleo vegetal', amount: '1 xícara' },
      { item: 'Água quente', amount: '1 xícara' },
    ],
    method: [
      'Pré-aqueça o forno a 180°C e unte uma forma.',
      'Em uma tigela grande, misture a farinha, o açúcar e o cacau.',
      'Adicione os ovos e o óleo, misturando bem.',
      'Acrescente a água quente aos poucos, mexendo sempre.',
      'Adicione fermento por último.',
      'Asse por cerca de 45 minutos ou até passar no teste do palito.',
      'Deixe esfriar antes de desenformar e cobrir.'
    ],
    tags: ['Sobremesa', 'Chocolate', 'Comfort Food'],
    intolerances: ['Glúten', 'Ovos']
  }
];
