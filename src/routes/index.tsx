import { createFileRoute } from "@tanstack/react-router";
import { Activity, Dumbbell, HeartPulse, Timer, X, ZoomIn } from "lucide-react";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import logo from "@/assets/logo.png";
import luisa from "@/assets/luisa.png";
import trainingPlan from "@/assets/platform/training-plan.webp";
import preTrainingWellness from "@/assets/platform/pre-training-wellness.webp";
import exerciseGuidance from "@/assets/platform/exercise-guidance.webp";
import postTrainingFeedback from "@/assets/platform/post-training-feedback.webp";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "LS Performance · Entrenamiento personal online" },
      {
        name: "description",
        content:
          "Entrenamiento personal online con Luisa Severo: planificación individualizada, contacto semanal y seguimiento de tu evolución.",
      },
      { property: "og:title", content: "LS Performance · Entrenamiento personal online" },
      {
        property: "og:description",
        content:
          "Planificación individualizada, contacto semanal y ajustes adaptados a tu evolución.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const nav = [
  { href: "#areas", label: "Áreas" },
  { href: "#sobre-mi", label: "Sobre mí" },
  { href: "#como-funciona", label: "Cómo funciona" },
  { href: "#acompanamiento", label: "Acompañamiento" },
  { href: "#plataforma", label: "Plataforma" },
];

const areas = [
  {
    icon: HeartPulse,
    title: "Salud y calidad de vida",
    description: "Mejora tu condición física, autonomía y bienestar a través del ejercicio.",
  },
  {
    icon: Dumbbell,
    title: "Fuerza y composición corporal",
    description:
      "Desarrolla tu fuerza y trabaja tus objetivos con una planificación adaptada a ti.",
  },
  {
    icon: Timer,
    title: "Rendimiento deportivo",
    description: "Mejora tus capacidades físicas y complementa la preparación para tu deporte.",
  },
  {
    icon: Activity,
    title: "Readaptación física",
    description:
      "Retoma el entrenamiento de forma progresiva tras una lesión o un periodo de inactividad, respetando las indicaciones sanitarias cuando corresponda.",
  },
];

const steps = [
  {
    t: "Conocemos tu punto de partida",
    d: "Analizamos tus objetivos, historial, experiencia, rutina y disponibilidad para entrenar.",
  },
  {
    t: "Diseñamos tu planificación",
    d: "Elaboramos un programa individualizado, adaptado a tus necesidades y con una progresión adecuada.",
  },
  {
    t: "Seguimos tu entrenamiento",
    d: "Revisamos tus sesiones, cargas, sensaciones y dificultades para conocer tu respuesta al entrenamiento.",
  },
  {
    t: "Valoramos y ajustamos",
    d: "A través del seguimiento semanal, valoramos conjuntamente tus necesidades y realizamos los ajustes y adaptaciones necesarios.",
  },
];

const accompaniment = [
  {
    title: "Evaluación inicial y planificación individualizada",
    description:
      "Un programa de entrenamiento diseñado a partir de tus objetivos, necesidades y disponibilidad.",
  },
  {
    title: "Acceso a tu plataforma de seguimiento",
    description:
      "Consulta tus entrenamientos, instrucciones, registros e historial desde cualquier dispositivo compatible.",
  },
  {
    title: "Seguimiento de cada entrenamiento",
    description:
      "Cuestionario opcional de bienestar antes de entrenar y valoración del esfuerzo y sensaciones al finalizar cada sesión.",
  },
  {
    title: "Contacto individual semanal",
    description:
      "Cada semana mantenemos un contacto directo para resolver dudas, valorar tu evolución y detectar posibles necesidades de ajuste. Tú eliges cómo: videollamada, llamada de voz o mensajes.",
  },
  {
    title: "Soporte y adaptación del entrenamiento",
    description:
      "Orientación profesional durante el proceso y ajustes de la planificación cuando sea necesario.",
  },
];

const progressReports = [
  {
    title: "Informe mensual",
    description:
      "Una valoración de tu constancia, bienestar, sensaciones y progresos recientes. Identificamos qué está funcionando, qué conviene ajustar y cuáles serán tus próximos objetivos.",
  },
  {
    title: "Informe trimestral",
    description:
      "Un análisis más profundo de tu evolución acumulada, comparando periodos, identificando tendencias y valorando las adaptaciones para definir las prioridades del siguiente ciclo.",
  },
];

const platformSteps = [
  {
    image: trainingPlan,
    alt: "Pantalla de planificación con la lista de entrenamientos disponibles y el progreso semanal.",
    title: "Consulta tu planificación",
    description: "Accede a tus entrenamientos y consulta tu progreso semanal.",
  },
  {
    image: preTrainingWellness,
    alt: "Cuestionario de bienestar antes de entrenar, con una pregunta sobre el nivel de sueño y una escala del uno al cinco.",
    title: "Comparte cómo te encuentras",
    description: "Registra tu bienestar antes de empezar a entrenar.",
  },
  {
    image: exerciseGuidance,
    alt: "Ficha de press de pecho con imágenes de ejecución, repeticiones, esfuerzo y descanso.",
    title: "Entrena con orientación",
    description: "Consulta los ejercicios, las indicaciones y las pautas de esfuerzo.",
  },
  {
    image: postTrainingFeedback,
    alt: "Pantalla final de la sesión con una escala de esfuerzo y un campo de comentario opcional.",
    title: "Valora tu entrenamiento",
    description: "Registra cómo ha sido tu sesión y comparte tus comentarios.",
  },
];

const goals = [
  "Mejorar mi salud y condición física",
  "Ganar fuerza y masa muscular",
  "Mejorar mi composición corporal",
  "Volver a entrenar",
  "Mejorar mi rendimiento deportivo",
  "Otro",
];

const btn =
  "inline-flex min-h-12 items-center justify-center rounded-full bg-primary px-7 text-base font-semibold text-primary-foreground shadow-glow transition hover:bg-primary-glow hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
const field =
  "w-full rounded-xl border border-ring/75 bg-background/60 px-4 py-3 text-base text-foreground placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/40";

function Logo() {
  return (
    <span className="grid h-10 w-10 shrink-0 place-items-center">
      <img
        src={logo}
        alt="Logotipo LS Performance"
        className="h-full w-full object-contain brightness-[1.8]"
      />
    </span>
  );
}

function Index() {
  const [open, setOpen] = useState(false);
  const [notice, setNotice] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const [preview, setPreview] = useState<(typeof platformSteps)[number] | null>(null);
  const previewDialog = useRef<HTMLDialogElement>(null);
  const previewTrigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setHydrated(true);
  }, []);

  function followMobileLink(event: MouseEvent<HTMLAnchorElement>) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    const section = document.getElementById(event.currentTarget.hash.slice(1));
    const heading = section?.querySelector("h2");
    setOpen(false);
    if (!section || !heading) return;

    requestAnimationFrame(() => {
      heading.focus({ preventScroll: true });
      section.scrollIntoView();
    });
  }

  return (
    <div className="min-h-screen bg-background font-sans text-foreground antialiased">
      <header className="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
          <a href="#inicio" className="flex min-w-0 items-center gap-3">
            <Logo />
            <span className="truncate font-sans text-lg font-normal">Performance</span>
          </a>
          <nav className="hidden items-center gap-5 lg:flex xl:gap-8">
            {nav.map((n) => (
              <a
                key={n.href}
                href={n.href}
                className="text-sm font-medium text-muted-foreground transition hover:text-foreground"
              >
                {n.label}
              </a>
            ))}
            <a
              href="#contacto"
              className="rounded-full border border-primary-glow/50 px-5 py-2 text-sm font-semibold transition hover:bg-primary"
            >
              Solicitar información
            </a>
          </nav>
          <button
            className="grid h-11 w-11 place-items-center rounded-full border border-border lg:hidden"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            aria-controls="menu-movil"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            <span className="flex w-5 flex-col gap-1.5">
              <span
                className={`h-0.5 bg-foreground transition ${open ? "translate-y-2 rotate-45" : ""}`}
              />
              <span className={`h-0.5 bg-foreground transition ${open ? "opacity-0" : ""}`} />
              <span
                className={`h-0.5 bg-foreground transition ${open ? "-translate-y-2 -rotate-45" : ""}`}
              />
            </span>
          </button>
        </div>
        <nav
          id="menu-movil"
          aria-label="Navegación móvil"
          hidden={!open}
          className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-border bg-background px-5 py-4 lg:hidden"
        >
          {[...nav, { href: "#contacto", label: "Contacto" }].map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={followMobileLink}
              className="block py-3 text-base font-medium"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </header>

      <main>
        <section id="inicio" className="relative overflow-hidden bg-hero">
          <div className="mx-auto max-w-6xl px-5 pb-20 pt-16 md:pb-20 md:pt-20">
            <p className="mb-6 inline-block rounded-full border border-border bg-card/60 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-accent">
              Entrenamiento personal online
            </p>
            <h1 className="max-w-3xl text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl md:text-7xl">
              Entrenamiento personal online, <span className="text-accent">adaptado a ti.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">
              Una planificación diseñada para tus objetivos, con seguimiento profesional, contacto
              semanal y ajustes adaptados a tu evolución. Porque entrenar no es solo seguir una
              rutina, sino construir un proceso que evoluciona contigo.
            </p>
            <div className="mt-6 max-w-2xl border-l-2 border-primary-glow/60 pl-4">
              <p className="font-semibold">Luisa Severo</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Entrenadora personal · Máster en Alto Rendimiento Deportivo
              </p>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                Más de 10 años de experiencia profesional en entrenamiento personal, salud, fuerza y
                rendimiento deportivo.
              </p>
            </div>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a href="#contacto" className={btn}>
                Solicitar información
              </a>
              <a
                href="#acompanamiento"
                className="inline-flex min-h-12 items-center justify-center px-2 text-base font-medium text-muted-foreground hover:text-foreground"
              >
                Conoce el acompañamiento
              </a>
            </div>
          </div>
        </section>

        <section id="areas" className="scroll-mt-16 border-t border-border py-20 md:py-28">
          <div className="mx-auto max-w-6xl px-5">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">
              Áreas de entrenamiento
            </p>
            <h2
              tabIndex={-1}
              className="mt-3 max-w-3xl text-3xl font-bold tracking-tight md:text-5xl"
            >
              Diferentes objetivos, un enfoque individualizado.
            </h2>
            <div className="mt-10 grid gap-x-10 gap-y-7 sm:grid-cols-2">
              {areas.map(({ icon: Icon, title, description }) => (
                <article key={title} className="flex items-start gap-4 border-t border-border pt-5">
                  <Icon aria-hidden="true" className="mt-0.5 size-6 shrink-0 text-accent" />
                  <div>
                    <h3 className="font-bold">{title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="sobre-mi"
          className="scroll-mt-16 border-t border-border bg-card/40 py-20 md:py-28"
        >
          <div className="mx-auto grid max-w-6xl items-start gap-10 px-5 md:grid-cols-[minmax(0,280px)_minmax(0,1fr)] md:gap-x-14">
            <div className="mx-auto w-full max-w-[240px] md:max-w-[280px]">
              <div className="overflow-hidden rounded-3xl border border-border shadow-glow">
                <img
                  src={luisa}
                  alt="Luisa Severo, entrenadora personal"
                  className="h-auto w-full"
                />
              </div>
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">
                Detrás de LS Performance
              </p>
              <h2 tabIndex={-1} className="mt-3 text-3xl font-bold tracking-tight md:text-5xl">
                Luisa Severo
              </h2>
              <p className="mt-3 text-base font-medium text-muted-foreground">
                Entrenadora personal | Salud, fuerza y rendimiento deportivo
              </p>
              <div className="mt-8 space-y-5 text-base leading-relaxed text-foreground/85 md:text-lg">
                <p>
                  Soy graduada en Educación Física por la Universidade Federal do Rio Grande
                  (Brasil), con equivalencia académica de Grado reconocida oficialmente en España.
                </p>
                <p>
                  Mi trayectoria combina entrenamiento personal, salud, preparación física y alto
                  rendimiento deportivo, con experiencia en Brasil y España. Cuento también con
                  formación especializada en Salud Mental Colectiva.
                </p>
                <p>
                  Mi enfoque se basa en una planificación individualizada, el seguimiento
                  profesional y la adaptación del entrenamiento a las necesidades y evolución de
                  cada persona.
                </p>
              </div>
            </div>
            <div className="grid gap-4 md:col-span-2 md:grid-cols-3">
              <div className="rounded-2xl border border-border bg-card p-6">
                <p className="text-3xl font-extrabold text-accent">+10 años</p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  De experiencia profesional en Brasil y España
                </p>
              </div>
              <div className="rounded-2xl border border-border bg-card p-6">
                <p className="text-lg font-bold leading-snug">
                  Máster en Alto Rendimiento Deportivo
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  Sport Scientist · Universidad Europea — Escuela Universitaria Real Madrid
                </p>
              </div>
              <div className="rounded-2xl border border-border bg-card p-6">
                <p className="text-lg font-bold leading-snug">Experiencia multidisciplinar</p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  Entrenamiento personal, salud, fuerza y readaptación
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="como-funciona" className="scroll-mt-16 border-t border-border py-20 md:py-28">
          <div className="mx-auto max-w-6xl px-5">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">
              Cómo funciona
            </p>
            <h2
              tabIndex={-1}
              className="mt-3 max-w-2xl text-3xl font-bold tracking-tight md:text-5xl"
            >
              Un entrenamiento que evoluciona contigo
            </h2>
            <p className="mt-5 max-w-2xl text-lg text-muted-foreground">
              El seguimiento es continuo. No se trata de entregarte una rutina mensual y
              desaparecer, sino de acompañarte y revisar el proceso contigo.
            </p>
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map((s, i) => (
                <article
                  key={s.t}
                  className="rounded-2xl border border-border bg-card p-6 transition hover:border-primary-glow/40"
                >
                  <span className="text-4xl font-extrabold text-primary-glow">0{i + 1}</span>
                  <h3 className="mt-4 text-lg font-bold">{s.t}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.d}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="acompanamiento"
          className="scroll-mt-16 border-t border-border bg-card/40 py-20 md:py-28"
        >
          <div className="mx-auto max-w-6xl px-5">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">
              Qué incluye el acompañamiento
            </p>
            <h2 tabIndex={-1} className="mt-3 text-3xl font-bold tracking-tight md:text-5xl">
              Mucho más que una rutina de entrenamiento.
            </h2>
            <dl className="mt-8 grid gap-x-12 md:grid-cols-2">
              {accompaniment.map(({ title, description }) => (
                <div key={title} className="border-t border-border py-5">
                  <dt className="font-bold">{title}</dt>
                  <dd className="mt-1.5 leading-relaxed text-muted-foreground">{description}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-12 rounded-3xl border border-primary-glow/35 bg-card p-6 md:p-9">
              <h3 className="text-2xl font-bold tracking-tight text-accent">
                Informes individualizados de progreso
              </h3>
              <p className="mt-3 max-w-3xl leading-relaxed text-muted-foreground">
                Conoce tu evolución más allá de las cargas y las repeticiones, a través de una
                valoración profesional de tus entrenamientos, sensaciones y contexto.
              </p>
              <div className="mt-7 grid gap-6 md:grid-cols-2">
                {progressReports.map(({ title, description }) => (
                  <div key={title} className="border-t border-border pt-4">
                    <h4 className="font-bold">{title}</h4>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="plataforma" className="scroll-mt-16 border-t border-border py-20 md:py-28">
          <div className="mx-auto max-w-6xl px-5">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">
              Plataforma de seguimiento
            </p>
            <h2
              tabIndex={-1}
              className="mt-3 max-w-3xl text-3xl font-bold tracking-tight md:text-5xl"
            >
              Todo tu entrenamiento, en un solo lugar.
            </h2>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              Una plataforma online que facilita tu entrenamiento y me permite conocer mejor cómo
              estás respondiendo a cada sesión.
            </p>
            <ol className="mt-10 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
              {platformSteps.map((step, index) => (
                <li key={step.title} className="mx-auto w-full max-w-[360px] min-w-0">
                  <figure>
                    <button
                      type="button"
                      aria-label={`Ampliar captura: ${step.title}`}
                      aria-haspopup="dialog"
                      className="group relative block w-full cursor-zoom-in rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                      onClick={(event) => {
                        previewTrigger.current = event.currentTarget;
                        setPreview(step);
                        previewDialog.current?.showModal();
                      }}
                    >
                      <img
                        src={step.image}
                        alt={step.alt}
                        width={941}
                        height={1600}
                        loading="lazy"
                        decoding="async"
                        className="h-auto w-full rounded-2xl border border-border bg-card transition group-hover:border-primary-glow"
                      />
                      <ZoomIn
                        aria-hidden="true"
                        className="absolute right-2 top-2 size-8 rounded-full bg-background p-1.5 text-foreground"
                      />
                    </button>
                    <figcaption className="mt-4">
                      <h3 className="font-bold">
                        <span className="mr-2 text-accent">0{index + 1}</span>
                        {step.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {step.description}
                      </p>
                    </figcaption>
                  </figure>
                </li>
              ))}
            </ol>
            <dialog
              ref={previewDialog}
              aria-labelledby="titulo-captura"
              className="m-auto max-h-[92dvh] w-max max-w-[94vw] overflow-auto rounded-2xl border border-border bg-card p-3 text-foreground backdrop:bg-background/85 sm:p-4"
              onClose={() => {
                setPreview(null);
                previewTrigger.current?.focus();
              }}
            >
              <div className="mb-3 flex items-center justify-between gap-4">
                <h3 id="titulo-captura" className="text-sm font-bold">
                  {preview?.title}
                </h3>
                <form method="dialog">
                  <button
                    type="submit"
                    className="grid size-9 shrink-0 place-items-center rounded-full border border-ring/75 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                    aria-label="Cerrar captura"
                  >
                    <X aria-hidden="true" className="size-5" />
                  </button>
                </form>
              </div>
              {preview && (
                <img
                  src={preview.image}
                  alt={preview.alt}
                  width={941}
                  height={1600}
                  className="mx-auto h-auto max-h-[75dvh] w-auto max-w-full object-contain"
                />
              )}
            </dialog>
          </div>
        </section>

        <section id="contacto" className="scroll-mt-16 border-t border-border py-20 md:py-28">
          <div className="mx-auto max-w-2xl px-5">
            <h2 tabIndex={-1} className="text-3xl font-bold tracking-tight md:text-5xl">
              ¿Quieres empezar a entrenar conmigo?
            </h2>
            <p className="mt-5 text-lg text-muted-foreground">
              Déjame tus datos y hablamos sobre tus objetivos, cómo funciona el acompañamiento y
              cómo podemos trabajar juntos.
            </p>
            <p
              id="aviso-demostracion"
              className="mt-6 text-sm leading-relaxed text-muted-foreground"
            >
              Formulario de demostración. No guarda ni envía datos.
            </p>
            <form
              aria-describedby="aviso-demostracion"
              className="mt-5 rounded-3xl border border-border bg-card p-6 md:p-8"
              onSubmit={(e) => {
                e.preventDefault();
                setNotice(true);
              }}
            >
              <fieldset disabled={!hydrated} className="min-w-0 space-y-5">
                <label className="block">
                  <span className="mb-2 block text-sm font-semibold">Nombre</span>
                  <input required autoComplete="name" className={field} placeholder="Tu nombre" />
                </label>
                <label className="block">
                  <span className="mb-2 block text-sm font-semibold">Correo electrónico</span>
                  <input
                    type="email"
                    required
                    autoComplete="email"
                    className={field}
                    placeholder="tu@correo.com"
                  />
                </label>
                <label className="block">
                  <span className="mb-2 block text-sm font-semibold">
                    ¿Cuál es tu objetivo principal?
                  </span>
                  <select required defaultValue="" className={field}>
                    <option value="" disabled>
                      Selecciona una opción
                    </option>
                    {goals.map((g) => (
                      <option key={g} value={g}>
                        {g}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="block">
                  <span className="mb-2 block text-sm font-semibold">
                    Mensaje adicional{" "}
                    <span className="font-normal text-muted-foreground">(opcional)</span>
                  </span>
                  <textarea rows={4} className={field} placeholder="Cuéntame lo que quieras" />
                </label>
                <button type="submit" className={`${btn} w-full`}>
                  Solicitar información
                </button>
              </fieldset>
              <div role="status">
                {notice && (
                  <p className="mt-5 rounded-xl border border-border bg-muted p-4 text-sm text-muted-foreground">
                    Este formulario es una versión de prueba y todavía no envía información. Tus
                    datos no se han guardado ni enviado.
                  </p>
                )}
              </div>
            </form>
          </div>
        </section>
      </main>

      <footer className="border-t border-border py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-5 text-center sm:flex-row sm:justify-between sm:text-left">
          <div className="flex items-center gap-3">
            <Logo />
            <span className="font-sans font-normal">Performance</span>
          </div>
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} LS Performance · Luisa Severo
          </p>
        </div>
      </footer>
    </div>
  );
}
