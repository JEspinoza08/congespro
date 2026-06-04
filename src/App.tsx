import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  Home,
  Building2,
  ClipboardList,
  HardHat,
  FileCheck2,
  Ruler,
  ShieldCheck,
  Target,
  Eye,
  ArrowRight,
  Phone,
  MapPin,
  Clock,
  MessageCircle,
  CheckCircle2,
  Plus,
  Minus,
  Layers,
  Workflow,
  TrendingUp,
  Wallet,
  HandshakeIcon,
  FolderKanban,
  Award,
} from "lucide-react";

import { Navbar } from "@/components/Navbar";
import { Reveal } from "@/components/Reveal";
import logo from "@/assets/congespro-logo.asset.json";
import heroImg from "@/assets/hero-construction.jpg";
import ctaImg from "@/assets/cta-construction.jpg";
import projVivienda from "@/assets/proj-vivienda.jpg";
import projMultifamiliar from "@/assets/proj-multifamiliar.jpg";
import projRegularizacion from "@/assets/proj-regularizacion.jpg";
import projSupervision from "@/assets/proj-supervision.jpg";
import projDiseno from "@/assets/proj-diseno.jpg";
import projExpediente from "@/assets/proj-expediente.jpg";
import { DEFAULT_WA_MESSAGE, WHATSAPP_DISPLAY, WHATSAPP_NUMBER, waLink } from "@/lib/site";

/* ---------- DATA ---------- */
const stats = [
  { value: "+25", label: "Proyectos evaluados", hint: "Proyectos gestionados" },
  { value: "+10", label: "Obras ejecutadas", hint: "Obras residenciales" },
  { value: "+40", label: "Expedientes revisados", hint: "Expedientes técnicos" },
  { value: "100%", label: "Compromiso técnico", hint: "Clientes asesorados" },
];

const services = [
  {
    icon: Home,
    title: "Construcción de viviendas",
    desc: "Ejecución de viviendas unifamiliares con control técnico, calidad constructiva y cumplimiento de plazos.",
  },
  {
    icon: Building2,
    title: "Construcción de multifamiliares",
    desc: "Desarrollo de proyectos multifamiliares orientados a rentabilidad, seguridad estructural y eficiencia operativa.",
  },
  {
    icon: ClipboardList,
    title: "Gestión integral de proyectos",
    desc: "Planificación, coordinación, control de costos, seguimiento de avances y gestión documental del proyecto.",
  },
  {
    icon: HardHat,
    title: "Supervisión de obra",
    desc: "Control técnico en campo para asegurar calidad, cumplimiento normativo y correcta ejecución de partidas.",
  },
  {
    icon: FileCheck2,
    title: "Saneamiento físico legal",
    desc: "Regularización de inmuebles, independización, subdivisión de predios y apoyo en trámites municipales.",
  },
  {
    icon: Ruler,
    title: "Diseño y expedientes técnicos",
    desc: "Elaboración de planos, metrados, presupuestos, renders, documentación técnica y expedientes para obra.",
  },
];

const process = [
  { n: "01", title: "Diagnóstico", desc: "Analizamos tu terreno, necesidad, presupuesto y objetivos del proyecto." },
  { n: "02", title: "Diseño y planificación", desc: "Definimos la propuesta técnica, arquitectura, costos, tiempos y requerimientos." },
  { n: "03", title: "Gestión documental", desc: "Preparamos expedientes, permisos, documentación técnica y coordinación normativa." },
  { n: "04", title: "Ejecución y supervisión", desc: "Controlamos la obra, avances, calidad, seguridad y uso eficiente de recursos." },
  { n: "05", title: "Entrega y acompañamiento", desc: "Realizamos cierre técnico, entrega del proyecto y soporte posterior." },
];

const projects = [
  { img: projVivienda, cat: "Residencial", title: "Vivienda unifamiliar en Lima", desc: "Diseño y ejecución integral con enfoque en confort y eficiencia.", status: "Ejecutado" },
  { img: projMultifamiliar, cat: "Multifamiliar", title: "Proyecto multifamiliar", desc: "Planificación orientada a rentabilidad y seguridad estructural.", status: "En gestión" },
  { img: projRegularizacion, cat: "Legal", title: "Regularización de inmueble", desc: "Independización y saneamiento físico legal completo.", status: "Asesoría" },
  { img: projSupervision, cat: "Obra", title: "Supervisión de obra", desc: "Control técnico en campo y verificación de partidas.", status: "Ejecutado" },
  { img: projDiseno, cat: "Diseño", title: "Diseño arquitectónico", desc: "Propuesta arquitectónica con renders y memoria descriptiva.", status: "Asesoría" },
  { img: projExpediente, cat: "Técnico", title: "Gestión de expediente técnico", desc: "Planos, metrados, presupuestos y documentación lista para obra.", status: "En gestión" },
];

const reasons = [
  { icon: Target, title: "Enfoque técnico y profesional" },
  { icon: Wallet, title: "Control de costos y plazos" },
  { icon: HandshakeIcon, title: "Comunicación clara con el cliente" },
  { icon: ShieldCheck, title: "Acompañamiento integral" },
  { icon: FolderKanban, title: "Gestión documental ordenada" },
  { icon: Award, title: "Compromiso con la calidad" },
];

const faqs = [
  { q: "¿Qué tipo de proyectos realizan?", a: "Trabajamos proyectos de vivienda, multifamiliares, regularizaciones, expedientes técnicos, supervisión y gestión integral de obras." },
  { q: "¿Pueden ayudarme si solo tengo un terreno?", a: "Sí. Podemos asesorarte desde la etapa inicial para evaluar factibilidad, diseño, costos, permisos y planificación." },
  { q: "¿Realizan regularización e independización?", a: "Sí. Brindamos apoyo en procesos de saneamiento físico legal, regularización de inmuebles, independización y subdivisión." },
  { q: "¿Puedo solicitar una cotización por WhatsApp?", a: "Sí. Puedes escribirnos directamente y contarnos el tipo de proyecto, ubicación, metraje aproximado y estado actual." },
  { q: "¿Trabajan solo en Lima?", a: "Principalmente atendemos Lima, pero podemos evaluar proyectos en otras zonas según el alcance." },
];

const serviceOptions = [
  "Construcción de viviendas",
  "Construcción de multifamiliares",
  "Gestión integral de proyectos",
  "Supervisión de obra",
  "Saneamiento físico legal",
  "Diseño y expedientes técnicos",
];

/* ---------- PAGE ---------- */
export default function App() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <About />
        <Services />
        <Process />
        <BimLean />
        <Projects />
        <CtaMid />
        <WhyUs />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

/* ---------- HERO ---------- */
function Hero() {
  return (
    <section id="inicio" className="relative min-h-[100svh] flex items-center overflow-hidden">
      <img
        src={heroImg}
        alt="Construcción moderna"
        width={1920}
        height={1280}
        className="absolute inset-0 h-full w-full object-cover"
      />
      {/* Overlay degradado oscuro */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.55) 50%, rgba(0,0,0,0.7) 100%)",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/80 via-transparent to-navy-deep/40" />

      <div className="container-x relative z-10 pt-32 pb-20">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 backdrop-blur-md"
          >
            <span className="h-2 w-2 rounded-full bg-copper animate-pulse" />
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-white">
              Constructora & Gestión de Proyectos
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-6 font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.05]"
          >
            Construimos proyectos{" "}
            <span className="text-copper-bright">seguros, eficientes y rentables</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-6 text-lg text-white/80 max-w-2xl leading-relaxed"
          >
            Especialistas en construcción, gestión integral de proyectos, supervisión de obras y
            saneamiento físico legal para viviendas, multifamiliares e inversiones inmobiliarias.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-9 flex flex-wrap gap-3"
          >
            <a href="#contacto" className="btn-primary">
              Solicitar cotización <ArrowRight className="h-4 w-4" />
            </a>
            <a href="#servicios" className="btn-outline-light">
              Ver servicios
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-12 flex flex-wrap gap-x-6 gap-y-3"
          >
            {["Gestión integral", "BIM & Lean Construction", "Control de costos", "Obras seguras"].map(
              (b) => (
                <div key={b} className="inline-flex items-center gap-2 text-sm text-white/85">
                  <CheckCircle2 className="h-4 w-4 text-copper" />
                  {b}
                </div>
              )
            )}
          </motion.div>
        </div>
      </div>

      {/* Decorative line */}
      <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-copper/60 to-transparent" />
    </section>
  );
}

/* ---------- STATS ---------- */
function Stats() {
  return (
    <section className="relative -mt-12 z-20">
      <div className="container-x">
        <Reveal>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-border rounded-xl overflow-hidden shadow-2xl shadow-navy/10 border border-border">
            {stats.map((s) => (
              <div key={s.label} className="bg-white p-7 lg:p-8">
                <div className="text-3xl lg:text-4xl font-display font-bold text-navy">{s.value}</div>
                <div className="mt-1 text-sm font-semibold text-foreground">{s.label}</div>
                <div className="mt-1 text-xs text-muted-foreground uppercase tracking-wider">{s.hint}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- ABOUT ---------- */
function About() {
  const pillars = [
    { icon: ShieldCheck, title: "Seguridad y calidad", desc: "Estándares constructivos y normativos en cada partida." },
    { icon: Workflow, title: "Planificación eficiente", desc: "Cronogramas claros, hitos definidos, ejecución sin sorpresas." },
    { icon: Eye, title: "Transparencia en cada etapa", desc: "Reportes y comunicación abierta con el cliente." },
  ];
  return (
    <section id="nosotros" className="section-y">
      <div className="container-x grid lg:grid-cols-2 gap-14 items-start">
        <Reveal>
          <span className="eyebrow">— Nosotros</span>
          <h2 className="mt-4 text-3xl md:text-4xl font-bold text-navy leading-tight">
            Construcción y gestión de proyectos con enfoque técnico
          </h2>
          <p className="mt-6 text-muted-foreground leading-relaxed text-base">
            En CONGESPRO acompañamos a propietarios, inversionistas y empresas en todas las etapas de
            sus proyectos: desde la planificación, diseño y documentación técnica, hasta la ejecución,
            supervisión y entrega final. Nuestro enfoque combina experiencia constructiva, control de
            costos, planificación eficiente y una gestión transparente.
          </p>
          <div className="mt-8 flex items-center gap-4">
            <div className="h-12 w-12 rounded-md bg-navy p-1.5">
              <img src={logo.url} alt="" className="h-full w-full object-contain" />
            </div>
            <div>
              <div className="font-display font-bold text-navy">CONGESPRO</div>
              <div className="text-xs text-muted-foreground">Constructora y Gestión de Proyectos · Lima, Perú</div>
            </div>
          </div>
        </Reveal>

        <div className="grid gap-4">
          {pillars.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.08}>
              <div className="group flex gap-5 rounded-xl border border-border bg-white p-6 transition hover:border-copper/40 hover:shadow-lg hover:shadow-navy/5">
                <div className="shrink-0 h-12 w-12 rounded-md bg-navy/5 text-navy grid place-items-center group-hover:bg-copper group-hover:text-white transition">
                  <p.icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-navy">{p.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{p.desc}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- SERVICES ---------- */
function Services() {
  return (
    <section id="servicios" className="section-y bg-surface">
      <div className="container-x">
        <Reveal className="max-w-2xl">
          <span className="eyebrow">— Servicios</span>
          <h2 className="mt-4 text-3xl md:text-4xl font-bold text-navy">
            Soluciones integrales para tu proyecto
          </h2>
          <p className="mt-4 text-muted-foreground">
            Cubrimos todo el ciclo del proyecto: desde el diseño y los expedientes técnicos hasta la
            ejecución, supervisión y saneamiento legal.
          </p>
        </Reveal>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.05}>
              <div className="group h-full rounded-xl border border-border bg-white p-7 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-navy/10 hover:border-copper/40">
                <div className="h-12 w-12 rounded-md bg-navy text-white grid place-items-center group-hover:bg-copper transition">
                  <s.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-display font-bold text-navy text-lg">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
                <div className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-copper opacity-0 group-hover:opacity-100 transition">
                  Conversar sobre este servicio <ArrowRight className="h-3 w-3" />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- PROCESS ---------- */
function Process() {
  return (
    <section className="section-y">
      <div className="container-x">
        <Reveal className="max-w-2xl">
          <span className="eyebrow">— Metodología</span>
          <h2 className="mt-4 text-3xl md:text-4xl font-bold text-navy">Nuestro proceso</h2>
          <p className="mt-4 text-muted-foreground">
            Un camino claro y ordenado para llevar tu proyecto desde la idea hasta la entrega.
          </p>
        </Reveal>

        <div className="mt-14 relative">
          <div className="hidden lg:block absolute top-9 left-0 right-0 h-px bg-border" />
          <div className="grid lg:grid-cols-5 gap-8">
            {process.map((p, i) => (
              <Reveal key={p.n} delay={i * 0.08}>
                <div className="relative">
                  <div className="relative h-18 w-18 rounded-full bg-white border-2 border-navy/10 grid place-items-center font-display text-xl font-bold text-navy">
                    {p.n}
                    <span className="absolute -inset-1 rounded-full border border-copper/30" />
                  </div>
                  <h3 className="mt-5 font-display font-bold text-navy">{p.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{p.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- BIM + LEAN ---------- */
function BimLean() {
  const bim = [
    "Coordinación técnica",
    "Visualización del proyecto",
    "Detección temprana de interferencias",
    "Mejor control de documentación",
  ];
  const lean = [
    "Reducción de desperdicios",
    "Planificación por hitos",
    "Mejora continua",
    "Mayor control de tiempos y costos",
  ];
  return (
    <section id="metodologia" className="section-y bg-navy-deep text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.07]" style={{
        backgroundImage: "linear-gradient(var(--color-copper) 1px, transparent 1px), linear-gradient(90deg, var(--color-copper) 1px, transparent 1px)",
        backgroundSize: "60px 60px",
      }} />
      <div className="container-x relative">
        <Reveal className="max-w-2xl">
          <span className="eyebrow">— BIM + Lean Construction</span>
          <h2 className="mt-4 text-3xl md:text-4xl font-bold text-white">
            Metodología moderna para proyectos más eficientes
          </h2>
          <p className="mt-4 text-white/70">
            Aplicamos principios de planificación colaborativa, control visual, optimización de
            recursos y coordinación técnica para reducir retrabajos, mejorar la comunicación y
            asegurar decisiones oportunas durante todo el ciclo del proyecto.
          </p>
        </Reveal>

        <div className="mt-14 grid md:grid-cols-2 gap-6">
          {[
            { icon: Layers, title: "BIM", items: bim },
            { icon: TrendingUp, title: "Lean Construction", items: lean },
          ].map((block, i) => (
            <Reveal key={block.title} delay={i * 0.1}>
              <div className="h-full rounded-2xl border border-white/10 bg-white/5 backdrop-blur p-8">
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-md bg-copper grid place-items-center">
                    <block.icon className="h-5 w-5 text-white" />
                  </div>
                  <h3 className="font-display text-2xl font-bold">{block.title}</h3>
                </div>
                <ul className="mt-7 space-y-3">
                  {block.items.map((it) => (
                    <li key={it} className="flex items-start gap-3 text-white/85">
                      <CheckCircle2 className="h-5 w-5 text-copper-bright mt-0.5 shrink-0" />
                      <span>{it}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- PROJECTS ---------- */
function Projects() {
  const statusColor = (s: string) =>
    s === "Ejecutado"
      ? "bg-emerald-500/15 text-emerald-700 border-emerald-500/30"
      : s === "En gestión"
      ? "bg-copper/15 text-copper border-copper/30"
      : "bg-navy/10 text-navy border-navy/20";

  return (
    <section id="proyectos" className="section-y bg-surface">
      <div className="container-x">
        <Reveal className="max-w-2xl">
          <span className="eyebrow">— Portafolio</span>
          <h2 className="mt-4 text-3xl md:text-4xl font-bold text-navy">Proyectos seleccionados</h2>
          <p className="mt-4 text-muted-foreground">
            Una muestra de los proyectos en los que hemos participado, gestionado o asesorado.
          </p>
        </Reveal>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.05}>
              <article className="group h-full overflow-hidden rounded-xl border border-border bg-white transition hover:shadow-xl hover:shadow-navy/10">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={p.img}
                    alt={p.title}
                    width={1024}
                    height={768}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                  <span className={`absolute top-3 right-3 rounded-full border px-3 py-1 text-[11px] font-semibold backdrop-blur-md ${statusColor(p.status)}`}>
                    {p.status}
                  </span>
                </div>
                <div className="p-6">
                  <div className="text-[11px] font-semibold uppercase tracking-[0.15em] text-copper">{p.cat}</div>
                  <h3 className="mt-2 font-display font-bold text-navy text-lg">{p.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{p.desc}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- CTA MID ---------- */
function CtaMid() {
  return (
    <section className="relative py-24 overflow-hidden">
      <img src={ctaImg} alt="" width={1920} height={900} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-navy-deep/95 via-navy-deep/85 to-navy/80" />
      <div className="container-x relative text-center max-w-3xl">
        <Reveal>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-white">
            ¿Tienes un proyecto y no sabes por dónde empezar?
          </h2>
          <p className="mt-5 text-white/80 text-lg">
            Te ayudamos a convertir tu idea en un proyecto viable, seguro y correctamente gestionado
            desde el primer paso.
          </p>
          <a
            href={waLink(DEFAULT_WA_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-9 inline-flex items-center gap-3 rounded-md bg-copper px-8 py-4 text-base font-semibold text-white shadow-xl shadow-copper/30 transition hover:bg-copper-bright"
          >
            <MessageCircle className="h-5 w-5" /> Hablar por WhatsApp
          </a>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- WHY US ---------- */
function WhyUs() {
  return (
    <section className="section-y">
      <div className="container-x">
        <Reveal className="max-w-2xl">
          <span className="eyebrow">— Por qué CONGESPRO</span>
          <h2 className="mt-4 text-3xl md:text-4xl font-bold text-navy">Razones para trabajar con nosotros</h2>
        </Reveal>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {reasons.map((r, i) => (
            <Reveal key={r.title} delay={i * 0.05}>
              <div className="flex items-center gap-4 rounded-xl border border-border bg-white p-6 hover:border-copper/40 transition">
                <div className="h-12 w-12 rounded-md bg-copper/10 text-copper grid place-items-center shrink-0">
                  <r.icon className="h-5 w-5" />
                </div>
                <h3 className="font-display font-semibold text-navy">{r.title}</h3>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- FAQ ---------- */
function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="section-y bg-surface">
      <div className="container-x max-w-4xl">
        <Reveal className="text-center">
          <span className="eyebrow">— FAQ</span>
          <h2 className="mt-4 text-3xl md:text-4xl font-bold text-navy">Preguntas frecuentes</h2>
        </Reveal>

        <div className="mt-12 space-y-3">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={f.q} delay={i * 0.04}>
                <div className="rounded-xl border border-border bg-white overflow-hidden">
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="w-full flex items-center justify-between gap-4 p-5 text-left"
                  >
                    <span className="font-display font-semibold text-navy">{f.q}</span>
                    <span className="shrink-0 h-8 w-8 rounded-md bg-navy/5 text-navy grid place-items-center">
                      {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                    </span>
                  </button>
                  <div className={`grid transition-[grid-template-rows] duration-300 ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                    <div className="overflow-hidden">
                      <p className="px-5 pb-5 text-sm text-muted-foreground leading-relaxed">{f.a}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------- CONTACT ---------- */
function Contact() {
  const [form, setForm] = useState({
    nombre: "",
    telefono: "",
    servicio: serviceOptions[0],
    ubicacion: "",
    mensaje: "",
  });

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const msg = `Hola CONGESPRO, deseo solicitar información sobre un proyecto.

Nombre: ${form.nombre}
Teléfono: ${form.telefono}
Servicio: ${form.servicio}
Ubicación: ${form.ubicacion}
Mensaje: ${form.mensaje}`;
    window.open(waLink(msg), "_blank", "noopener,noreferrer");
  };

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm({ ...form, [k]: e.target.value });

  return (
    <section id="contacto" className="section-y">
      <div className="container-x grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
        <Reveal>
          <span className="eyebrow">— Contacto</span>
          <h2 className="mt-4 text-3xl md:text-4xl font-bold text-navy leading-tight">
            Conversemos sobre tu proyecto
          </h2>
          <p className="mt-5 text-muted-foreground">
            Cuéntanos qué necesitas construir, regularizar o gestionar. Un asesor podrá orientarte
            sobre los siguientes pasos.
          </p>

          <div className="mt-10 space-y-5">
            {[
              { icon: Phone, label: "WhatsApp", value: WHATSAPP_DISPLAY, href: waLink(DEFAULT_WA_MESSAGE) },
              { icon: MapPin, label: "Ubicación", value: "Santiago de Surco, Lima, Perú" },
              { icon: Clock, label: "Atención", value: "Lunes a sábado" },
            ].map((it) => (
              <div key={it.label} className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-md bg-navy text-white grid place-items-center shrink-0">
                  <it.icon className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-[0.15em] text-muted-foreground">{it.label}</div>
                  {it.href ? (
                    <a href={it.href} target="_blank" rel="noopener noreferrer" className="font-display font-semibold text-navy hover:text-copper">
                      {it.value}
                    </a>
                  ) : (
                    <div className="font-display font-semibold text-navy">{it.value}</div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <form
            onSubmit={onSubmit}
            className="rounded-2xl border border-border bg-white p-7 md:p-8 shadow-xl shadow-navy/5"
          >
            <div className="space-y-4">
              <Field label="Nombre">
                <input required value={form.nombre} onChange={set("nombre")} className={inputCls} placeholder="Tu nombre completo" />
              </Field>
              <Field label="Teléfono / WhatsApp">
                <input required value={form.telefono} onChange={set("telefono")} className={inputCls} placeholder="999 999 999" />
              </Field>
              <Field label="Tipo de servicio">
                <select value={form.servicio} onChange={set("servicio")} className={inputCls}>
                  {serviceOptions.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </Field>
              <Field label="Ubicación del proyecto">
                <input value={form.ubicacion} onChange={set("ubicacion")} className={inputCls} placeholder="Distrito / Ciudad" />
              </Field>
              <Field label="Mensaje">
                <textarea
                  rows={4}
                  value={form.mensaje}
                  onChange={set("mensaje")}
                  className={`${inputCls} resize-none`}
                  placeholder="Cuéntanos sobre tu proyecto…"
                />
              </Field>
            </div>
            <button type="submit" className="mt-6 w-full inline-flex items-center justify-center gap-2 rounded-md bg-copper px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-copper/25 transition hover:bg-copper-bright">
              <MessageCircle className="h-4 w-4" />
              Enviar consulta por WhatsApp
            </button>
            <p className="mt-3 text-center text-xs text-muted-foreground">
              Al enviar, se abrirá WhatsApp con tu mensaje prellenado.
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

const inputCls =
  "w-full rounded-md border border-input bg-white px-4 py-3 text-sm text-foreground outline-none transition focus:border-copper focus:ring-2 focus:ring-copper/15";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="text-xs font-semibold uppercase tracking-[0.12em] text-navy/80">{label}</span>
      <div className="mt-1.5">{children}</div>
    </label>
  );
}

/* ---------- FOOTER ---------- */
function Footer() {
  return (
    <footer className="bg-navy-deep text-white pt-16 pb-8">
      <div className="container-x">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 rounded-md bg-white p-1">
                <img src={logo.url} alt="CONGESPRO" className="h-full w-full object-contain" />
              </div>
              <div className="leading-tight">
                <div className="font-display font-bold">CONGESPRO</div>
                <div className="text-[10px] uppercase tracking-[0.18em] text-white/60">Constructora & Proyectos</div>
              </div>
            </div>
            <p className="mt-5 text-sm text-white/65 leading-relaxed">
              Constructora y gestión de proyectos para viviendas, multifamiliares, supervisión de
              obras y saneamiento físico legal.
            </p>
          </div>

          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.18em] text-copper">Navegación</div>
            <ul className="mt-5 space-y-2.5 text-sm text-white/75">
              {["Inicio", "Nosotros", "Servicios", "Proyectos", "Metodología", "Contacto"].map((l) => (
                <li key={l}>
                  <a href={`#${l.toLowerCase().replace("í", "i")}`} className="hover:text-copper transition">{l}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.18em] text-copper">Servicios</div>
            <ul className="mt-5 space-y-2.5 text-sm text-white/75">
              {services.slice(0, 6).map((s) => (
                <li key={s.title}>{s.title}</li>
              ))}
            </ul>
          </div>

          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.18em] text-copper">Contacto</div>
            <ul className="mt-5 space-y-3 text-sm text-white/75">
              <li className="flex items-start gap-2"><Phone className="h-4 w-4 mt-0.5 text-copper" />{WHATSAPP_DISPLAY}</li>
              <li className="flex items-start gap-2"><MapPin className="h-4 w-4 mt-0.5 text-copper" />Santiago de Surco, Lima, Perú</li>
              <li className="flex items-start gap-2"><Clock className="h-4 w-4 mt-0.5 text-copper" />Lunes a sábado</li>
            </ul>
            <a
              href={waLink(DEFAULT_WA_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-md bg-copper px-4 py-2.5 text-sm font-semibold text-white hover:bg-copper-bright transition"
            >
              <MessageCircle className="h-4 w-4" /> Escribir por WhatsApp
            </a>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/55">
          <div>© 2026 CONGESPRO. Todos los derechos reservados.</div>
          <div>Constructora y Gestión de Proyectos · Lima, Perú</div>
        </div>
      </div>
    </footer>
  );
}
