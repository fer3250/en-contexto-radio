import Image from "next/image";

const playlistId = "PLZIPP_6SRiQXu2nA4mAhq81uZTbL5Lt4t";
const whatsappPlaceholder = "https://wa.me/520000000000";

const topics = [
  "Política pública",
  "Sociedad",
  "Salud",
  "Cultura",
  "Seguridad",
  "Economía",
  "Medio ambiente",
  "Comunidad"
];

const editorialStats = [
  {
    kicker: "Estación",
    value: "105.1 FM",
    label: "Radio Fórmula Morelia"
  },
  {
    kicker: "Duración",
    value: "60 min",
    label: "Entrevista y análisis"
  }
];

export default function Home() {
  return (
    <main className="overflow-hidden">
      <section id="inicio" className="hero-canvas relative isolate min-h-[100svh] text-white">
        <Image
          src="/images/mario-hernandez-3.png"
          alt="Mario Hernández conduciendo En Contexto en cabina"
          width={1920}
          height={2160}
          priority
          className="hero-photo absolute right-0 top-0 -z-20 h-full w-[58vw] object-contain object-right-top"
        />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(3,22,43,0.97)_0%,rgba(3,22,43,0.9)_43%,rgba(3,22,43,0.52)_70%,rgba(3,22,43,0.16)_100%)]" />
        <div className="absolute inset-x-0 top-0 z-10 px-5 py-5 sm:px-8 lg:px-12">
          <header className="mx-auto flex max-w-7xl items-center justify-between">
            <a className="flex items-center gap-4" href="#inicio" aria-label="En Contexto inicio">
              <span className="rounded-full bg-white px-4 py-2">
                <Image
                  src="/images/radio-formula-morelia.svg"
                  alt="Radio Fórmula Morelia"
                  width={210}
                  height={68}
                  className="h-12 w-auto"
                />
              </span>
              <span className="hidden text-xs font-black uppercase tracking-[0.32em] text-blue-100 sm:block">
                En Contexto
              </span>
            </a>
            <nav className="hidden items-center gap-7 text-sm font-bold text-blue-50/90 md:flex">
              <a className="transition hover:text-white" href="#envivo">
                En vivo
              </a>
              <a className="transition hover:text-white" href="#programa">
                Programa
              </a>
              <a className="transition hover:text-white" href="#episodios">
                Episodios
              </a>
              <a className="transition hover:text-white" href="#contacto">
                Contacto
              </a>
            </nav>
          </header>
        </div>

        <div className="mx-auto flex min-h-[100svh] max-w-7xl items-end px-5 pb-10 pt-28 sm:px-8 lg:px-12 lg:pb-16">
          <div className="hero-copy max-w-3xl">
            <p className="mb-5 text-xs font-black uppercase tracking-[0.38em] text-orange-200">
              Radio Fórmula Morelia 105.1 FM
            </p>
            <h1 className="editorial-display text-6xl font-black leading-[0.88] tracking-[-0.075em] sm:text-8xl lg:text-[8.7rem]">
              En Contexto
            </h1>
            <p className="mt-5 max-w-2xl text-2xl font-semibold leading-tight text-white sm:text-4xl">
              Conversaciones públicas para entender Morelia y Michoacán.
            </p>
            <p className="mt-6 max-w-xl text-base leading-7 text-blue-50/86 sm:text-lg">
              Mario Hernández entrevista a funcionarios, especialistas, activistas y voces relevantes sobre los temas
              que mueven la agenda local.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a className="action-primary" href="#envivo">
                Escuchar en vivo
              </a>
              <a className="action-secondary" href="#episodios">
                Ver episodios
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="envivo" className="relative bg-[var(--formula-blue-dark)] px-5 py-14 text-white sm:px-8 lg:px-12">
        <div className="live-band mx-auto max-w-7xl">
          <div className="grid gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:items-center">
            <div>
              <p className="eyebrow text-orange-200">En vivo</p>
              <h2 className="editorial-display mt-3 text-4xl font-black leading-[0.96] tracking-[-0.045em] sm:text-6xl">
                Escucha en Vivo Radio Fórmula Morelia.
              </h2>
              <div className="mt-8 grid max-w-lg grid-cols-2 divide-x divide-white/15 border-y border-white/15">
                {editorialStats.map((item) => (
                  <div key={item.label} className="py-5 pr-5 last:pl-5">
                    <p className="text-[0.68rem] font-black uppercase tracking-[0.28em] text-orange-200">{item.kicker}</p>
                    <p className="mt-1 text-3xl font-black">{item.value}</p>
                    <p className="mt-1 text-xs font-bold uppercase tracking-[0.18em] text-blue-100">{item.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="live-console">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm font-black uppercase tracking-[0.24em] text-[var(--mimorelia-orange)]">
                    Horario
                  </p>
                  <p className="mt-2 text-4xl font-black tracking-[-0.04em] text-[var(--formula-blue-dark)]">
                    Lunes a Viernes
                  </p>
                  <p className="text-2xl font-bold text-slate-700">16:00 horas</p>
                </div>
                <Image
                  src="/images/radio-formula-morelia.svg"
                  alt="Radio Fórmula Morelia"
                  width={310}
                  height={100}
                  className="h-20 w-auto"
                />
              </div>
              <div className="mt-7 border-t border-slate-200 pt-6">
                <p className="mb-3 text-sm font-black uppercase tracking-[0.2em] text-slate-500">Transmisión</p>
                <audio
                  className="radio-player w-full"
                  controls
                  preload="none"
                  src="https://stream9.mexiserver.com:8090/stream"
                >
                  Tu navegador no soporta audio en HTML5.
                </audio>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="programa" className="section-reveal bg-[var(--paper)] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          <div className="max-w-xl">
            <p className="eyebrow text-[var(--mimorelia-orange)]">El programa</p>
            <h2 className="editorial-display mt-4 text-5xl font-black leading-[0.95] tracking-[-0.06em] text-[var(--formula-blue-dark)] sm:text-7xl">
              Una mesa para poner las cosas en contexto.
            </h2>
          </div>
          <div className="border-l border-slate-300 pl-7">
            <p className="text-2xl font-semibold leading-10 text-slate-800">
              En Contexto abre el micrófono a quienes participan en la vida pública, social y cultural de Michoacán.
              Cada entrevista busca explicar problemas, contrastar ideas y acercar soluciones a la audiencia.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              {topics.map((topic) => (
                <span key={topic} className="topic-chip">
                  {topic}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-reveal bg-white px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-center">
          <div className="relative">
            <div className="absolute -bottom-5 -right-5 h-full w-full bg-[var(--mimorelia-orange)]" />
            <Image
              src="/images/mario-hernandez-2.png"
              alt="Retrato de Mario Hernández"
              width={1584}
              height={2160}
              className="relative h-[34rem] w-full object-cover object-top grayscale"
            />
          </div>
          <div className="lg:pl-12">
            <p className="eyebrow text-[var(--mimorelia-orange)]">Conduce</p>
            <h2 className="editorial-display mt-4 text-5xl font-black tracking-[-0.055em] text-[var(--formula-blue-dark)] sm:text-7xl">
              Mario Hernández
            </h2>
            <p className="mt-7 max-w-2xl text-xl leading-9 text-slate-700">
              Periodista y analista político con amplia trayectoria en medios de Morelia. Fue director de radio en
              SMRTV, y su carrera le otorga una visión única del panorama público y social de la ciudad.
            </p>
            <blockquote className="mt-10 border-l-4 border-[var(--formula-blue)] pl-6 text-2xl font-semibold leading-9 text-slate-950">
              Una conversación seria, local y abierta para escuchar a quienes tienen algo que aportar.
            </blockquote>
          </div>
        </div>
      </section>

      <section id="episodios" className="section-reveal bg-slate-950 px-5 py-20 text-white sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
            <div>
              <p className="eyebrow text-orange-200">Episodios anteriores</p>
              <h2 className="editorial-display mt-4 text-5xl font-black leading-[0.95] tracking-[-0.055em] sm:text-7xl">
                La entrevista vive después del aire.
              </h2>
            </div>
            <p className="max-w-2xl text-lg leading-8 text-slate-300">
              Revisa los bloques publicados en YouTube: temas, invitados y conversaciones recientes para quienes no
              pudieron escuchar el programa en vivo.
            </p>
          </div>

          <div className="video-frame mt-12">
            <iframe
              className="aspect-video w-full"
              src={`https://www.youtube.com/embed/videoseries?list=${playlistId}`}
              title="Playlist de En Contexto en YouTube"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
          <div className="mt-8 flex flex-col justify-between gap-5 border-t border-white/15 pt-6 sm:flex-row sm:items-center">
            <p className="max-w-xl text-sm leading-6 text-slate-400">
              Próxima mejora: fichas editoriales con título, tema, entrevistado y fecha original de transmisión.
            </p>
            <a className="action-secondary action-dark" href={`https://www.youtube.com/playlist?list=${playlistId}`} target="_blank" rel="noreferrer">
              Abrir playlist
            </a>
          </div>
        </div>
      </section>

      <section id="contacto" className="section-reveal contact-band px-5 py-20 text-white sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_0.7fr] lg:items-center">
          <div>
            <p className="eyebrow text-orange-100">Contacta a la producción</p>
            <h2 className="editorial-display mt-4 max-w-4xl text-5xl font-black leading-[0.95] tracking-[-0.055em] sm:text-7xl">
              Propón una entrevista o acerca una voz al programa.
            </h2>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-blue-50">
              Buscamos conversaciones con contexto, experiencia y relevancia para la audiencia de Morelia y Michoacán.
            </p>
          </div>
          <div className="lg:text-right">
            <a className="action-primary action-orange" href={whatsappPlaceholder}>
              Contactar por WhatsApp
            </a>
            <p className="mt-5 text-sm font-semibold text-blue-50/75">
              El enlace quedará listo cuando se confirme el número oficial.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
