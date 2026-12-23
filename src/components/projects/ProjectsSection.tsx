import { motion, useReducedMotion } from 'motion/react';
import { translate, type Language } from '../../i18n';
import { GlassButton } from '../liquid-glass/glass-button';

type Project = {
  id: string;
  title: string;
  categoryKey: string;
  bodyKey: string;
  image: string;
  fit: 'cover' | 'contain';
  bg: string;
  tech: string[];
  href: string;
  domain: string;
  foreign?: boolean;
};

const projects: Project[] = [
  {
    id: 'vet',
    title: 'Vet Anesthesia Pro',
    categoryKey: 'projects.vet.category',
    bodyKey: 'projects.vet.body',
    image: '/vet.png',
    fit: 'cover',
    bg: '#0A1628',
    tech: ['React', 'Node.js', 'PostgreSQL'],
    href: '#',
    domain: 'vetanesthesiapro.com',
  },
  {
    id: 'nexo',
    title: 'Nexo Delivery',
    categoryKey: 'projects.delivery.category',
    bodyKey: 'projects.delivery.body',
    image: '/nexo.webp',
    fit: 'contain',
    bg: '#0F1A0A',
    tech: ['Next.js', 'Prisma', 'Socket.io'],
    href: '#',
    domain: 'nexodelivery.app',
  },
  {
    id: 'glow',
    title: 'GlowApp',
    categoryKey: 'projects.glow.category',
    bodyKey: 'projects.glow.body',
    image: '/glowapp.webp',
    fit: 'contain',
    bg: '#1A0A1A',
    tech: ['React Native', 'Firebase'],
    href: '#',
    domain: 'yourglowapp.co',
    foreign: true,
  },
  {
    id: 'acheicasa',
    title: 'AcheiCasa.net',
    categoryKey: 'projects.home.category',
    bodyKey: 'projects.home.body',
    image: '/acheicasa.webp',
    fit: 'contain',
    bg: '#0A1A14',
    tech: ['Next.js', 'Maps API'],
    href: '#',
    domain: 'acheicasa.net',
  },
  {
    id: 'alugmotos',
    title: 'AlugMotos',
    categoryKey: 'projects.moto.category',
    bodyKey: 'projects.moto.body',
    image: '/alugmotos.webp',
    fit: 'contain',
    bg: '#050A1A',
    tech: ['Angular', 'Node.js'],
    href: '#',
    domain: 'alugmotos.com.br',
  },
  {
    id: 'entregaboy',
    title: 'EntregaBoy',
    categoryKey: 'projects.delivery.category',
    bodyKey: 'projects.eboy.body',
    image: '/icons/entregaboy.png',
    fit: 'contain',
    bg: '#111111',
    tech: [],
    href: 'https://entregaboy.com.br',
    domain: 'entregaboy.com.br',
  },
  {
    id: 'anuncicar',
    title: 'AnunciCar',
    categoryKey: 'projects.car.category',
    bodyKey: 'projects.car.body',
    image: '/icons/anuncicar.png',
    fit: 'cover',
    bg: '#0E3A44',
    tech: ['TanStack', 'React Native'],
    href: 'https://anuncicar.com/',
    domain: 'anuncicar.com',
  },
  {
    id: 'marlos',
    title: 'Marlos Cardoso',
    categoryKey: 'projects.marlos.category',
    bodyKey: 'projects.marlos.body',
    image: '/marloscardoso.png',
    fit: 'contain',
    bg: '#2B1014',
    tech: ['TanStack Start', 'React', 'PostgreSQL'],
    href: 'https://marloscardoso.com',
    domain: 'marloscardoso.com',
  },
];

type ProjectsSectionProps = {
  language: Language;
};

export default function ProjectsSection({ language }: ProjectsSectionProps) {
  const shouldReduceMotion = useReducedMotion() ?? false;
  const t = (key: string) => translate(language, key);

  const reveal = (index = 0) => shouldReduceMotion ? {} : {
    initial: { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '0px 0px -12% 0px' },
    transition: { duration: 0.6, delay: Math.min(index * 0.04, 0.2), ease: [0.22, 1, 0.36, 1] as const },
  };

  return (
    <section id="projetos" className="relative overflow-clip border-y border-[#0B1730] bg-[#14213D] py-24 md:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 right-[-10%] h-[420px] w-[420px] rounded-full bg-[#2B4C8C]/35 blur-[110px]" />
        <div className="absolute bottom-[-180px] left-[-8%] h-[380px] w-[380px] rounded-full bg-[#E7E3DC]/10 blur-[120px]" />
        <div
          className="absolute inset-0 opacity-[0.12]"
          style={{ backgroundImage: 'radial-gradient(rgba(231, 227, 220, 0.8) 1px, transparent 0)', backgroundSize: '24px 24px' }}
        />
      </div>

      <div className="relative mx-auto max-w-[1200px] px-6">
        <motion.div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between" {...reveal()}>
          <div>
            <span className="font-mono text-[12px] font-medium uppercase tracking-[1.5px] text-[#E7E3DC]/55">
              {t('projects.eyebrow')}
            </span>
            <h2 className="mt-4 max-w-[820px] font-display text-[34px] font-[800] uppercase leading-[0.96] tracking-[-0.04em] text-[#FFFFFF] min-[380px]:text-[38px] sm:text-[54px] lg:text-[68px]">
              {t('projects.title')}
            </h2>
          </div>
          <span aria-hidden="true" className="hidden font-display text-[92px] font-extrabold leading-none tracking-[-0.07em] text-[#E7E3DC]/15 lg:block">
            {String(projects.length).padStart(2, '0')}
          </span>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:mt-14 lg:grid-cols-2">
          {projects.map((project, index) => (
            <motion.article key={project.id} aria-labelledby={`project-${project.id}-title`} className="h-full" {...reveal(index)}>
              <div className="group flex h-full flex-col overflow-hidden rounded-[28px] border border-[#FFFFFF]/10 bg-[#0E1A31]/90 shadow-[0_18px_50px_rgba(0,0,0,0.16)] transition-[transform,border-color,background-color,box-shadow] duration-500 ease-out hover:-translate-y-1 hover:border-[#FFFFFF]/25 hover:bg-[#12213C] hover:shadow-[0_26px_70px_rgba(0,0,0,0.32)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:flex-row">
                <div
                  className="relative aspect-[16/10] w-full shrink-0 overflow-hidden sm:aspect-auto sm:min-h-[300px] sm:w-[44%]"
                  style={{ backgroundColor: project.bg }}
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    decoding="async"
                    className={`absolute inset-0 h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100 ${
                      project.fit === 'contain' ? 'object-contain p-5 sm:p-6' : 'object-cover'
                    }`}
                  />
                  <div className="pointer-events-none absolute inset-x-0 top-0 flex flex-wrap items-start justify-between gap-2 p-3">
                    <span className="whitespace-nowrap rounded-full border border-[#FFFFFF]/20 bg-[#0B1730]/65 px-2.5 py-1 font-mono text-[10px] font-medium tracking-[1px] text-[#FFFFFF]/90 backdrop-blur-md">
                      {String(index + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
                    </span>
                    {project.foreign && (
                      <span className="flex items-center gap-2 whitespace-nowrap rounded-full border border-[#FFFFFF]/20 bg-[#0B1730]/65 px-2.5 py-1 font-mono text-[10px] text-[#FFFFFF]/90 backdrop-blur-md">
                        <span className="h-1.5 w-1.5 rounded-full bg-sky-300" />
                        {t('projects.foreign')}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-5 sm:p-6 lg:p-7">
                  <span className="font-mono text-[11px] font-medium uppercase leading-tight tracking-[1.4px] text-[#E7E3DC]/50">
                    {translate(language, project.categoryKey)}
                  </span>
                  <h3
                    id={`project-${project.id}-title`}
                    className="mt-2.5 font-display text-[24px] font-[700] leading-[1.08] tracking-[-0.03em] text-[#FFFFFF] lg:text-[28px]"
                  >
                    {project.title}
                  </h3>
                  <p className="mt-3 font-sans text-[15px] leading-[24px] text-[#E7E3DC]/65">
                    {translate(language, project.bodyKey)}
                  </p>

                  {project.tech.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.tech.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-[#FFFFFF]/10 bg-[#FFFFFF]/[0.05] px-2.5 py-1 font-mono text-[11px] font-medium tracking-[0.3px] text-[#E7E3DC]/70"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-2 pt-6">
                    {project.href !== '#' ? (
                      <>
                        <GlassButton
                          asChild
                          material="tinted"
                          size="md"
                          pull={false}
                          className="bg-[#E7E3DC] font-mono tracking-[0.65px] text-[#14213D]"
                        >
                          <a href={project.href} target="_blank" rel="noreferrer">
                            {t('projects.view')}
                          </a>
                        </GlassButton>
                        <span className="font-mono text-[12px] text-[#E7E3DC]/45">{project.domain}</span>
                      </>
                    ) : (
                      <span className="inline-flex h-10 items-center rounded-full border border-[#FFFFFF]/15 px-5 font-mono text-[13px] font-medium tracking-[0.65px] text-[#E7E3DC]/60">
                        {project.domain}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
