'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import {
  OFFICIAL_WHATSAPP_URL,
  NAV_ITEMS,
  HERO_STATS,
  PROGRAMS,
  DIFERENCIAIS,
  TESTIMONIALS,
  ADDITIONAL_TESTIMONIALS,
  CONTACT_INFO,
  buildWhatsAppUrl,
  filterProgramsByCategory,
  type ProgramCard,
} from '@/lib/studio-data';

function WhatsAppSvg({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.359 5.016L2 22l5.141-1.344c1.484.813 3.172 1.25 4.89 1.25 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.828 14.125c-.25.703-1.453 1.344-2.016 1.422-.531.078-1.203.109-1.953-.125-.453-.141-1.047-.344-1.797-.672-3.156-1.359-5.219-4.547-5.375-4.766-.156-.203-1.281-1.703-1.281-3.25s.813-2.313 1.094-2.625c.281-.313.625-.391.828-.391.203 0 .406.016.594.016.188 0 .438-.078.688.516.25.609.859 2.094.938 2.25.078.156.125.344.031.547-.094.203-.141.328-.297.5-.156.172-.313.391-.453.516-.141.141-.297.297-.125.594.172.297.766 1.266 1.641 2.047 1.125 1.016 2.078 1.328 2.375 1.484.297.156.469.125.641-.078.172-.203.75-.875.953-1.172.203-.297.406-.25.672-.156.266.094 1.703.813 1.984.953.281.141.469.219.547.344.078.125.078.719-.172 1.422z" />
    </svg>
  );
}

function DiferencialSvg({ type }: { type: 'cref' | 'group' | 'posture' }) {
  if (type === 'cref') {
    return (
      <svg className="w-8 h-8 text-white" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2L2 6.5l10 4.5 10-4.5L12 2zm0 7L5.5 6.5 12 4l6.5 2.5L12 9zm0 2.5c-2.67 0-8 1.34-8 4v4.5h16v-4.5c0-2.66-5.33-4-8-4zm1 6.5h-2v-2H9v-2h2v-2h2v2h2v2h-2v2z" />
      </svg>
    );
  }
  if (type === 'group') {
    return (
      <svg className="w-8 h-8 text-white" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" />
      </svg>
    );
  }
  return (
    <svg className="w-8 h-8 text-white" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M10.5 2.5a2 2 0 1 1 0 4 2 2 0 0 1 0-4zM5 8h11v2h-3.5v11.5h-2V15h-1v6.5h-2V10H5V8zm13 0h2.5v1.5H18V8zm0 3h2.5v1.5H18V11zm0 3h2.5v1.5H18V14zm0 3h2.5v1.5H18V17zm0 3h2.5v1.5H18V20z" />
    </svg>
  );
}

export default function StudioLandingPage() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const [selectedProgram, setSelectedProgram] = useState<ProgramCard | null>(null);
  const [showAllProgramsInfo, setShowAllProgramsInfo] = useState(false);
  const [showMoreTestimonials, setShowMoreTestimonials] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string>('todos');

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      return;
    }
    const elements = document.querySelectorAll('.scroll-reveal-item');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('opacity-100', 'translate-y-0');
            entry.target.classList.remove('opacity-0', 'translate-y-4');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [showMoreTestimonials, showAllProgramsInfo, activeCategory]);

  const visiblePrograms = filterProgramsByCategory(PROGRAMS, activeCategory);
  const visibleTestimonials = showMoreTestimonials
    ? [...TESTIMONIALS, ...ADDITIONAL_TESTIMONIALS]
    : TESTIMONIALS;

  return (
    <div className="min-h-screen bg-[#08080a] text-white selection:bg-[#e50914] selection:text-white">
      {/* =====================================================================
          1. HEADER FIXO (GLASSMORPHISM - SEM MENU HAMBÚRGUER NO MOBILE)
          ===================================================================== */}
      <header
        id="topo"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#08080a]/92 backdrop-blur-[14px] border-b border-[#ff1e27]/35 shadow-[0_10px_30px_rgba(0,0,0,0.75)]'
            : 'bg-[#0c0d11]/82 backdrop-blur-[14px] border-b border-white/8'
        }`}
      >
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 h-[68px] md:h-[78px] flex items-center justify-between gap-4">
          {/* Esquerda: Logo estilizada STUDIO MARCO LOPES PREMIUM */}
          <a
            href="#topo"
            className="flex items-center shrink-0 transition-transform duration-300 hover:scale-[1.03]"
            aria-label="Studio Marco Lopes Premium - Início"
          >
            <Image
              src="/assets/aistudio/Log_tipo_Premium_Studio_Marco_Lopes_8fa7e351.png"
              alt="STUDIO MARCO LOPES PREMIUM"
              width={240}
              height={98}
              priority
              referrerPolicy="no-referrer"
              className="h-[42px] sm:h-[48px] md:h-[54px] w-auto object-contain drop-shadow-[0_2px_12px_rgba(229,9,20,0.38)]"
            />
          </a>

          {/* Centro: Links de navegação (ocultação limpa no mobile sem menu hambúrguer) */}
          <nav aria-label="Navegação Principal" className="hidden md:flex items-center gap-7 lg:gap-8">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-[14.5px] font-medium text-[#d8dce6] hover:text-white transition-all duration-300 whitespace-nowrap shrink-0 relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-[#ff1e27] after:transition-all after:duration-300 hover:after:w-full"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Direita: Botão Área do Aluno + Botão vermelho FALE CONOSCO + Ícone WhatsApp verde + Telefone e Horário */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* Botão de Destaque: ÁREA DO ALUNO */}
            <a
              href="https://alunostudiomarcolopes.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 sm:px-4 py-2 sm:py-2.5 rounded-[7px] border border-[#d91e2a]/70 bg-[#d91e2a]/15 hover:bg-[#d91e2a]/30 text-[#ff4d5a] hover:text-white font-[family-name:var(--font-montserrat)] font-extrabold text-[11px] sm:text-[12.5px] tracking-[0.03em] uppercase shadow-[0_0_14px_rgba(217,30,42,0.35)] hover:shadow-[0_0_24px_rgba(217,30,42,0.65)] hover:-translate-y-0.5 transition-all duration-300 whitespace-nowrap shrink-0 group"
            >
              <span>ÁREA DO ALUNO</span>
              <span className="w-2 h-2 rounded-full bg-[#d91e2a] shadow-[0_0_6px_#d91e2a] group-hover:scale-125 transition-transform animate-pulse" />
            </a>

            <a
              href={OFFICIAL_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-[7px] bg-gradient-to-b from-[#ff1e27] to-[#e50914] text-white font-[family-name:var(--font-montserrat)] font-extrabold text-[11.5px] sm:text-[13px] tracking-[0.04em] uppercase shadow-[0_0_18px_rgba(229,9,20,0.45)] hover:-translate-y-0.5 hover:shadow-[0_6px_24px_rgba(255,30,39,0.68)] transition-all duration-300 whitespace-nowrap shrink-0"
            >
              FALE CONOSCO
            </a>

            <a
              href={OFFICIAL_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 group whitespace-nowrap shrink-0"
              aria-label="Chamar no WhatsApp (61) 99819-6191"
            >
              <span className="text-[#25d366] drop-shadow-[0_0_8px_rgba(37,211,102,0.45)] group-hover:scale-110 transition-transform duration-300">
                <WhatsAppSvg className="w-6 h-6 sm:w-7 sm:h-7" />
              </span>
              <div className="hidden lg:flex flex-col leading-[1.18]">
                <span className="font-[family-name:var(--font-montserrat)] font-extrabold text-[15.5px] text-white tracking-tight">
                  {CONTACT_INFO.phoneDisplay}
                </span>
                <span className="text-[11.5px] text-[#a0a4b0] font-medium">
                  {CONTACT_INFO.hoursShort}
                </span>
              </div>
            </a>
          </div>
        </div>
      </header>

      <main>
        {/* ===================================================================
            2. SEÇÃO HERO
            =================================================================== */}
        <section className="relative pt-[68px] md:pt-[78px] bg-[#08080a] overflow-hidden border-b border-white/6">
          {/* Background glow radial e imagem do Personal Trainer à direita com mesclagem suave */}
          <div className="absolute inset-x-0 top-[68px] md:top-[78px] bottom-0 pointer-events-none z-0">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_42%,rgba(229,9,20,0.24)_0%,transparent_58%)]" />
            <Image
              src="/assets/aistudio/hero_8a2ab90c.jpg"
              alt="Personal Trainer Marco Lopes em estúdio escuro com iluminação vermelha"
              width={1376}
              height={768}
              priority
              referrerPolicy="no-referrer"
              className="w-full lg:w-[76%] h-full object-cover object-[76%_top] ml-auto opacity-45 lg:opacity-100 [mask-image:linear-gradient(to_right,transparent_0%,rgba(0,0,0,0.45)_22%,black_46%)]"
            />
            {/* Scrims de contraste para leitura impecável e fusão nas bordas */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#08080a] via-[#08080a]/82 lg:via-[#08080a]/42 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#121419] via-[#0f1014]/70 to-transparent" />
          </div>

          <div className="relative z-10 max-w-[1240px] mx-auto px-4 sm:px-6 py-10 sm:py-14 lg:py-[56px]">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8">
              {/* Coluna Esquerda */}
              <div className="lg:col-span-7 max-w-[610px]">
                <h1 className="font-[family-name:var(--font-montserrat)] font-black italic uppercase text-[32px] sm:text-[46px] lg:text-[56px] leading-[1.04] tracking-[-0.015em] text-white mb-4 drop-shadow-[0_6px_28px_rgba(0,0,0,0.9)]">
                  SUA JORNADA
                  <br />
                  DE{' '}
                  <span className="text-[#e50914] drop-shadow-[0_0_25px_rgba(229,9,20,0.5)]">
                    EVOLUÇÃO
                  </span>
                  <br />
                  COMEÇA AQUI
                </h1>

                <p className="text-[15.5px] sm:text-[17.5px] text-[#d6d9e2] font-normal leading-[1.48] mb-7 max-w-[530px]">
                  Orientação técnica e segura em Formosa com o Personal Trainer Marco Lopes (CREF 014194/GO)
                </p>

                {/* Grupo de CTAs */}
                <div className="flex flex-wrap items-center gap-3.5 mb-10">
                  <a
                    href={OFFICIAL_WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-[8px] bg-gradient-to-b from-[#ff1e27] to-[#e50914] border border-[#ff6b70]/45 text-white font-bold text-[15px] shadow-[0_0_24px_rgba(229,9,20,0.48)] hover:-translate-y-1.5 hover:shadow-[0_12px_32px_rgba(229,9,20,0.65)] transition-all duration-300 whitespace-nowrap shrink-0"
                  >
                    <span>Agendar Aula Experimental</span>
                    <span aria-hidden="true" className="text-[16px] leading-none">
                      ↗
                    </span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setVideoModalOpen(true)}
                    className="inline-flex items-center justify-center px-6 py-3.5 rounded-[8px] bg-[#16171c]/75 backdrop-blur-[14px] border border-white/35 text-white font-semibold text-[15px] hover:-translate-y-1.5 hover:border-[#ff1e27] hover:shadow-[0_0_20px_rgba(229,9,20,0.35)] transition-all duration-300 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Assista ao Vídeo
                  </button>
                </div>

                {/* Barra de Estatísticas (3 colunas separadas por linhas verticais sutis) */}
                <div className="grid grid-cols-3 gap-4 sm:gap-7 pt-1 max-w-[560px]">
                  {HERO_STATS.map((stat, idx) => (
                    <div
                      key={stat.id}
                      className={`${
                        idx < HERO_STATS.length - 1
                          ? 'border-r border-white/15 pr-3 sm:pr-6'
                          : ''
                      }`}
                    >
                      <div
                        className={`font-[family-name:var(--font-montserrat)] font-extrabold text-[26px] sm:text-[36px] lg:text-[40px] leading-[1.05] tracking-tight tabular-nums mb-1.5 ${
                          stat.isFullRed
                            ? 'text-[#e50914] drop-shadow-[0_0_16px_rgba(229,9,20,0.35)]'
                            : 'text-white'
                        }`}
                      >
                        {stat.valuePrefix}
                        {stat.valueHighlight ? (
                          <span className="text-[#e50914] drop-shadow-[0_0_16px_rgba(229,9,20,0.35)]">
                            {stat.valueHighlight}
                          </span>
                        ) : null}
                      </div>
                      <p className="text-[12px] sm:text-[13.5px] text-[#c7cbd6] leading-[1.32] whitespace-pre-line">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Coluna Direita (espaço visual para a foto dramática do Marco Lopes) */}
              <div className="hidden lg:block lg:col-span-5 min-h-[430px]" aria-hidden="true" />
            </div>
          </div>
        </section>

        {/* ===================================================================
            3. SEÇÃO NOSSOS PROGRAMAS (#treinos)
            =================================================================== */}
        <section
          id="treinos"
          className="bg-gradient-to-b from-[#13151b] to-[#101217] pt-11 pb-9"
        >
          <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <h2 className="font-[family-name:var(--font-montserrat)] font-extrabold text-[24px] sm:text-[30px] text-white tracking-tight">
                Nossos Programas
              </h2>

              <button
                type="button"
                onClick={() => setShowAllProgramsInfo((prev) => !prev)}
                className="inline-flex items-center gap-1.5 text-[14.5px] font-semibold text-[#ff1e27] hover:text-[#ff4950] transition-all duration-300 hover:translate-x-1 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>
                  {showAllProgramsInfo
                    ? 'Ocultar comparativo de programas'
                    : 'Ver todos os programas'}
                </span>
                <span aria-hidden="true">→</span>
              </button>
            </div>

            {showAllProgramsInfo && (
              <div className="mb-6 p-4 rounded-xl bg-[#16171c]/85 border border-[#ff1e27]/45 shadow-[0_0_20px_rgba(229,9,20,0.2)] flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  {[
                    { id: 'todos', label: 'Todos (4)' },
                    { id: 'hipertrofia', label: 'Força & Hipertrofia' },
                    { id: 'emagrecimento', label: 'Emagrecimento' },
                    { id: 'consultoria', label: 'Consultoria' },
                    { id: 'longevidade', label: 'Programa 60+' },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveCategory(tab.id)}
                      className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all duration-300 whitespace-nowrap shrink-0 cursor-pointer ${
                        activeCategory === tab.id
                          ? 'bg-[#e50914] text-white shadow-[0_0_14px_rgba(229,9,20,0.45)]'
                          : 'bg-white/6 text-[#a0a4b0] hover:text-white'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
                <span className="text-xs text-[#a0a4b0]">
                  Clique em qualquer programa para agendar sua Aula Experimental pelo WhatsApp
                </span>
              </div>
            )}

            {/* Grid de 4 Cards verticais */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {visiblePrograms.map((prog) => (
                <a
                  key={prog.id}
                  href={OFFICIAL_WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative h-[250px] rounded-[12px] overflow-hidden neon-card flex flex-col justify-end"
                >
                  {/* Imagem de fundo extraída fielmente da referência */}
                  <svg
                    viewBox={prog.cropViewBox}
                    preserveAspectRatio="xMidYMid slice"
                    className="absolute inset-x-0 top-0 h-[195px] w-full z-0 transition-transform duration-500 group-hover:scale-105"
                    role="img"
                    aria-label={prog.title}
                  >
                    <image
                      href="/assets/aistudio/Gemini_Generated_Image_jsthycjsthycjsth_7df4dee0.jpg"
                      width="1696"
                      height="2528"
                    />
                  </svg>

                  {/* Overlay gradiente escuro suave unindo a foto ao rodapé do card */}
                  <div className="absolute inset-0 z-10 bg-[linear-gradient(180deg,rgba(8,8,10,0)_0%,rgba(8,8,10,0.18)_46%,rgba(8,8,10,0.94)_74%,#08080a_100%)]" />

                  {/* Textos na base idênticos à imagem de referência */}
                  <div className="relative z-20 px-4 pb-4 pt-6 flex flex-col justify-end">
                    <h3 className="font-[family-name:var(--font-montserrat)] font-extrabold text-[19px] text-white leading-tight mb-1">
                      {prog.title}
                    </h3>
                    <p className="text-[13.5px] text-[#c4c8d4] font-normal">
                      {prog.subtitle}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* ===================================================================
            4. FAIXA DIFERENCIAL ÚNICO (#diferencial)
            =================================================================== */}
        <section
          id="diferencial"
          className="bg-[#101217] pt-3 pb-11 border-b border-white/6"
        >
          <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
            <p className="font-[family-name:var(--font-montserrat)] font-extrabold text-[15px] tracking-[0.04em] uppercase text-[#9ba0ae] mb-5">
              DIFERENCIAL ÚNICO
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
              {DIFERENCIAIS.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center gap-4 p-3.5 rounded-xl transition-all duration-300 hover:-translate-y-1.5 hover:bg-[#16171c]/75 hover:shadow-[0_0_20px_rgba(229,9,20,0.25)]"
                >
                  <div className="w-[60px] h-[60px] rounded-full bg-[radial-gradient(circle_at_35%_30%,#ff2b33_0%,#e50914_68%,#9e040c_100%)] border border-[#ff7a7e]/45 shadow-[0_0_24px_rgba(229,9,20,0.55)] flex items-center justify-center shrink-0">
                    <DiferencialSvg type={item.iconType} />
                  </div>
                  <div>
                    <h3 className="font-[family-name:var(--font-montserrat)] font-extrabold text-[20px] sm:text-[21px] text-white leading-tight mb-1">
                      {item.title}
                    </h3>
                    <p className="text-[14px] text-[#c2c6d0] leading-[1.35]">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===================================================================
            5. SEÇÃO APP EXCLUSIVO (#app)
            =================================================================== */}
        <section
          id="app"
          className="relative bg-[radial-gradient(circle_at_24%_55%,rgba(229,9,20,0.28)_0%,rgba(229,9,20,0.08)_34%,transparent_64%),linear-gradient(90deg,#09090c_0%,#130b0d_35%,#0b0c10_100%)] py-11 overflow-hidden border-b border-white/6"
        >
          <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8">
              {/* Esquerda: 2 smartphones inclinados em 3D exibindo a tela do WebApp */}
              <div className="lg:col-span-5 flex items-center justify-center h-[310px] sm:h-[340px]">
                <div className="relative flex items-center justify-center group">
                  {/* Smartphone Esquerdo */}
                  <div className="relative w-[172px] sm:w-[196px] h-[300px] sm:h-[338px] rounded-[30px] p-[5px] bg-gradient-to-br from-[#b8bec9] via-[#3a3f4b] to-[#7c828f] border-l-[4px] border-l-[#d6dbe6] shadow-[-8px_20px_44px_rgba(0,0,0,0.92),0_0_28px_rgba(229,9,20,0.28)] -rotate-[13deg] translate-x-4 translate-y-2 transition-all duration-300 group-hover:-translate-y-1 group-hover:-rotate-[15deg]">
                    <div className="w-full h-full rounded-[25px] bg-[#131313] border border-white/15 relative overflow-hidden">
                      <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-14 h-3.5 rounded-full bg-black z-20 border border-white/10" />
                      <Image
                        src="/assets/preview-app-aluno.png"
                        alt="Tela do App Studio Marco Lopes Premium - Treino Ativo"
                        width={390}
                        height={844}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                  </div>

                  {/* Smartphone Direito */}
                  <div className="relative z-10 w-[172px] sm:w-[196px] h-[300px] sm:h-[338px] rounded-[30px] p-[5px] bg-gradient-to-br from-[#b8bec9] via-[#3a3f4b] to-[#7c828f] border-r-[4px] border-r-[#d6dbe6] shadow-[8px_22px_50px_rgba(0,0,0,0.95),0_0_28px_rgba(229,9,20,0.3)] rotate-[9deg] -translate-x-3 translate-y-4 transition-all duration-300 group-hover:translate-y-0 group-hover:rotate-[11deg]">
                    <div className="w-full h-full rounded-[25px] bg-[#131313] border border-white/15 relative overflow-hidden">
                      <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-14 h-3.5 rounded-full bg-black z-20 border border-white/10" />
                      <Image
                        src="/assets/preview-app-aluno.png"
                        alt="App do Aluno Studio Marco Lopes Premium - Métricas e IA"
                        width={390}
                        height={844}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-bottom"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Direita: Subtítulo, Título grande, descrição e botões oficiais */}
              <div className="lg:col-span-7 max-w-[620px]">
                <p className="text-[14px] sm:text-[15px] font-bold text-[#ff3344] uppercase tracking-widest mb-1.5 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#d91e2a] animate-pulse" />
                  TECNOLOGIA EXCLUSIVA · PWA WEBAPP
                </p>
                <h2 className="font-[family-name:var(--font-montserrat)] font-extrabold text-[32px] sm:text-[42px] text-white leading-[1.1] mb-3">
                  App do Aluno &amp; Treinador IA
                </h2>
                <p className="text-[15px] sm:text-[16px] text-[#c5c9d6] leading-relaxed mb-5">
                  Fichas dinâmicas, controle de sobrecarga e acompanhamento biomecânico na palma da mão. Tecnologia Web Progressiva (PWA): não precisa baixar na loja nem ocupar memória do seu celular.
                </p>

                {/* 4 Feature Badges */}
                <div className="grid grid-cols-2 gap-2.5 sm:gap-3 mb-6">
                  <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-white/[0.04] border border-white/10 hover:border-[#d91e2a]/50 transition-colors">
                    <span className="text-[20px]">⚡</span>
                    <div className="min-w-0">
                      <strong className="block text-white text-[12.5px] sm:text-[13px] font-bold truncate">26 GIFs Biomecânicos</strong>
                      <span className="text-[#9ca3af] text-[11px] block truncate">Postura e cadência corretas</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-white/[0.04] border border-white/10 hover:border-[#d91e2a]/50 transition-colors">
                    <span className="text-[20px]">⏱️</span>
                    <div className="min-w-0">
                      <strong className="block text-white text-[12.5px] sm:text-[13px] font-bold truncate">Timer Circular Tátil</strong>
                      <span className="text-[#9ca3af] text-[11px] block truncate">Descanso exato entre séries</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-white/[0.04] border border-white/10 hover:border-[#d91e2a]/50 transition-colors">
                    <span className="text-[20px]">🤖</span>
                    <div className="min-w-0">
                      <strong className="block text-white text-[12.5px] sm:text-[13px] font-bold truncate">Marco Lopes IA</strong>
                      <span className="text-[#9ca3af] text-[11px] block truncate">Dúvidas e macros via Gemini</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-white/[0.04] border border-white/10 hover:border-[#d91e2a]/50 transition-colors">
                    <span className="text-[20px]">📊</span>
                    <div className="min-w-0">
                      <strong className="block text-white text-[12.5px] sm:text-[13px] font-bold truncate">Evolução &amp; Body Map</strong>
                      <span className="text-[#9ca3af] text-[11px] block truncate">Sobrecarga e mapa muscular</span>
                    </div>
                  </div>
                </div>

                {/* CTAs de Ação */}
                <div className="flex flex-wrap items-center gap-3.5 mb-3">
                  <a
                    href="https://alunostudiomarcolopes.vercel.app"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-[10px] bg-gradient-to-r from-[#ff1e27] to-[#d91e2a] text-white font-[family-name:var(--font-montserrat)] font-extrabold text-[14.5px] sm:text-[15px] tracking-[0.03em] shadow-[0_0_24px_rgba(229,9,20,0.45)] hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(255,30,39,0.65)] transition-all duration-300"
                  >
                    <span>🚀 Abrir WebApp do Aluno</span>
                    <span className="text-[17px]">➔</span>
                  </a>

                  <a
                    href={OFFICIAL_WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 px-4 py-3 rounded-[10px] bg-[#07080a] border border-[#25d366]/40 hover:border-[#25d366] hover:-translate-y-1 hover:shadow-[0_0_20px_rgba(37,211,102,0.3)] transition-all duration-300 whitespace-nowrap shrink-0 text-[#25d366]"
                  >
                    <WhatsAppSvg className="w-5 h-5 text-[#25d366] shrink-0" />
                    <span className="flex flex-col leading-tight text-left">
                      <span className="text-[10px] text-[#25d366] font-bold uppercase tracking-wider">
                        WHATSAPP OFICIAL
                      </span>
                      <span className="font-[family-name:var(--font-montserrat)] font-bold text-[13.5px] text-white">
                        Agendar Avaliação
                      </span>
                    </span>
                  </a>
                </div>

                <p className="text-[12px] text-[#6b7280] flex items-center gap-1.5">
                  <span>🔒</span> Acesso exclusivo para alunos do Studio Marco Lopes • Sincronização em nuvem
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            6. SEÇÃO RESULTADOS REAIS (#depoimentos)
            =================================================================== */}
        <section
          id="depoimentos"
          className="bg-gradient-to-b from-[#121419] to-[#0e1014] pt-11 pb-14 border-b border-white/6"
        >
          <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <h2 className="font-[family-name:var(--font-montserrat)] font-extrabold text-[24px] sm:text-[30px] text-white tracking-tight">
                Resultados Reais
              </h2>

              <button
                type="button"
                onClick={() => setShowMoreTestimonials((prev) => !prev)}
                className="inline-flex items-center gap-1.5 text-[14.5px] font-semibold text-[#ff1e27] hover:text-[#ff4950] transition-all duration-300 hover:translate-x-1 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>
                  {showMoreTestimonials ? 'Mostrar principais relatos' : 'Ver mais relatos'}
                </span>
                <span aria-hidden="true">→</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {visibleTestimonials.map((item) => (
                <article
                  key={item.id}
                  className="neon-card rounded-[12px] p-4 flex items-center gap-4"
                >
                  <div className="w-[104px] h-[116px] rounded-[10px] overflow-hidden shrink-0 border border-white/15">
                    <svg
                      viewBox={item.cropViewBox}
                      preserveAspectRatio="xMidYMid slice"
                      className="w-full h-full block"
                      role="img"
                      aria-label={`Foto de ${item.author}`}
                    >
                      <image
                        href="/assets/aistudio/Gemini_Generated_Image_jsthycjsthycjsth_7df4dee0.jpg"
                        width="1696"
                        height="2528"
                      />
                    </svg>
                  </div>

                  <div className="flex flex-col justify-center">
                    <blockquote className="text-[15px] text-[#e6e9f0] leading-[1.42] mb-2.5">
                      {item.quote}
                    </blockquote>
                    <p className="font-[family-name:var(--font-montserrat)] font-bold text-[15px] text-white">
                      {item.author}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* =====================================================================
          7. RODAPÉ COMPLETO (#contato)
          ===================================================================== */}
      <footer
        id="contato"
        className="bg-[#070709] py-10 border-t border-[#ff1e27]/20"
      >
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 items-center gap-7">
            {/* Coluna 1: Logo STUDIO MARCO LOPES PREMIUM */}
            <div className="lg:col-span-3">
              <a
                href="#topo"
                className="inline-block"
                aria-label="Voltar ao topo - Studio Marco Lopes Premium"
              >
                <Image
                  src="/assets/aistudio/Log_tipo_Premium_Studio_Marco_Lopes_8fa7e351.png"
                  alt="STUDIO MARCO LOPES PREMIUM"
                  width={260}
                  height={106}
                  referrerPolicy="no-referrer"
                  className="h-[74px] w-auto object-contain"
                />
              </a>
            </div>

            {/* Coluna 2: Links verticais */}
            <div className="lg:col-span-2">
              <ul className="flex flex-col gap-2 text-[14px] text-[#d0d4df]">
                <li>
                  <a href="#treinos" className="hover:text-[#ff1e27] transition-colors">
                    Treinos
                  </a>
                </li>
                <li>
                  <a href="#diferencial" className="hover:text-[#ff1e27] transition-colors">
                    Diferencial
                  </a>
                </li>
                <li>
                  <a href="#app" className="hover:text-[#ff1e27] transition-colors">
                    App Exclusivo
                  </a>
                </li>
                <li>
                  <a href="#depoimentos" className="hover:text-[#ff1e27] transition-colors">
                    Sobre
                  </a>
                </li>
              </ul>
            </div>

            {/* Coluna 3: Ícones sociais vermelhos circulares + @marcolopes_personal_trainer */}
            <div className="lg:col-span-3 flex flex-col gap-3">
              <div className="flex items-center gap-2.5">
                <a
                  href={OFFICIAL_WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook Studio Marco Lopes"
                  className="w-7 h-7 rounded-full bg-[#e50914] text-white flex items-center justify-center shadow-[0_0_12px_rgba(229,9,20,0.45)] hover:bg-[#ff1e27] hover:-translate-y-0.5 transition-all duration-300"
                >
                  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
                  </svg>
                </a>
                <a
                  href={OFFICIAL_WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Twitter Studio Marco Lopes"
                  className="w-7 h-7 rounded-full bg-[#e50914] text-white flex items-center justify-center shadow-[0_0_12px_rgba(229,9,20,0.45)] hover:bg-[#ff1e27] hover:-translate-y-0.5 transition-all duration-300"
                >
                  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z" />
                  </svg>
                </a>
                <a
                  href={OFFICIAL_WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube Studio Marco Lopes"
                  className="w-7 h-7 rounded-full bg-[#e50914] text-white flex items-center justify-center shadow-[0_0_12px_rgba(229,9,20,0.45)] hover:bg-[#ff1e27] hover:-translate-y-0.5 transition-all duration-300"
                >
                  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M21.58 7.19c-.23-.86-.91-1.54-1.77-1.77C18.25 5 12 5 12 5s-6.25 0-7.81.42c-.86.23-1.54.91-1.77 1.77C2 8.75 2 12 2 12s0 3.25.42 4.81c.23.86.91 1.54 1.77 1.77C5.75 19 12 19 12 19s6.25 0 7.81-.42c.86-.23 1.54-.91 1.77-1.77C22 15.25 22 12 22 12s0-3.25-.42-4.81zM10 15V9l5.2 3-5.2 3z" />
                  </svg>
                </a>
              </div>

              <a
                href={OFFICIAL_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[13.5px] text-[#d8dce6] hover:text-[#ff1e27] transition-colors"
              >
                <span className="w-7 h-7 rounded-full bg-[#e50914] text-white flex items-center justify-center shrink-0 shadow-[0_0_12px_rgba(229,9,20,0.45)]">
                  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
                  </svg>
                </span>
                <span>{CONTACT_INFO.instagramHandle}</span>
              </a>
            </div>

            {/* Coluna 4: Endereço, Telefone e Horário de funcionamento */}
            <div className="lg:col-span-4 flex flex-col gap-3">
              <p className="text-[14px] text-[#d8dce6] pb-3 border-b border-white/10">
                <strong className="text-white font-bold">Endereço:</strong>{' '}
                {CONTACT_INFO.address}
              </p>

              <div className="flex flex-wrap items-center gap-5">
                <a
                  href={OFFICIAL_WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-[13.5px] text-[#c8ccd8] hover:text-white transition-colors"
                >
                  <svg
                    className="w-5 h-5 text-[#e50914] shrink-0"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
                  </svg>
                  <span className="leading-snug">
                    <strong className="text-white font-bold">Telefone:</strong>
                    <br />
                    {CONTACT_INFO.phoneDisplay}
                  </span>
                </a>

                <div className="hidden sm:block w-[1px] h-8 bg-white/14" aria-hidden="true" />

                <div className="text-[13.5px] text-[#c8ccd8] leading-snug">
                  <strong className="text-white font-bold">
                    Horário de funcionamento:
                  </strong>
                  <br />
                  {CONTACT_INFO.hoursFull}
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* =====================================================================
          8. BOTÃO FLUTUANTE DE WHATSAPP COM PULSO SUAVE
          ===================================================================== */}
      <a
        href={OFFICIAL_WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Agendar Aula Experimental no WhatsApp"
        className="fixed right-5 bottom-5 z-50 w-14 h-14 rounded-full bg-gradient-to-br from-[#2be070] to-[#1da851] text-white flex items-center justify-center whatsapp-float-pulse hover:-translate-y-1.5 hover:scale-105 transition-all duration-300"
      >
        <WhatsAppSvg className="w-8 h-8" />
      </a>

      {/* =====================================================================
          MODAL INTERATIVO: ASSISTA AO VÍDEO / METODOLOGIA
          ===================================================================== */}
      {videoModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-video-title"
        >
          <div className="w-full max-w-[680px] rounded-2xl neon-card p-6 sm:p-8 relative bg-[#121318]">
            <button
              type="button"
              onClick={() => setVideoModalOpen(false)}
              aria-label="Fechar apresentação"
              className="absolute top-4 right-4 w-9 h-9 rounded-lg bg-white/10 hover:bg-[#e50914] text-white font-bold flex items-center justify-center transition-colors cursor-pointer"
            >
              ✕
            </button>

            <p className="text-xs font-bold uppercase tracking-wider text-[#ff1e27] mb-1">
              Studio Marco Lopes Premium · {CONTACT_INFO.cref}
            </p>
            <h3
              id="modal-video-title"
              className="font-[family-name:var(--font-montserrat)] font-extrabold text-2xl text-white mb-3"
            >
              Conheça Nossa Metodologia em Formosa
            </h3>

            <div className="relative rounded-xl overflow-hidden border border-white/15 mb-5 bg-[#08080a]">
              <Image
                src="/assets/aistudio/hero_8a2ab90c.jpg"
                alt="Personal Trainer Marco Lopes no estúdio"
                width={680}
                height={380}
                referrerPolicy="no-referrer"
                className="w-full h-56 object-cover object-[70%_25%] opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#08080a] via-black/40 to-transparent flex flex-col justify-end p-5">
                <p className="text-sm sm:text-base text-white font-medium">
                  &ldquo;Cada repetição é supervisionada de perto. Com turmas de até 4 alunos por horário, você treina sem filas e com 100% de correção postural.&rdquo;
                </p>
                <span className="text-xs text-[#a0a4b0] mt-1">
                  Marco Lopes — Personal Trainer ({CONTACT_INFO.cref})
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4">
              <a
                href={OFFICIAL_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-gradient-to-b from-[#ff1e27] to-[#e50914] text-white font-bold text-sm shadow-[0_0_20px_rgba(229,9,20,0.45)] hover:shadow-[0_0_28px_rgba(255,30,39,0.75)] transition-all"
              >
                <span>Agendar Aula Experimental no WhatsApp</span>
                <span aria-hidden="true">↗</span>
              </a>

              <button
                type="button"
                onClick={() => setVideoModalOpen(false)}
                className="px-4 py-2.5 rounded-lg border border-white/20 text-sm text-[#a0a4b0] hover:text-white cursor-pointer"
              >
                Voltar à página
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          MODAL INTERATIVO: DETALHES DO PROGRAMA
          ===================================================================== */}
      {selectedProgram && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-program-title"
        >
          <div className="w-full max-w-[560px] rounded-2xl neon-card p-6 sm:p-7 relative bg-[#121318]">
            <button
              type="button"
              onClick={() => setSelectedProgram(null)}
              aria-label="Fechar detalhes do programa"
              className="absolute top-4 right-4 w-9 h-9 rounded-lg bg-white/10 hover:bg-[#e50914] text-white font-bold flex items-center justify-center transition-colors cursor-pointer"
            >
              ✕
            </button>

            <h3
              id="modal-program-title"
              className="font-[family-name:var(--font-montserrat)] font-extrabold text-2xl text-white mb-1"
            >
              {selectedProgram.title}
            </h3>
            <p className="text-sm text-[#a0a4b0] mb-4">
              {selectedProgram.subtitle} · {selectedProgram.duration}
            </p>

            <ul className="space-y-2.5 mb-6 text-sm text-[#e6e9f0]">
              {selectedProgram.highlights.map((hl) => (
                <li key={hl} className="flex items-start gap-2">
                  <span className="text-[#ff1e27] font-bold">•</span>
                  <span>{hl}</span>
                </li>
              ))}
            </ul>

            <a
              href={buildWhatsAppUrl(selectedProgram.whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-gradient-to-b from-[#ff1e27] to-[#e50914] text-white font-bold text-sm shadow-[0_0_20px_rgba(229,9,20,0.45)] hover:shadow-[0_0_28px_rgba(255,30,39,0.75)] transition-all"
            >
              <span>Quero Agendar Este Programa no WhatsApp</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
