import { format } from "date-fns";
import { ptBR } from "date-fns/locale";

export interface Post {
  title: string;
  slug: string;
  description: string; // Markdown content
  tags: string[];
  createdAt: string; // ISO date
  publicoAlvo: string;
}

const mockPosts: Post[] = [
  {
    title: "O Futuro da Inteligência Artificial Generativa",
    slug: "futuro-ia-generativa",
    description: `
A inteligência artificial generativa tem avançado a passos largos. Modelos como o GPT-4 e o Gemini estão mudando a forma como interagimos com a tecnologia.

## O que esperar?

Esperamos ver uma integração cada vez maior em ferramentas do dia a dia, como editores de texto, planilhas e IDEs.

![IA Generativa](https://placehold.co/600x400/png?text=IA+Generativa)

### Pontos principais:
- **Automação**: Tarefas repetitivas serão automatizadas.
- **Criatividade**: Novas formas de arte e escrita.
- **Ética**: Discussões sobre viés e segurança.
    `,
    tags: ["Tecnologia", "IA", "Futuro"],
    createdAt: "2024-05-10T10:00:00Z",
    publicoAlvo: "Desenvolvedores e entusiastas de tecnologia",
  },
  {
    title: "A Política do Pão e Circo na Era Digital",
    slug: "politica-pao-e-circo-digital",
    description: `
Como as redes sociais amplificaram a velha tática do "Pão e Circo"? Hoje, o entretenimento é infinito e a distração é constante.

> "A alienação nunca foi tão acessível."

Neste post, discutimos como o algoritmo prioriza conteúdo que gera engajamento emocional, muitas vezes em detrimento da informação de qualidade.
    `,
    tags: ["Política", "Sociedade", "Reflexão"],
    createdAt: "2024-05-08T14:30:00Z",
    publicoAlvo: "Cidadãos politicamente ativos",
  },
  {
    title: "Por que o café é a bebida sagrada dos programadores?",
    slug: "cafe-bebida-sagrada",
    description: `
Não é apenas cafeína. É um ritual. O cheiro do café sendo passado pela manhã é o ` + "`bit`" + ` de start para o cérebro de um dev.

1. Acorda o cérebro
2. Dá uma pausa para pensar no bug
3. É delicioso

Experimente codar sem café e veja a produtividade cair (ou não, se você for do time do chá).
    `,
    tags: ["Humor", "DevLife", "Café"],
    createdAt: "2024-05-05T08:00:00Z",
    publicoAlvo: "Programadores viciados em cafeína",
  },
  {
    title: "Família e Tecnologia: O Equilíbrio Difícil",
    slug: "familia-tecnologia-equilibrio",
    description: `
Houve um tempo em que o jantar era sagrado. Hoje, disputamos a atenção com telas brilhantes.

Como estabelecer limites saudáveis?
- **Zona livre de celular**: Na mesa de jantar.
- **Tempo de qualidade**: Passeios ao ar livre.

A tecnologia deve unir, não separar.
    `,
    tags: ["Família", "Comportamento", "Dicas"],
    createdAt: "2024-05-01T19:00:00Z",
    publicoAlvo: "Pais e Mães",
  },
  {
    title: "Humor na Igreja: Pode ou não pode?",
    slug: "humor-na-igreja",
    description: `
Rir é um dom de Deus? Acredito que sim. O humor leve e saudável pode quebrar o gelo e tornar a mensagem mais acessível.

Claro, há limites. O respeito é fundamental. Mas um sorriso pode abrir portas para o Evangelho.
    `,
    tags: ["Religião", "Humor", "Opinião"],
    createdAt: "2024-04-28T11:00:00Z",
    publicoAlvo: "Cristãos e Líderes Religiosos",
  }
];

export async function getAllPosts(): Promise<Post[]> {
  // Simulate API delay
  // await new Promise((resolve) => setTimeout(resolve, 100));
  return mockPosts.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

export async function getPostBySlug(slug: string): Promise<Post | undefined> {
  // await new Promise((resolve) => setTimeout(resolve, 100));
  return mockPosts.find((post) => post.slug === slug);
}

export function formatDate(dateString: string): string {
  return format(new Date(dateString), "d 'de' MMMM 'de' yyyy", { locale: ptBR });
}
