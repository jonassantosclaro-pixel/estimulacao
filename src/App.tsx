import React, { useState, useEffect } from 'react';
import { 
  BookOpen, Sparkles, CheckCircle2, Menu, X, MessageCircle, 
  Instagram, Facebook, Mail, Phone, Award, ChevronRight, 
  ChevronDown, ChevronUp, Accessibility
} from 'lucide-react';
import { SERVICES, TARGETS, FORMATIONS, FAQS, BLOG_ARTICLES } from './data';
import CinematicIntro from './components/CinematicIntro';

export default function App() {
  const [showIntro, setShowIntro] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<typeof BLOG_ARTICLES[0] | null>(null);
  const [assistantMessageIndex, setAssistantMessageIndex] = useState(0);
  const [assistantDismissed, setAssistantDismissed] = useState(false);

  // Accessibility States
  const [highContrast, setHighContrast] = useState(false);
  const [largeText, setLargeText] = useState(false);

  // Form States
  const [contactName, setContactName] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [contactMsg, setContactMsg] = useState("");
  const [formSubmitted, setFormSubmitted] = useState(false);

  const assistantMessages = [
    "Olá! Precisa de ajuda? Posso te direcionar para o WhatsApp da Darlene.",
    "Quer agendar uma avaliação visual? Clique aqui para conversarmos!",
    "Dúvidas sobre Baixa Visão ou DVC? Fale diretamente no WhatsApp!"
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setAssistantMessageIndex((prev) => (prev + 1) % assistantMessages.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const handleWhatsAppRedirect = (customText?: string) => {
    const baseText = customText || "Olá Darlene, vim pelo site e gostaria de agendar uma avaliação.";
    const url = `https://wa.me/5541996222432?text=${encodeURIComponent(baseText)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => {
      const waText = `Olá Darlene, meu nome é ${contactName}. Preenchi o formulário no seu site e gostaria de agendar uma avaliação. Celular: ${contactPhone}. Sintomas/Caso: ${contactMsg}`;
      handleWhatsAppRedirect(waText);
      setFormSubmitted(false);
      setContactName("");
      setContactPhone("");
      setContactMsg("");
    }, 1500);
  };

  return (
    <div className={`min-h-screen font-sans transition-colors duration-350 ${highContrast ? 'bg-black text-white' : 'bg-slate-50 text-slate-800'} ${largeText ? 'text-lg' : 'text-base'}`}>
      
      {/* ACCESSIBILITY & HEADING BAR */}
      <div className="bg-[#0b111e] text-slate-300 py-3 px-4 sm:px-6 lg:px-8 border-b border-slate-800 text-xs font-medium relative z-50">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-3">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1.5"><Accessibility className="w-4 h-4 text-[#67E8F9]" /> Acessibilidade:</span>
            <button 
              id="toggle-contrast-btn"
              onClick={() => setHighContrast(!highContrast)} 
              className="bg-slate-900 hover:bg-slate-800 text-slate-200 px-3 py-1 rounded-lg border border-slate-700 transition cursor-pointer flex items-center gap-1 text-[11px]"
            >
              🌓 {highContrast ? 'Modo Normal' : 'Alto Contraste'}
            </button>
            <button 
              id="toggle-textsize-btn"
              onClick={() => setLargeText(!largeText)} 
              className="bg-slate-900 hover:bg-slate-800 text-slate-200 px-3 py-1 rounded-lg border border-slate-700 transition cursor-pointer flex items-center gap-1 text-[11px]"
            >
              🔍 {largeText ? 'Texto Padrão' : 'Texto Maior A+'}
            </button>
          </div>
          <div className="flex items-center gap-4 text-[11px] text-slate-400">
            <span className="hidden md:inline">✨ Atendimento Humanizado Curitiba & Online</span>
          </div>
        </div>
      </div>

      {/* STICKY HEADER */}
      <header className={`sticky top-0 z-40 border-b transition-colors duration-300 ${highContrast ? 'bg-black border-slate-800 text-white' : 'bg-white/95 backdrop-blur-md border-slate-100 text-slate-900'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          
          {/* Logo */}
          <a href="#" id="header-logo-link" className="flex items-center gap-3 group">
            <div className="relative w-11 h-11 rounded-full overflow-hidden shadow-sm border border-slate-200/60 bg-white flex items-center justify-center p-0.5 group-hover:scale-105 transition-transform duration-300">
              <img 
                src="https://i.postimg.cc/pdywVngt/Gemini-Generated-Image-vxl628vxl628vxl6.png" 
                alt="Estimulação Visual Logo" 
                className="w-full h-full object-cover rounded-full"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="text-left">
              <span className={`block font-extrabold text-lg leading-tight font-display tracking-tight ${highContrast ? 'text-white' : 'text-slate-950'}`}>
                Estimulação Visual
              </span>
              <span className="block text-[11px] font-bold text-blue-600 tracking-widest uppercase">
                Darlene Kloster
              </span>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-700 hover:text-slate-900">
            <a href="#inicio" className="hover:text-blue-600 transition">Início</a>
            <a href="#sobre" className="hover:text-blue-600 transition">O Trabalho</a>
            <a href="#servicos" className="hover:text-blue-600 transition">Serviços</a>
            <a href="#publico" className="hover:text-blue-600 transition">Público</a>
            <a href="#sobremim" className="hover:text-blue-600 transition">Sobre Mim</a>
            <a href="#faq" className="hover:text-blue-600 transition">FAQ</a>
            <a href="#contato" className="hover:text-blue-600 transition">Contato</a>
          </nav>

          {/* Nav Actions */}
          <div className="hidden md:flex items-center gap-4">
            <button 
              id="header-whatsapp-cta"
              onClick={() => handleWhatsAppRedirect()}
              className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-full font-bold shadow-md shadow-blue-500/15 transition flex items-center gap-2 cursor-pointer text-sm"
            >
              <MessageCircle className="w-4 h-4 fill-current" /> Falar no WhatsApp
            </button>
          </div>

          {/* Hamburger Menu Mobile Toggle */}
          <button 
            id="mobile-menu-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)} 
            className="md:hidden p-2 rounded-xl hover:bg-slate-100 transition focus:outline-none cursor-pointer text-slate-800"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Dropdown Nav Menu */}
        {mobileMenuOpen && (
          <div className={`md:hidden py-5 px-6 border-t flex flex-col gap-4 text-sm font-bold shadow-inner text-left ${highContrast ? 'bg-black border-slate-800 text-white' : 'bg-white border-slate-100 text-slate-900'}`}>
            <a href="#inicio" onClick={() => setMobileMenuOpen(false)} className="hover:text-blue-600 transition py-1">Início</a>
            <a href="#sobre" onClick={() => setMobileMenuOpen(false)} className="hover:text-blue-600 transition py-1">O Trabalho</a>
            <a href="#servicos" onClick={() => setMobileMenuOpen(false)} className="hover:text-blue-600 transition py-1">Serviços</a>
            <a href="#publico" onClick={() => setMobileMenuOpen(false)} className="hover:text-blue-600 transition py-1">Público-Alvo</a>
            <a href="#sobremim" onClick={() => setMobileMenuOpen(false)} className="hover:text-blue-600 transition py-1">Sobre Mim</a>
            <a href="#faq" onClick={() => setMobileMenuOpen(false)} className="hover:text-blue-600 transition py-1">Perguntas Frequentes</a>
            <a href="#contato" onClick={() => setMobileMenuOpen(false)} className="hover:text-blue-600 transition py-1">Contato</a>
            <button 
              id="mobile-whatsapp-cta"
              onClick={() => {
                handleWhatsAppRedirect();
                setMobileMenuOpen(false);
              }}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3.5 rounded-xl font-bold transition flex justify-center items-center gap-2 text-sm"
            >
              <MessageCircle className="w-4 h-4 fill-current" /> Agendar pelo WhatsApp
            </button>
          </div>
        )}
      </header>

      {/* HERO SECTION - Premium Deep Navy Dark Background to look extremely professional & elegant */}
      <section id="inicio" className={`relative overflow-hidden py-20 lg:py-28 border-b transition-colors duration-300 ${highContrast ? 'bg-black border-slate-800 text-white' : 'bg-[#0F172A] border-slate-950 text-white'}`}>
        {/* Luminous glow effects */}
        {!highContrast && (
          <>
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[140px] opacity-60"></div>
            <div className="absolute bottom-0 left-10 w-[400px] h-[400px] bg-cyan-400/10 rounded-full blur-[120px] opacity-50"></div>
          </>
        )}
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Copywriting */}
            <div className="lg:col-span-7 space-y-8 text-left">
              <div className="inline-block px-4 py-1.5 bg-blue-500/10 text-[#67E8F9] text-xs font-extrabold rounded-full uppercase tracking-widest border border-blue-500/20">
                ✨ Estimulação Visual Modulada & Neurovisão
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold font-display tracking-tight leading-[1.12] text-balance">
                Estimulação Visual para uma vida com mais <span className="text-[#3B82F6]">clareza</span> e <span className="text-[#67E8F9]">autonomia</span>
              </h1>
              <p className={`text-lg leading-relaxed max-w-2xl ${highContrast ? 'text-slate-200' : 'text-slate-300'}`}>
                Atendimento especializado, acolhedor e fundamentado em evidências clínicas para bebês, crianças neurodivergentes (TEA/TDAH), adultos e idosos com baixa visão ou alterações no processamento cortical.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <button 
                  id="hero-cta-whatsapp"
                  onClick={() => handleWhatsAppRedirect()}
                  className="bg-blue-600 hover:bg-blue-700 text-white text-base font-bold px-8 py-4.5 rounded-2xl shadow-lg shadow-blue-500/20 hover:shadow-xl hover:scale-[1.01] transition-all duration-300 flex items-center justify-center gap-3 cursor-pointer"
                >
                  <MessageCircle className="w-5.5 h-5.5 fill-current" /> Agendar Avaliação pelo WhatsApp
                </button>
                <a 
                  id="hero-secondary-cta"
                  href="#sobre" 
                  className={`border text-base font-semibold px-8 py-4.5 rounded-2xl transition-all duration-300 flex items-center justify-center gap-2 ${highContrast ? 'bg-neutral-900 border-slate-700 text-white hover:bg-neutral-800' : 'bg-white/10 border-white/20 text-white hover:bg-white/20'}`}
                >
                  Conhecer meu trabalho
                </a>
              </div>
            </div>

            {/* Visual Frame */}
            <div className="lg:col-span-5 relative">
              <div className="relative max-w-md mx-auto">
                <div className="absolute -inset-1 rounded-[48px] bg-gradient-to-r from-blue-500 to-cyan-400 opacity-35 blur-2xl"></div>
                <div className={`relative p-4 rounded-[48px] border shadow-2xl ${highContrast ? 'bg-neutral-950 border-slate-800' : 'bg-[#1E293B] border-white/10'}`}>
                  <img 
                    src="https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&q=80&w=600&h=600" 
                    alt="Criança concentrada brincando com estímulos visuais e terapêuticos" 
                    referrerPolicy="no-referrer"
                    className="w-full h-auto object-cover rounded-[36px] shadow-inner" 
                  />
                  <div className="absolute -bottom-4 -left-4 bg-[#0F172A] text-white p-5 rounded-3xl border border-white/10 shadow-2xl max-w-[240px] hidden sm:block text-left">
                    <span className="block text-base font-extrabold font-display text-[#67E8F9]">DVC & Neurovisão</span>
                    <span className="block text-xs text-slate-300 mt-1.5 leading-relaxed">Estimulação precoce e reeducação com foco no neurodesenvolvimento.</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SEÇÃO SOBRE O TRABALHO - Crisp White elegant section with no default dark text */}
      <section id="sobre" className={`py-24 border-b relative overflow-hidden transition-colors duration-300 ${highContrast ? 'bg-black border-slate-800 text-white' : 'bg-white border-slate-100'}`}>
        {!highContrast && (
          <div className="absolute top-1/2 right-0 -translate-y-1/2 w-80 h-80 bg-cyan-50/50 rounded-full blur-[110px] opacity-60 pointer-events-none"></div>
        )}
        
        <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10">
          
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <span className="text-xs font-bold text-blue-600 tracking-widest uppercase">Fundamento Clínico</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-display tracking-tight text-[#0F172A]">
              O que é a Estimulação Visual Modulada?
            </h2>
            <div className="h-1.5 w-16 bg-blue-600 mx-auto rounded-full"></div>
            <p className={`text-base sm:text-lg leading-relaxed ${highContrast ? 'text-slate-200' : 'text-slate-700'}`}>
              A visão não ocorre somente nos olhos, mas principalmente no cérebro. A estimulação visual é um processo neuroterapêutico especializado que trabalha com treinos personalizados para potencializar a visão funcional, promovendo a formação de novas vias neurais e otimizando a autonomia, o equilíbrio e o aprendizado de forma integral.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
            <div className="relative">
              <div className="absolute -inset-1 bg-gradient-to-tr from-blue-100 to-cyan-100 rounded-[40px] blur-lg opacity-40"></div>
              <img 
                src="https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?auto=format&fit=crop&q=80&w=600&h=400" 
                alt="Equipamentos de estimulação sensorial e lentes" 
                referrerPolicy="no-referrer"
                className="relative w-full h-auto object-cover rounded-[40px] shadow-sm border border-slate-100" 
              />
            </div>
            <div className="space-y-6 text-left">
              <h3 className="text-2xl font-bold font-display text-[#0F172A]">Benefícios Diretos do Treinamento:</h3>
              <ul className="space-y-5">
                <li className="flex items-start gap-3">
                  <div className="bg-blue-50 text-blue-600 p-1 rounded-lg shrink-0 mt-0.5">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="text-sm font-bold text-[#0F172A] block mb-0.5">Otimização da Acuidade Visual</strong>
                    <span className={`text-sm ${highContrast ? 'text-slate-300' : 'text-slate-600'}`}>Ativa caminhos neurológicos adormecidos e desenvolve melhor a percepção de luzes, formas e cores.</span>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="bg-blue-50 text-blue-600 p-1 rounded-lg shrink-0 mt-0.5">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="text-sm font-bold text-[#0F172A] block mb-0.5">Estabilidade Visuopostural (RVP)</strong>
                    <span className={`text-sm ${highContrast ? 'text-slate-300' : 'text-slate-600'}`}>Reorganiza e calibra o equilíbrio postural a partir do correto alinhamento dos eixos de convergência visual.</span>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="bg-blue-50 text-blue-600 p-1 rounded-lg shrink-0 mt-0.5">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="text-sm font-bold text-[#0F172A] block mb-0.5">Conforto de Processamento Sensorial</strong>
                    <span className={`text-sm ${highContrast ? 'text-slate-300' : 'text-slate-600'}`}>Modula a recepção de estímulos, acalmando o sistema nervoso e atenuando as hipersensibilidades visuais no TEA.</span>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="bg-blue-50 text-blue-600 p-1 rounded-lg shrink-0 mt-0.5">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="text-sm font-bold text-[#0F172A] block mb-0.5">Independência e Segurança</strong>
                    <span className={`text-sm ${highContrast ? 'text-slate-300' : 'text-slate-600'}`}>Proporciona o desenvolvimento das atividades de vida diária (AVD) com segurança e tranquilidade.</span>
                  </div>
                </li>
              </ul>
            </div>
          </div>

        </div>
      </section>

      {/* SEÇÃO SERVIÇOS - Light Slate Elegant Background */}
      <section id="servicos" className={`py-24 border-b relative overflow-hidden transition-colors duration-300 ${highContrast ? 'bg-black border-slate-800 text-white' : 'bg-slate-50 border-slate-100'}`}>
        {!highContrast && (
          <>
            <div className="absolute top-0 left-0 w-80 h-80 bg-blue-100/30 rounded-full blur-[120px] opacity-40"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-100/20 rounded-full blur-[140px] opacity-30"></div>
          </>
        )}
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <span className="text-xs font-extrabold text-blue-600 tracking-widest uppercase">Abordagens Clínicas</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-display tracking-tight text-[#0F172A]">
              Especialidades de Atuação
            </h2>
            <div className="h-1.5 w-16 bg-blue-600 mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {SERVICES.map((s) => {
              const IconComp = s.icon;
              return (
                <div 
                  key={s.id} 
                  id={`service-card-${s.id}`}
                  className={`p-8 rounded-[36px] border transition-all duration-300 flex flex-col justify-between text-left hover:scale-[1.01] hover:shadow-xl ${highContrast ? 'bg-neutral-950 border-slate-800 text-white' : 'bg-white border-slate-200/50 text-slate-800 shadow-sm'}`}
                >
                  <div className="space-y-5">
                    <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center shadow-inner">
                      <IconComp className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-bold font-display text-[#0F172A] leading-snug">{s.title}</h3>
                    <p className={`text-xs leading-relaxed ${highContrast ? 'text-slate-300' : 'text-slate-600'}`}>
                      {s.desc}
                    </p>
                  </div>
                  <button 
                    id={`service-btn-${s.id}`}
                    onClick={() => handleWhatsAppRedirect(`Olá Darlene, gostaria de agendar uma consulta para entender melhor sobre o tratamento de: ${s.title}.`)}
                    className="mt-6 text-xs font-bold text-blue-600 hover:text-blue-700 inline-flex items-center gap-1 cursor-pointer transition-colors"
                  >
                    Saber mais <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* SEÇÃO PÚBLICO-ALVO - Solid White Background with beautiful Bento boxes */}
      <section id="publico" className={`py-24 border-b relative overflow-hidden transition-colors duration-300 ${highContrast ? 'bg-black border-slate-800 text-white' : 'bg-white border-slate-100'}`}>
        {!highContrast && (
          <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-blue-50/50 rounded-full blur-[150px] opacity-40"></div>
        )}
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <span className="text-xs font-bold text-blue-600 tracking-widest uppercase">Acolhimento Integral</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-display tracking-tight text-[#0F172A]">
              Público-Alvo e Indicações
            </h2>
            <div className="h-1.5 w-16 bg-blue-600 mx-auto rounded-full"></div>
            <p className={`text-base leading-relaxed ${highContrast ? 'text-slate-200' : 'text-slate-600'}`}>
              Cada fase do neurodesenvolvimento e reabilitação exige uma abordagem adaptada, estimulante e acolhedora.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {TARGETS.map((t, idx) => (
              <div 
                key={idx} 
                id={`target-card-${idx}`}
                className={`p-8 rounded-[36px] border text-left group transition-all duration-300 relative overflow-hidden hover:scale-[1.01] hover:shadow-lg ${highContrast ? 'bg-neutral-950 border-slate-800 text-white' : 'bg-white border-slate-200/60 shadow-sm text-slate-800'}`}
              >
                {!highContrast && (
                  <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-100/20 rounded-full blur-[60px] opacity-40 group-hover:scale-150 transition-transform duration-500"></div>
                )}
                <h3 className="text-xl font-bold font-display mb-3 text-[#0F172A]">{t.title}</h3>
                <p className={`text-sm leading-relaxed mb-5 ${highContrast ? 'text-slate-300' : 'text-slate-600'}`}>
                  {t.desc}
                </p>
                <div className="h-px bg-slate-100 mb-5"></div>
                <p className={`text-xs italic leading-relaxed ${highContrast ? 'text-slate-400' : 'text-slate-500'}`}>
                  {t.details}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* SEÇÃO SOBRE MIM - Professional Elegant Profile */}
      <section id="sobremim" className={`py-24 border-b relative overflow-hidden transition-colors duration-300 ${highContrast ? 'bg-black border-slate-800 text-white' : 'bg-slate-50 border-slate-100'}`}>
        {!highContrast && (
          <div className="absolute -top-10 -left-10 w-96 h-96 bg-blue-100/30 rounded-full blur-[140px] opacity-40"></div>
        )}
        
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid md:grid-cols-12 gap-12 lg:gap-16 items-center text-left">
            
            <div className="md:col-span-5 text-center">
              <div className="relative inline-block">
                <div className="absolute -inset-2 bg-gradient-to-r from-blue-600 to-cyan-400 rounded-[48px] opacity-20 blur-xl"></div>
                <img 
                  src="https://i.postimg.cc/2ysWzV2L/Chat-GPT-Image-23-de-jun-de-2026-18-29-04.png" 
                  alt="Darlene Kloster - Especialista sorrindo de forma gentil e profissional" 
                  referrerPolicy="no-referrer"
                  className="relative rounded-[40px] w-72 h-72 mx-auto object-cover shadow-lg border-2 border-white" 
                />
              </div>
              <h3 className="text-2xl font-bold font-display mt-6 leading-tight text-[#0F172A]">Darlene Kloster</h3>
              <p className="text-blue-600 font-extrabold text-xs uppercase tracking-widest mt-1.5">Especialista em Reabilitação Visual</p>
            </div>

            <div className="md:col-span-7 space-y-6">
              <span className="text-xs font-bold text-blue-600 tracking-wider uppercase">Trajetória de Excelência</span>
              <h2 className="text-3xl font-extrabold font-display tracking-tight text-[#0F172A]">Sua Parceira no Desenvolvimento</h2>
              <p className={`text-sm sm:text-base leading-relaxed ${highContrast ? 'text-slate-200' : 'text-slate-600'}`}>
                Ofereço atendimento clínico acolhedor e integrativo, inteiramente voltado ao desenvolvimento e reabilitação das competências sensoriais e visuais. Unindo os mais recentes conhecimentos da neurociência com metodologias consagradas de intervenção adaptada (ABA, Denver e DIR Floortime), busco expandir os horizontes, a autonomia e o progresso na qualidade de vida de bebês, crianças, adultos e idosos.
              </p>
              
              <div className="space-y-4">
                <h4 className="font-bold text-sm text-[#0F172A]">Habilitações e Métodos de Trabalho:</h4>
                <div className="grid sm:grid-cols-2 gap-3.5">
                  {FORMATIONS.map((f, i) => (
                    <div 
                      key={i} 
                      className={`flex items-center gap-2.5 text-xs p-3.5 rounded-2xl border shadow-sm ${highContrast ? 'bg-neutral-900 border-slate-800 text-slate-200' : 'bg-white border-slate-200/50 text-slate-700 font-semibold'}`}
                    >
                      <span className="text-emerald-500 font-extrabold shrink-0">✓</span>
                      <span>{f}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4">
                <button 
                  id="sobremim-cta-whatsapp"
                  onClick={() => handleWhatsAppRedirect("Olá Darlene, li sobre sua formação no site e gostaria de agendar uma consulta.")}
                  className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-7 py-4 rounded-2xl shadow-lg shadow-blue-100 transition-all duration-300 inline-flex items-center gap-2 cursor-pointer text-sm"
                >
                  <MessageCircle className="w-5 h-5 fill-current" /> Agendar com a Especialista
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SEÇÃO DEPOIMENTOS FAMÍLIAS - Pure White */}
      <section className={`py-24 border-b relative overflow-hidden transition-colors duration-300 ${highContrast ? 'bg-black border-slate-800 text-white' : 'bg-white border-slate-100'}`}>
        {!highContrast && (
          <div className="absolute top-1/4 right-0 w-80 h-80 bg-blue-50/30 rounded-full blur-[110px] opacity-40 pointer-events-none"></div>
        )}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <span className="text-xs font-bold text-blue-600 tracking-wider uppercase">Histórias de Sucesso</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] font-display tracking-tight">O que dizem as Famílias</h2>
            <div className="h-1.5 w-16 bg-blue-600 mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className={`p-8 rounded-[36px] border flex flex-col justify-between text-left transition-all duration-300 hover:shadow-md ${highContrast ? 'bg-neutral-950 border-slate-800 text-white' : 'bg-slate-50 border-slate-200/50 text-slate-800 shadow-sm'}`}>
              <p className={`italic text-sm leading-relaxed mb-6 ${highContrast ? 'text-slate-300' : 'text-slate-600'}`}>
                "A evolução do nosso pequeno depois que iniciamos a estimulação visual com a Darlene foi visível em poucas semanas. Ele passou a buscar o olhar das pessoas e demonstra muito mais curiosidade."
              </p>
              <div>
                <div className="h-px bg-slate-200 mb-4"></div>
                <strong className="block text-[#0F172A] text-sm font-bold">Mariana S.</strong>
                <span className="text-xs text-slate-500 font-medium">Mãe do Theo (3 anos, TEA)</span>
              </div>
            </div>

            <div className={`p-8 rounded-[36px] border flex flex-col justify-between text-left transition-all duration-300 hover:shadow-md ${highContrast ? 'bg-neutral-950 border-slate-800 text-white' : 'bg-slate-50 border-slate-200/50 text-slate-800 shadow-sm'}`}>
              <p className={`italic text-sm leading-relaxed mb-6 ${highContrast ? 'text-slate-300' : 'text-slate-600'}`}>
                "A Darlene Kloster é de uma competência ímpar e de um acolhimento apaixonante. Explicou em detalhes o diagnóstico de DVC e nos orientou com paciência em cada exercício."
              </p>
              <div>
                <div className="h-px bg-slate-200 mb-4"></div>
                <strong className="block text-[#0F172A] text-sm font-bold">Rodrigo F.</strong>
                <span className="text-xs text-slate-500 font-medium">Pai da Cecília (5 anos, Baixa Visão)</span>
              </div>
            </div>

            <div className={`p-8 rounded-[36px] border flex flex-col justify-between text-left transition-all duration-300 hover:shadow-md ${highContrast ? 'bg-neutral-950 border-slate-800 text-white' : 'bg-slate-50 border-slate-200/50 text-slate-800 shadow-sm'}`}>
              <p className={`italic text-sm leading-relaxed mb-6 ${highContrast ? 'text-slate-300' : 'text-slate-600'}`}>
                "Minhas dores de cabeça crônicas e a fadiga ao trabalhar no computador sumiram completamente após o treinamento de reeducação visuopostural e exercícios oculares indicados."
              </p>
              <div>
                <div className="h-px bg-slate-200 mb-4"></div>
                <strong className="block text-[#0F172A] text-sm font-bold">Ana Paula G.</strong>
                <span className="text-xs text-slate-500 font-medium">Paciente adulta (RVP)</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SEÇÃO BLOG / ARTIGOS - Gray background */}
      <section className={`py-24 border-b relative overflow-hidden transition-colors duration-300 ${highContrast ? 'bg-black border-slate-800 text-white' : 'bg-slate-50 border-slate-100'}`}>
        {!highContrast && (
          <div className="absolute top-1/2 right-0 -translate-y-1/2 w-80 h-80 bg-cyan-50/30 rounded-full blur-[110px] opacity-40 pointer-events-none"></div>
        )}
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <span className="text-xs font-extrabold text-blue-600 tracking-widest uppercase">Conteúdo Educativo</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-display tracking-tight text-[#0F172A]">Artigos e Dicas sobre Saúde Visual</h2>
            <div className="h-1.5 w-16 bg-blue-600 mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {BLOG_ARTICLES.map((art) => (
              <div 
                key={art.id} 
                id={`blog-card-${art.id}`}
                className={`p-8 rounded-[36px] border text-left flex flex-col justify-between hover:scale-[1.01] hover:shadow-lg transition-all duration-300 ${highContrast ? 'bg-neutral-950 border-slate-800 text-white' : 'bg-white border-slate-200/50 text-slate-800 shadow-sm'}`}
              >
                <div className="space-y-4">
                  <div className="text-xs text-blue-600 font-extrabold uppercase tracking-widest">Artigo de Especialista</div>
                  <h3 className="text-lg font-bold font-display line-clamp-2 leading-snug text-[#0F172A]">{art.title}</h3>
                  <p className={`text-xs leading-relaxed line-clamp-3 ${highContrast ? 'text-slate-300' : 'text-slate-600'}`}>
                    {art.excerpt}
                  </p>
                </div>
                <button 
                  id={`blog-btn-${art.id}`}
                  onClick={() => setSelectedArticle(art)}
                  className="mt-6 text-xs font-bold text-blue-600 hover:text-blue-700 inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                >
                  Ler Artigo Completo <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* SEÇÃO FAQ (PERGUNTAS FREQUENTES) - White Background */}
      <section id="faq" className={`py-24 border-b relative overflow-hidden transition-colors duration-300 ${highContrast ? 'bg-black border-slate-800 text-white' : 'bg-white border-slate-100'}`}>
        {!highContrast && (
          <div className="absolute top-0 left-0 w-80 h-80 bg-blue-100/30 rounded-full blur-[130px] opacity-40"></div>
        )}
        
        <div className="max-w-3xl mx-auto px-4 sm:px-6 relative z-10">
          
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl font-extrabold font-display tracking-tight text-[#0F172A]">Dúvidas Frequentes</h2>
            <div className="h-1.5 w-16 bg-blue-600 mx-auto rounded-full"></div>
          </div>

          <div className="space-y-4">
            {FAQS.map((faq, idx) => (
              <div 
                key={idx} 
                id={`faq-item-${idx}`}
                className={`border rounded-2xl overflow-hidden shadow-sm transition-all duration-205 ${highContrast ? 'bg-neutral-950 border-slate-800 text-white' : 'bg-white border-slate-200 hover:border-slate-300'}`}
              >
                <button 
                  id={`faq-btn-${idx}`}
                  onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                  className="w-full text-left px-6 py-4 font-bold text-[#0F172A] flex justify-between items-center cursor-pointer hover:bg-slate-50 transition-colors"
                >
                  <span className="text-sm sm:text-base leading-snug">{faq.q}</span>
                  {activeFaq === idx ? <ChevronUp className="w-4 h-4 text-blue-600 shrink-0" /> : <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />}
                </button>
                {activeFaq === idx && (
                  <div className={`px-6 pb-5 text-xs sm:text-sm leading-relaxed border-t pt-3.5 ${highContrast ? 'border-slate-800 text-slate-300' : 'border-slate-100 text-slate-600'}`}>
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* SEÇÃO CONTATO - Highly readable inputs and bold side list */}
      <section id="contato" className={`py-24 relative overflow-hidden transition-colors duration-300 ${highContrast ? 'bg-black border-slate-800 text-white' : 'bg-slate-50 border-slate-100'}`}>
        {!highContrast && (
          <>
            <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[450px] h-[450px] bg-blue-100/30 rounded-full blur-[140px] opacity-50 pointer-events-none"></div>
            <div className="absolute bottom-0 right-0 w-[350px] h-[350px] bg-cyan-100/20 rounded-full blur-[110px] opacity-40 pointer-events-none"></div>
          </>
        )}
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start text-left">
            
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-4">
                <span className="text-xs font-bold text-blue-600 tracking-widest uppercase">Atendimento Acolhedor</span>
                <h2 className="text-3xl font-extrabold font-display tracking-tight text-[#0F172A]">Iniciar Atendimento</h2>
                <div className="h-1.5 w-16 bg-blue-600 rounded-full"></div>
                <p className={`text-sm sm:text-base leading-relaxed ${highContrast ? 'text-slate-300' : 'text-slate-600'}`}>
                  Estou pronta para acolher, escutar e planejar a jornada de reabilitação e estimulação visual ideal para você ou seu familiar. Envie sua mensagem pelo formulário de pré-agendamento ou clique abaixo para iniciar no WhatsApp.
                </p>
              </div>

              <div className="space-y-5 text-xs sm:text-sm text-slate-900">
                <div className="flex items-center gap-3.5 p-3.5 bg-white rounded-2xl border border-slate-200">
                  <Phone className="w-5 h-5 text-blue-600 shrink-0" />
                  <div>
                    <span className="block text-[10px] uppercase font-bold text-slate-400">WhatsApp</span>
                    <strong className="text-[#0F172A] font-extrabold">(41) 99622-2432</strong>
                  </div>
                </div>
                <div className="flex items-center gap-3.5 p-3.5 bg-white rounded-2xl border border-slate-200">
                  <Mail className="w-5 h-5 text-blue-600 shrink-0" />
                  <div>
                    <span className="block text-[10px] uppercase font-bold text-slate-400">E-mail</span>
                    <strong className="text-[#0F172A] font-extrabold">estimulacaovisual@gmail.com</strong>
                  </div>
                </div>
                <div className="flex items-center gap-3.5 p-3.5 bg-white rounded-2xl border border-slate-200">
                  <Instagram className="w-5 h-5 text-pink-500 shrink-0" />
                  <div>
                    <span className="block text-[10px] uppercase font-bold text-slate-400">Instagram</span>
                    <strong className="text-[#0F172A] font-extrabold">@darlingkloster</strong>
                  </div>
                </div>
              </div>

              <button 
                id="contact-whatsapp-btn"
                onClick={() => handleWhatsAppRedirect()}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4.5 rounded-2xl transition-all duration-300 flex justify-center items-center gap-2 shadow-lg shadow-blue-100 cursor-pointer text-sm"
              >
                <MessageCircle className="w-5 h-5 fill-current" /> Chamar no WhatsApp Agora
              </button>
            </div>

            {/* Form card - strictly light mode layout with explicit text colors so fields do not turn white on light backgrounds */}
            <div className={`lg:col-span-7 p-8 sm:p-10 rounded-[40px] border shadow-2xl relative overflow-hidden ${highContrast ? 'bg-neutral-950 border-slate-800' : 'bg-white border-slate-200'}`}>
              {!highContrast && (
                <div className="absolute top-0 right-0 w-48 h-48 bg-cyan-100/30 rounded-full blur-[80px] opacity-40 pointer-events-none"></div>
              )}
              
              <div className="relative z-10">
                <h3 className="text-xl font-extrabold font-display text-[#0F172A] mb-6">Formulário de Pré-Agendamento</h3>
                
                <form onSubmit={handleFormSubmit} className="space-y-5 text-left">
                  <div>
                    <label className="block text-xs font-bold uppercase mb-1.5 text-slate-700">Seu Nome completo</label>
                    <input 
                      type="text" 
                      id="input-name"
                      required 
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3.5 text-sm focus:outline-none focus:bg-white focus:ring-2 focus:ring-blue-100 focus:border-blue-500 transition-all duration-200 text-slate-900 font-medium" 
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase mb-1.5 text-slate-700">Seu Celular / WhatsApp</label>
                    <input 
                      type="tel" 
                      id="input-phone"
                      required 
                      placeholder="(41) 99622-2432" 
                      value={contactPhone}
                      onChange={(e) => setContactPhone(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3.5 text-sm focus:outline-none focus:bg-white focus:ring-2 focus:ring-blue-100 focus:border-blue-500 transition-all duration-200 text-slate-900 font-medium" 
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase mb-1.5 text-slate-700">Breve Descrição do Caso / Sintomas</label>
                    <textarea 
                      id="input-message"
                      rows={3} 
                      required 
                      placeholder="Ex: Bebê de 6 meses com suspeita de atraso de foco visual..."
                      value={contactMsg}
                      onChange={(e) => setContactMsg(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3.5 text-sm focus:outline-none focus:bg-white focus:ring-2 focus:ring-blue-100 focus:border-blue-500 transition-all duration-200 text-slate-900 font-medium" 
                    />
                  </div>
                  
                  <button 
                    id="submit-form-btn"
                    type="submit" 
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-2xl shadow-lg shadow-blue-100 hover:shadow-xl transition-all duration-350 cursor-pointer text-sm"
                  >
                    Enviar Pré-Agendamento & Conversar no WhatsApp
                  </button>
                </form>

                {formSubmitted && (
                  <div className="mt-4 text-center bg-emerald-50 text-emerald-800 border border-emerald-100 p-4 rounded-2xl text-xs font-bold transition">
                    ✓ Sucesso! Abrindo seu WhatsApp com os dados pré-preenchidos...
                  </div>
                )}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* FOOTER - Premium Dark Navy */}
      <footer className={`py-16 border-t text-xs sm:text-sm text-left transition-colors duration-300 ${highContrast ? 'bg-black border-slate-800 text-white' : 'bg-[#0b111e] border-slate-950 text-slate-300'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-12 mb-12">
            <div>
              <span className="block font-extrabold text-base font-display mb-4 text-white">
                Estimulação Visual - Darlene Kloster
              </span>
              <p className="text-xs leading-relaxed max-w-sm text-slate-400">
                Desenvolvimento, modulação e reabilitação visual baseados em metodologias humanizadas de alto padrão e neurociência aplicada.
              </p>
            </div>
            <div>
              <span className="block font-extrabold text-base font-display mb-4 text-white">
                Contato Direto
              </span>
              <p className="text-xs space-y-1.5 text-slate-400">
                <span>Atendimento presencial e online</span><br/>
                <span>Curitiba - Paraná</span><br/>
                <strong className="text-[#67E8F9]">WhatsApp: (41) 99622-2432</strong>
              </p>
            </div>
            <div>
              <span className="block font-extrabold text-base font-display mb-4 text-white">
                Redes Sociais
              </span>
              <div className="flex flex-col gap-2.5">
                <a href="https://instagram.com/darlingkloster" target="_blank" rel="noopener noreferrer" className="hover:text-pink-400 transition-colors text-xs flex items-center gap-1.5 text-slate-300">
                  <Instagram className="w-4 h-4 text-pink-400 shrink-0" /> Instagram: @darlingkloster
                </a>
                <a href="#" className="hover:text-blue-400 transition-colors text-xs flex items-center gap-1.5 text-slate-300">
                  <Facebook className="w-4 h-4 text-blue-450 shrink-0" /> Facebook: Darlene Kloster
                </a>
              </div>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-slate-500 text-xs">
            <span>&copy; 2026 Estimulação Visual - Darlene Kloster. Todos os direitos reservados.</span>
            <span>Desenvolvido com foco em acessibilidade e neurodesenvolvimento.</span>
          </div>
        </div>
      </footer>

      {/* FLOATING LEFT ASSISTANT */}
      {!assistantDismissed && (
        <div className="fixed left-4 sm:left-6 bottom-24 z-50 flex items-end gap-2 sm:gap-3.5 max-w-[260px] sm:max-w-[320px] transition flex animate-float">
          <button 
            id="dismiss-assistant-btn"
            onClick={() => setAssistantDismissed(true)} 
            className="absolute -top-2 right-0 bg-slate-950 text-white rounded-full w-5 h-5 flex items-center justify-center font-bold text-[10px] cursor-pointer shadow border border-slate-800 hover:bg-slate-800 z-10"
            aria-label="Dismiss assistant"
          >
            ×
          </button>
          <div onClick={() => handleWhatsAppRedirect()} className="relative cursor-pointer shrink-0">
            <div className="absolute inset-0 bg-blue-500 rounded-full animate-pulse-ring opacity-60"></div>
            <div className="relative w-14 h-14 rounded-full border-4 border-blue-600 shadow-2xl overflow-hidden bg-white">
              <img 
                src="https://i.postimg.cc/2ysWzV2L/Chat-GPT-Image-23-de-jun-de-2026-18-29-04.png" 
                alt="Avatar Darlene Kloster" 
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover" 
              />
            </div>
          </div>
          <div 
            onClick={() => handleWhatsAppRedirect()}
            className="bg-white p-4 rounded-[24px] rounded-bl-none border border-slate-200 shadow-2xl cursor-pointer hover:shadow-xl transition text-left"
          >
            <p className="text-[11px] text-slate-800 leading-normal font-semibold">
              {assistantMessages[assistantMessageIndex]}
            </p>
            <div className="mt-1.5 flex items-center gap-1 text-[9px] font-bold text-blue-600 uppercase tracking-widest">
              <span className="animate-ping h-1.5 w-1.5 rounded-full bg-blue-500 inline-block mr-0.5"></span> Falar no WhatsApp
            </div>
          </div>
        </div>
      )}

      {/* FLOATING RIGHT WHATSAPP ACTION */}
      <button 
        id="floating-whatsapp-action"
        onClick={() => handleWhatsAppRedirect()}
        className="fixed right-6 bottom-6 z-50 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-full flex items-center gap-2 shadow-2xl shadow-blue-500/30 transition hover:scale-105 active:scale-95 cursor-pointer font-bold text-xs sm:text-sm animate-pulse-ring"
      >
        <MessageCircle className="w-5 h-5 fill-current shrink-0" />
        <span>Falar agora</span>
      </button>

      {/* MODAL LER ARTIGO DO BLOG */}
      {selectedArticle && (
        <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white max-w-2xl w-full rounded-[40px] p-8 border border-slate-200 relative shadow-2xl text-left max-h-[85vh] overflow-y-auto">
            <button 
              id="close-article-modal"
              onClick={() => setSelectedArticle(null)}
              className="absolute top-5 right-5 bg-slate-100 text-slate-700 rounded-full w-8 h-8 flex items-center justify-center font-bold cursor-pointer hover:opacity-80"
            >
              ×
            </button>
            <span className="text-xs font-bold text-blue-600 uppercase tracking-widest block mb-2">Artigo de Especialista</span>
            <h3 className="text-xl sm:text-2xl font-extrabold font-display leading-snug mb-4 text-[#0F172A]">{selectedArticle.title}</h3>
            <div className="h-px bg-slate-200 mb-6"></div>
            <p className="text-sm text-slate-700 leading-relaxed mb-6 whitespace-pre-line font-medium">
              {selectedArticle.content}
            </p>
            <div className="bg-blue-50 p-5 rounded-3xl border border-blue-100 flex flex-col sm:flex-row justify-between items-center gap-4">
              <div className="text-left">
                <span className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Dúvidas sobre o conteúdo?</span>
                <span className="block text-sm font-extrabold text-blue-900 font-display">Converse com Darlene Kloster</span>
              </div>
              <button 
                id="article-wa-cta"
                onClick={() => {
                  handleWhatsAppRedirect(`Olá Darlene, li seu artigo "${selectedArticle.title}" e gostaria de marcar uma avaliação.`);
                  setSelectedArticle(null);
                }}
                className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl font-bold text-xs shrink-0 transition"
              >
                Esclarecer no WhatsApp
              </button>
            </div>
          </div>
        </div>
      )}

      {/* CINEMATIC INTRO OVERLAY */}
      {showIntro && <CinematicIntro onComplete={() => setShowIntro(false)} />}

    </div>
  );
}
