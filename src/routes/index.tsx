import { createFileRoute } from "@tanstack/react-router";
import heroMobile from "@/assets/hero-mobile.png";
import heroTablet from "@/assets/hero-tablet.png";
import heroDesktop from "@/assets/hero-desktop.png";
import heroDesktopXL from "@/assets/hero-desktop-xl.png";
import sobre from "@/assets/sobre.png";
import { Logo } from "@/components/Logo";
import { LeafBg } from "@/components/LeafBg";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { Heart, Sparkles, Brain, Apple, Salad, Quote, MapPin, Mail, Phone } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  { q: "Como funciona a primeira consulta?", a: "Na primeira consulta fazemos uma avaliação completa do seu histórico, hábitos, rotina e objetivos. A partir disso construímos juntas um plano realista e personalizado para você." },
  { q: "Você atende online?", a: "Sim! Atendo online para todo o Brasil com a mesma qualidade e cuidado do presencial. As consultas acontecem por videochamada e você recebe todo o material por e-mail." },
  { q: "Quanto tempo dura o acompanhamento?", a: "Cada caso é único. Em geral, o acompanhamento mínimo recomendado é de 3 meses para construir hábitos consistentes, mas trabalhamos no seu ritmo." },
  { q: "Você passa dieta restritiva?", a: "Não. Meu trabalho é baseado em emagrecimento comportamental e reeducação alimentar — sem proibições absurdas, sem culpa, com foco em uma relação leve e duradoura com a comida." },
  { q: "Atende plano de saúde?", a: "No momento o atendimento é particular, mas você recebe recibo para reembolso junto ao seu plano de saúde, conforme cobertura." },
  { q: "Como agendar uma consulta?", a: "É só chamar pelo botão do WhatsApp aqui no site. Respondo pessoalmente para tirar dúvidas e agendar o melhor horário para você." },
];

export const Route = createFileRoute("/")({
  component: Index,
});

const services = [
  { icon: Sparkles, title: "Emagrecimento Comportamental", desc: "Mude sua relação com a comida com método e estratégia, sem dietas restritivas." },
  { icon: Brain, title: "Reeducação Alimentar", desc: "Aprenda a comer com leveza, equilíbrio e prazer no dia a dia." },
  { icon: Apple, title: "Nutrição Clínica", desc: "Acompanhamento para diabetes, colesterol, gastrite e demais condições." },
  { icon: Heart, title: "Nutrição para Mulheres", desc: "Cuidado especializado para cada fase: TPM, gestação, pós-parto e menopausa." },
  { icon: Salad, title: "Plano Alimentar Personalizado", desc: "Cardápios feitos para sua rotina, gostos e objetivos reais." },
  { icon: Sparkles, title: "Acompanhamento Online", desc: "Consultas online para todo o Brasil com o mesmo cuidado do presencial." },
];

const testimonials = [
  { name: "Mariana A.", text: "A Thamiris transformou minha relação com a comida. Hoje como com prazer e sem culpa." },
  { name: "Rafael S.", text: "Atendimento humano e estratégico. Em 5 meses atingi um peso que parecia impossível." },
  { name: "Juliana P.", text: "Mais que dieta, foi um processo de autoconhecimento. Recomendo de olhos fechados." },
  { name: "Carla M.", text: "Profissional incrível, didática e acolhedora. Mudou minha vida e a da minha família." },
];

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <WhatsAppButton />

      {/* HERO */}
      <section className="relative">
        {/* Mobile hero */}
        <div className="md:hidden">
          <div className="relative">
            <img src={heroMobile} alt="Thamiris Rezende" className="w-full" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-[var(--cream)]" />
          </div>
          <div className="bg-[var(--cream)] px-6 pt-2 pb-10 text-center flex flex-col items-center">
            <Logo align="center" className="mb-4" />
            <h1 className="mt-2 font-display text-4xl leading-[1.05] text-foreground">
              Nutrição com leveza,<br/>
              <em className="text-[var(--caramel-deep)]">ciência e propósito.</em>
            </h1>
            <p className="mt-4 text-base text-muted-foreground">
              Emagrecimento não é só força de vontade. É método, estratégia e direção certa.
            </p>
          </div>
        </div>

        {/* Tablet hero */}
        <div className="hidden md:block lg:hidden">
          <div className="relative">
            <img src={heroTablet} alt="Thamiris Rezende" className="w-full" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-[var(--cream)]" />
          </div>
          <div className="bg-[var(--cream)] px-10 pt-4 pb-12 text-center flex flex-col items-center">
            <Logo align="center" className="mb-5" />
            <h1 className="mt-2 font-display text-5xl leading-[1.05] text-foreground">
              Nutrição com leveza, <em className="text-[var(--caramel-deep)]">ciência e propósito.</em>
            </h1>
            <p className="mt-5 mx-auto max-w-xl text-lg text-muted-foreground">
              Emagrecimento não é só força de vontade. É método, estratégia e direção certa.
            </p>
          </div>
        </div>

        {/* Desktop hero — text overlaid on left side */}
        <div className="relative hidden lg:block">
          <picture>
            <source media="(min-width: 1536px)" srcSet={heroDesktopXL} />
            <img src={heroDesktop} alt="Thamiris Rezende" className="w-full max-h-[88vh] object-cover" />
          </picture>
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-b from-transparent to-[var(--cream)]" />
          <div className="absolute inset-0 flex items-center">
            <div className="mx-auto w-full max-w-7xl px-12">
              <div className="max-w-xl flex flex-col items-center text-center">
                <Logo align="center" className="mb-6" />
                <h1 className="mt-5 font-display text-6xl xl:text-7xl leading-[1] text-foreground">
                  Nutrição com leveza, <em className="text-[var(--caramel-deep)]">ciência</em> e propósito.
                </h1>
                <p className="mt-6 text-lg text-foreground/75 max-w-md">
                  Emagrecimento não é só força de vontade. É método, estratégia e direção certa para uma relação leve com a comida.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SOBRE */}
      <section id="sobre" className="relative overflow-hidden bg-[var(--cream)] py-20 lg:py-28">
        <LeafBg className="-left-20 top-10 h-[500px] w-[500px] text-[var(--sage-deep)]" />
        <LeafBg className="-right-32 bottom-0 h-[600px] w-[600px] text-[var(--sage-deep)] rotate-45" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-2 lg:px-12">
          <div className="relative">
            <div className="absolute -inset-4 rounded-3xl bg-[var(--sage)]/30 -z-10 rotate-2" />
            <img src={sobre} alt="Thamiris Rezende" className="rounded-2xl shadow-[var(--shadow-soft)] w-full" />
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-[var(--sage-deep)]">Sobre mim</p>
            <h2 className="mt-3 font-display text-4xl lg:text-5xl text-foreground leading-tight">
              Comer bem é um <em className="text-[var(--caramel-deep)]">ato de cuidado</em> com você.
            </h2>
            <div className="mt-6 space-y-4 text-foreground/75 leading-relaxed">
              <p>
                Sou Thamiris Rezende, nutricionista especialista em emagrecimento comportamental.
                Acredito que cada pessoa é única — e que o caminho para uma vida mais leve passa
                por entender sua história, suas escolhas e sua relação com a comida.
              </p>
              <p>
                Meu trabalho une ciência, escuta atenta e estratégia personalizada. Sem dietas
                impossíveis, sem culpa, sem promessas mágicas. Apenas método, direção e o cuidado
                que você merece.
              </p>
            </div>
            <blockquote className="mt-8 border-l-2 border-[var(--caramel)] pl-5 italic font-display text-xl text-foreground/80">
              "Comida é cultura, memória e cuidado. Minha missão é te reconectar com isso, sem culpa."
            </blockquote>
            <div className="mt-10 grid grid-cols-3 gap-6 border-t border-border pt-8">
              <div>
                <div className="font-display text-3xl text-[var(--caramel-deep)]">8+</div>
                <div className="text-xs uppercase tracking-wider text-muted-foreground mt-1">Anos de experiência</div>
              </div>
              <div>
                <div className="font-display text-3xl text-[var(--caramel-deep)]">500+</div>
                <div className="text-xs uppercase tracking-wider text-muted-foreground mt-1">Pacientes atendidas</div>
              </div>
              <div>
                <div className="font-display text-3xl text-[var(--caramel-deep)]">20K+</div>
                <div className="text-xs uppercase tracking-wider text-muted-foreground mt-1">No Instagram</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVIÇOS */}
      <section id="servicos" className="relative overflow-hidden py-20 lg:py-28">
        <LeafBg className="right-0 top-20 h-[500px] w-[500px] text-[var(--caramel)] -rotate-12" />
        <div className="relative mx-auto max-w-6xl px-6 lg:px-12">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-xs uppercase tracking-[0.3em] text-[var(--sage-deep)]">Serviços</p>
            <h2 className="mt-3 font-display text-4xl lg:text-5xl text-foreground">
              Como posso te <em className="text-[var(--caramel-deep)]">ajudar</em>.
            </h2>
            <p className="mt-4 text-muted-foreground">
              Atendimento personalizado para cada fase e objetivo da sua jornada.
            </p>
          </div>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <div
                key={s.title}
                className="group rounded-2xl border border-border bg-card p-7 transition-all hover:border-[var(--caramel)]/40 hover:shadow-[var(--shadow-soft)] hover:-translate-y-1"
              >
                <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[var(--sage)]/30 text-[var(--caramel-deep)]">
                  <s.icon className="h-5 w-5" strokeWidth={1.5} />
                </div>
                <h3 className="font-display text-xl text-foreground">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DEPOIMENTOS */}
      <section id="depoimentos" className="relative overflow-hidden bg-[var(--cream)] py-20 lg:py-28">
        <LeafBg className="-left-20 -bottom-20 h-[600px] w-[600px] text-[var(--sage-deep)]" />
        <div className="relative mx-auto max-w-6xl px-6 lg:px-12">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-xs uppercase tracking-[0.3em] text-[var(--sage-deep)]">Depoimentos</p>
            <h2 className="mt-3 font-display text-4xl lg:text-5xl text-foreground">
              O que dizem as <em className="text-[var(--caramel-deep)]">pacientes</em>.
            </h2>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {testimonials.map((t) => (
              <div key={t.name} className="relative rounded-2xl bg-card p-8 shadow-sm">
                <Quote className="absolute right-6 top-6 h-8 w-8 text-[var(--sage)]" strokeWidth={1.2} />
                <p className="text-foreground/80 leading-relaxed italic font-display text-lg">"{t.text}"</p>
                <div className="mt-5 flex items-center gap-3 border-t border-border pt-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--caramel)]/15 font-display text-[var(--caramel-deep)]">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <div className="text-sm font-medium text-foreground">{t.name}</div>
                    <div className="text-xs text-muted-foreground">Paciente</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="relative overflow-hidden py-20 lg:py-28">
        <LeafBg className="-right-24 top-10 h-[500px] w-[500px] text-[var(--caramel)] rotate-12" />
        <div className="relative mx-auto max-w-3xl px-6 lg:px-12">
          <div className="text-center">
            <p className="text-xs uppercase tracking-[0.3em] text-[var(--sage-deep)]">Perguntas frequentes</p>
            <h2 className="mt-3 font-display text-4xl lg:text-5xl text-foreground">
              Tirando suas <em className="text-[var(--caramel-deep)]">dúvidas</em>.
            </h2>
          </div>
          <Accordion type="single" collapsible className="mt-12 w-full">
            {faqs.map((f, i) => (
              <AccordionItem key={i} value={`item-${i}`} className="border-b border-border">
                <AccordionTrigger className="text-left font-display text-xl text-foreground hover:text-[var(--caramel-deep)] hover:no-underline py-5">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-foreground/75 leading-relaxed text-base pb-5">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <footer id="contato" className="bg-[var(--caramel-deep)] text-[var(--cream)] py-16">
        <div className="mx-auto max-w-6xl px-6 lg:px-12 grid gap-10 md:grid-cols-3">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] opacity-70">Localização</p>
            <h3 className="mt-2 font-display text-2xl">Venha me visitar</h3>
            <div className="mt-4 overflow-hidden rounded-xl border border-white/15">
              <iframe
                title="Mapa Juiz de Fora"
                src="https://www.openstreetmap.org/export/embed.html?bbox=-43.39%2C-21.78%2C-43.31%2C-21.72&layer=mapnik&marker=-21.7595%2C-43.3504"
                className="h-48 w-full"
                loading="lazy"
              />
            </div>
          </div>
          <div className="space-y-3 text-sm">
            <p className="text-xs uppercase tracking-[0.3em] opacity-70">Contato</p>
            <h3 className="font-display text-2xl mb-3">Thamiris Rezende</h3>
            <p className="flex items-center gap-2 opacity-90"><MapPin className="h-4 w-4" /> Juiz de Fora — MG</p>
            <p className="flex items-center gap-2 opacity-90"><Phone className="h-4 w-4" /> (32) 99999-9999</p>
            <p className="flex items-center gap-2 opacity-90"><Mail className="h-4 w-4" /> contato@thamirisrezende.com</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.3em] opacity-70">Atendimento</p>
            <h3 className="mt-2 font-display text-2xl">Online & Presencial</h3>
            <p className="mt-4 text-sm opacity-80 leading-relaxed">
              Atendimento presencial em Juiz de Fora e online para todo o Brasil.
              Agende sua consulta pelo WhatsApp.
            </p>
            <a
              href="https://instagram.com/thamirisrezendenutri"
              target="_blank" rel="noopener noreferrer"
              className="mt-4 inline-block text-sm underline underline-offset-4 opacity-90 hover:opacity-100"
            >
              @thamirisrezendenutri
            </a>
          </div>
        </div>
        <div className="mt-12 border-t border-white/15 pt-6 text-center text-xs opacity-70">
          © {new Date().getFullYear()} Thamiris Rezende — Nutricionista. CRN XXXXX.
        </div>
      </footer>
    </div>
  );
}
