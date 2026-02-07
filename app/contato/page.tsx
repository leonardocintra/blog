import type { Metadata } from "next";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const channels = [
  {
    label: "E-mail",
    value: "leonardo.ncintra@outlook.com",
    description: "Para conversas detalhadas, convites ou oportunidades em tecnologia.",
    action: "Enviar e-mail",
    href: "mailto:leonardo.ncintra@outlook.com",
  },
  {
    label: "WhatsApp",
    value: "+55 16 99973-5008",
    description: "Respostas rápidas sobre projetos ou collabs — manda mensagem sem formalidade.",
    action: "Abrir WhatsApp",
    href: "https://wa.me/5516999735008",
  },
  {
    label: "Instagram",
    value: "@leonardoncintra",
    description: "Bastidores do dia a dia, conteúdos leves e um pouco de criatividade.",
    action: "Visitar perfil",
    href: "https://instagram.com/leonardoncintra",
  },
  {
    label: "X (Twitter)",
    value: "@leonardoncintra",
    description: "Comentários sobre tecnologia, produto e cultura dev no Luizalabs.",
    action: "Abrir X",
    href: "https://x.com/leonardoncintra",
  },
] as const;

export const metadata: Metadata = {
  title: "Contato | Leonardo's Blog",
  description:
    "Canais diretos para falar com Leonardo Cintra: email, WhatsApp, Instagram, X e um pouco sobre o que move o blog.",
};

export default function ContatoPage() {
  return (
    <div className="space-y-12">
      <section className="rounded-3xl border bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 px-8 py-12 text-white shadow-xl">
        <p className="text-sm uppercase tracking-[0.4em] text-white/70">vamos conversar</p>
        <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-balance md:text-5xl">
          Bora trocar uma ideia sobre tecnologia, carreira e até Tibia?
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-white/80 text-balance">
          Trabalho como desenvolvedor no Luizalabs e adoro discutir produtos digitais, cultura de times e aprendizados de comunidade.
          Se preferir, também falo sobre o mundo de Ustebra, onde o Tractor Magno segue firme em Tibia.
        </p>
        <div className="mt-8 flex flex-wrap gap-4 text-sm text-white/70">
          <div className="rounded-full border border-white/20 px-4 py-1 font-semibold">Luizalabs Dev</div>
          <div className="rounded-full border border-white/20 px-4 py-1 font-semibold">Tractor Magno - Ustebra</div>
          <div className="rounded-full border border-white/20 px-4 py-1 font-semibold">Criação & Humor</div>
        </div>
      </section>

      <section className="space-y-6">
        <div className="space-y-2">
          <h2 className="text-3xl font-semibold tracking-tight">Canais diretos</h2>
          <p className="text-muted-foreground">
            Escolha o canal que fizer mais sentido — respondo sempre que estou longe do editor ou entre uma hunt e outra.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {channels.map((channel) => (
            <Card key={channel.label}>
              <CardHeader>
                <CardTitle className="text-xl">{channel.label}</CardTitle>
                <CardDescription>{channel.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-4">
                <p className="text-2xl font-semibold tracking-tight">{channel.value}</p>
                <Button asChild variant="outline" className="w-full">
                  <Link href={channel.href} target="_blank" rel="noreferrer">
                    {channel.action}
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <div className="space-y-2">
          <h2 className="text-3xl font-semibold tracking-tight">Contexto rápido</h2>
          <p className="text-muted-foreground">
            Um pouco do que me inspira quando não estou escrevendo aqui no blog.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Trabalho</CardTitle>
              <CardDescription>Construindo experiências digitais com foco em pessoas.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3 text-sm leading-relaxed text-muted-foreground">
              <p>
                Sou desenvolvedor no Luizalabs, atuando entre squads que entregam novas jornadas para o Magalu. Gosto de alinhar
                código sólido com narrativa clara, para que produto, design e engenharia falem a mesma língua.
              </p>
              <p>
                Se o assunto for arquitetura, cultura de time ou evolução de carreira, pode me chamar sem cerimônia.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Vida gamer</CardTitle>
              <CardDescription>Tibia é meu laboratório paralelo.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3 text-sm leading-relaxed text-muted-foreground">
              <p>
                Quando não estou codando, você me encontra em Ustebra jogando como Tractor Magno. As hunts rendem histórias,
                inspirações para posts e, claro, ótimos papos sobre estratégia.
              </p>
              <p>
                Quer conversar sobre guilds, builds ou combinar uma quest? Só chamar no WhatsApp que organizamos.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
