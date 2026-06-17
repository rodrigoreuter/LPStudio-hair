"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { 
  Sparkles, 
  Award, 
  Star, 
  MapPin, 
  Phone, 
  Clock, 
  Menu, 
  X, 
  Scissors, 
  Flame, 
  ShieldCheck, 
  Compass,
  ArrowRight,
  ChevronRight,
  Wand2,
  Crown,
  Droplet,
  Gem
} from "lucide-react";
import BeforeAfter from "@/components/BeforeAfter";
import BookingWizard from "@/components/BookingWizard";

// Mock do Portfolio
const PORTFOLIO_ITEMS = [
  { id: 1, title: "Loiro Perolado Levemente Acinzentado", desc: "Babylights ultrafinas integradas com matização perolada fria, sem marcas.", image: "/portfolio-1.png" },
  { id: 2, title: "Loiro Dourado Tridimensional", desc: "Luminosidade luxuosa e quente, com ondas volumosas e alta saúde capilar.", image: "/portfolio-2.png" },
  { id: 3, title: "Iluminação Personalizada", desc: "Contorno facial avelã e mel com esfumado suave de raiz para morenas.", image: "/portfolio-3.png" },
  { id: 4, title: "Loiro Platinado Curto", desc: "Corte despojado com tom platinado uniforme e blindagem pós-descoloração.", image: "/portfolio-4.png" },
  { id: 5, title: "Iluminado Contorno & Ondas", desc: "Iluminação estratégica em tons mel quente com alta definição de brilho.", image: "/portfolio-5.png" }
];

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="bg-[#1A1A1A] text-white font-sans overflow-x-hidden min-h-screen">
      
      {/* ==========================================
           1. NAVBAR FIXA
           ========================================== */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#1A1A1A]/90 backdrop-blur-md border-b border-gold/15 transition-all py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <a href="#inicio" className="flex flex-col items-center md:items-start select-none group hover:opacity-95 transition-all">
              <span className="font-script text-3xl md:text-[38px] text-white font-normal leading-none tracking-wide">
                Studio Hair
              </span>
              <div className="flex items-center gap-1.5 w-full mt-1">
                <span className="h-[1px] bg-white/20 flex-grow" />
                <span className="font-sans text-[8px] sm:text-[9px] font-bold tracking-[0.25em] text-white uppercase whitespace-nowrap">
                  Loiros & Cia
                </span>
                <span className="h-[1px] bg-white/20 flex-grow" />
              </div>
            </a>

            {/* Links Desktop */}
            <div className="hidden md:flex items-center gap-3 lg:gap-6">
              {["Início", "Diferenciais", "Serviços", "Antes & Depois", "Portfólio", "Agendamento", "Localização"].map((item) => {
                const linkId = item.toLowerCase().replace(/ & /g, "-").replace(/í/g, "i").replace(/ó/g, "o").replace(/ç/g, "c").replace(/ã/g, "a");
                return (
                  <a 
                    key={item} 
                    href={`#${linkId}`} 
                    className="text-[10px] lg:text-xs font-semibold uppercase tracking-wider text-gray-300 hover:text-gold transition-colors duration-200 whitespace-nowrap"
                  >
                    {item}
                  </a>
                );
              })}
            </div>

            {/* CTA Desktop */}
            <div className="hidden md:block">
              <a 
                href="#agendamento" 
                className="inline-flex items-center justify-center px-4 py-2.5 lg:px-6 lg:py-3 border border-transparent text-[10px] lg:text-xs font-bold uppercase tracking-wider rounded-full text-black bg-gradient-to-r from-gold to-gold-light hover:from-gold-light hover:to-gold transition-all duration-300 shadow-lg shadow-gold/25 whitespace-nowrap"
              >
                Agendar Agora
              </a>
            </div>

            {/* Hamburger Mobile */}
            <div className="md:hidden">
              <button 
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-gray-400 hover:text-white p-2"
                aria-label="Menu Principal"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Panel */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#1A1A1A] border-b border-gold/15 py-4 px-6 space-y-3">
            {["Início", "Diferenciais", "Serviços", "Antes & Depois", "Portfólio", "Agendamento", "Localização"].map((item) => {
              const linkId = item.toLowerCase().replace(/ & /g, "-").replace(/í/g, "i").replace(/ó/g, "o").replace(/ç/g, "c").replace(/ã/g, "a");
              return (
                <a 
                  key={item} 
                  href={`#${linkId}`} 
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-sm font-semibold uppercase tracking-wider text-gray-300 hover:text-gold py-2"
                >
                  {item}
                </a>
              );
            })}
            <a 
              href="#agendamento"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-center py-3 bg-gradient-to-r from-gold to-gold-light text-black font-bold uppercase text-xs tracking-wider rounded-full"
            >
              Agendar Agora
            </a>
          </div>
        )}
      </nav>

      {/* ==========================================
           2. HERO SECTION
           ========================================== */}
      <section id="inicio" className="relative pt-32 pb-20 md:py-40 min-h-screen flex items-center justify-center bg-gradient-to-b from-black via-[#1E190D]/40 to-[#1A1A1A]">
        {/* Efeito de brilho de fundo */}
        <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_50%_40%,_rgba(201,168,76,0.1)_0%,_transparent_60%)] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Lado Esquerdo - Chamada Principal */}
            <div className="lg:col-span-7 text-center lg:text-left space-y-6">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 bg-gold/10 border border-gold/45 text-gold-light px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-widest"
              >
                <Award className="w-3.5 h-3.5" /> +20 Anos de Autoridade em Itajaí/SC
              </motion.div>

              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-tight"
              >
                Seu loiro <span className="text-gold-gradient">perfeito</span> e saudável começa aqui
              </motion.h1>

              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-gray-400 text-sm sm:text-base md:text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed font-light"
              >
                Especialistas em mechas de alta definição, balayage esculpida, mega hair invisível e terapia molecular capilar. A joia do loiro no litoral catarinense.
              </motion.p>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4"
              >
                <a 
                  href="#agendamento" 
                  className="px-8 py-4 bg-gradient-to-r from-gold to-gold-light text-black font-bold uppercase text-xs tracking-wider rounded-full hover:scale-105 transition shadow-lg shadow-gold/20 flex items-center justify-center gap-2"
                >
                  Agendar Online <ArrowRight className="w-4 h-4" />
                </a>
                <a 
                  href="https://wa.me/5547933441438?text=Olá! Gostaria de agendar um atendimento premium no Studio Hair Loiros & Cia 😊" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="px-8 py-4 bg-white/5 border border-white/10 hover:border-gold/40 hover:bg-white/10 text-white font-bold uppercase text-xs tracking-wider rounded-full transition flex items-center justify-center gap-2"
                >
                  Suporte no WhatsApp
                </a>
              </motion.div>

              {/* Stats Counters */}
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="grid grid-cols-3 gap-6 pt-8 max-w-md mx-auto lg:mx-0 border-t border-white/5"
              >
                <div>
                  <span className="block font-serif text-3xl font-bold text-gold-light">4,7 ★</span>
                  <span className="block text-[10px] text-gray-500 uppercase tracking-widest mt-1">Google Reviews</span>
                </div>
                <div>
                  <span className="block font-serif text-3xl font-bold text-gold-light">87+</span>
                  <span className="block text-[10px] text-gray-500 uppercase tracking-widest mt-1">Avaliações Reais</span>
                </div>
                <div>
                  <span className="block font-serif text-3xl font-bold text-gold-light">+20</span>
                  <span className="block text-[10px] text-gray-500 uppercase tracking-widest mt-1">Anos de Mercado</span>
                </div>
              </motion.div>
            </div>

            {/* Lado Direito - Mockup Visual Premium */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7 }}
              className="lg:col-span-5 flex justify-center"
            >
              <div className="relative w-full max-w-sm aspect-[4/5] rounded-3xl overflow-hidden border border-gold/20 shadow-2xl bg-gradient-to-br from-[#2D2310] via-black to-black p-1">
                <div className="w-full h-full rounded-[22px] overflow-hidden bg-black/40 flex flex-col justify-between p-8 relative">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(201,168,76,0.15)_0%,_transparent_55%)]" />
                  
                  <div className="flex justify-between items-start relative z-10">
                    <span className="text-[10px] font-bold tracking-widest text-gold-light uppercase border border-gold/30 bg-black/40 px-3 py-1 rounded-full">Exclusividade</span>
                    <Sparkles className="w-5 h-5 text-gold-light" />
                  </div>

                  <div className="space-y-4 relative z-10">
                    <span className="text-[10px] font-semibold tracking-widest text-gold uppercase">Studio Hair Loiros & Cia</span>
                    <h3 className="font-serif text-3xl text-white font-medium leading-snug">O loiro que reflete quem você realmente é.</h3>
                    <p className="text-xs text-gray-400 leading-relaxed font-light">Uma consultoria visagista individualizada transforma o diagnóstico de colorimetria em uma obra de arte.</p>
                  </div>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* ==========================================
           3. SEÇÃO "DIFERENCIAIS"
           ========================================== */}
      <section id="diferenciais" className="py-24 bg-cream text-black relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-bold text-gold uppercase tracking-widest">Excelência Comprovada</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold">Por que somos a referência em Itajaí?</h2>
            <div className="w-12 h-0.5 bg-gold mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Award, t: "Loiro Altamente Saudável", d: "Coloristas com formação internacional focados na preservação absoluta da fibra e estrutura capilar." },
              { icon: ShieldCheck, t: "Mega Hair Imperceptível", d: "Métodos modernos de fita adesiva invisible e micropele, garantindo volume, comprimento e caimento natural." },
              { icon: Compass, t: "Consultoria de Visagismo", d: "Não aplicamos técnicas genéricas. Avaliamos seu tom de pele, contraste social e comportamento capilar." },
              { icon: Star, t: "Nota Máxima no Google", d: "Aprovado por mais de 87 clientes com feedback impecável sobre atendimento, carinho e resultado." }
            ].map((card, i) => {
              const Icon = card.icon;
              return (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="bg-white p-8 rounded-2xl shadow-md border border-gold-light/10 hover:border-gold/30 hover:-translate-y-1.5 transition-all duration-300"
                >
                  <span className="w-12 h-12 rounded-xl bg-gold/10 text-gold flex items-center justify-center mb-6"><Icon className="w-6 h-6" /></span>
                  <h3 className="font-serif text-lg font-bold mb-3">{card.t}</h3>
                  <p className="text-gray-600 text-xs md:text-sm leading-relaxed">{card.d}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ==========================================
           4. SEÇÃO DE SERVIÇOS
           ========================================== */}
      <section id="servicos" className="py-24 bg-black relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-bold text-gold uppercase tracking-widest">Cardápio de Serviços</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold">Nossas Especialidades de Luxo</h2>
            <div className="w-12 h-0.5 bg-gold mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { id: "mechas", icon: Sparkles, t: "Loiro Perfeito & Mechas", d: "Iluminação sob medida com babylights, contouring ou balayage livre. Inclui proteção plex durante o processo.", price: "A partir de R$ 350" },
              { id: "colorimetria", icon: Wand2, t: "Diagnóstico de Colorimetria", d: "Correção de ruivos, remoção de tons escuros e harmonização com cor de pele utilizando tinturas importadas.", price: "A partir de R$ 180" },
              { id: "megahair", icon: Crown, t: "Mega Hair Invisível de Fita", d: "Técnica ultra confortável e invisível para preenchimento de pontas, volume extra ou alongamento luxuoso.", price: "A partir de R$ 580" },
              { id: "corte", icon: Scissors, t: "Corte Feminino com Visagismo", d: "Estudo da forma do rosto para criar um corte fluido que harmonize com seu estilo e tipo de cabelo.", price: "A partir de R$ 90" },
              { id: "tratamento", icon: Droplet, t: "Tratamento Molecular Capilar", d: "Fusão de queratina, aminoácidos e lipídios sob vácuo de vapor quente para reparar cabelos danificados.", price: "A partir de R$ 120" },
              { id: "loiro-completo", icon: Gem, t: "Protocolo Loiro Completo", d: "A transformação integral definitiva: descoloração, reconstrução pré/pós, matização e finalização.", price: "A partir de R$ 680" }
            ].map((service, i) => {
              const IconComponent = service.icon;
              return (
                <motion.div 
                  key={service.id}
                  initial={{ opacity: 0, y: 35 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.05 }}
                  className="bg-[#151515] p-8 rounded-2xl border-t-2 border-gold hover:border-gold-light hover:-translate-y-2 transition-all duration-300 flex flex-col justify-between h-full group"
                >
                  <div>
                    <span className="text-gold bg-white/5 w-14 h-14 rounded-xl flex items-center justify-center mb-6">
                      <IconComponent className="w-7 h-7 stroke-[1.25]" />
                    </span>
                    <h3 className="font-serif text-xl font-bold text-white mb-3">{service.t}</h3>
                    <p className="text-gray-400 text-xs md:text-sm leading-relaxed mb-6 font-light">{service.d}</p>
                  </div>
                  <div className="flex justify-between items-center border-t border-white/5 pt-4">
                    <span className="text-gold-light font-bold text-sm">{service.price}</span>
                    <button 
                      onClick={() => {
                        if ((window as any).bookingShortcut) {
                          (window as any).bookingShortcut(service.id);
                        }
                      }}
                      className="text-xs font-semibold text-white group-hover:text-gold-light flex items-center gap-1 transition"
                    >
                      Agendar este serviço <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ==========================================
           5. SEÇÃO "ANTES & DEPOIS" (Slider Interativo)
           ========================================== */}
      <section id="antes-depois" className="py-24 bg-[#1E190E]/30 relative border-y border-gold/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-bold text-gold uppercase tracking-widest">Transformações de Impacto</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold">Deslize para ver o resultado</h2>
            <p className="text-gray-400 text-xs md:text-sm leading-relaxed mt-2">Clique e arraste a barra no centro para comparar a saúde e a cor do fio antes e depois do nosso protocolo.</p>
          </div>

          <BeforeAfter />
        </div>
      </section>

      {/* ==========================================
           6. SEÇÃO "PORTFÓLIO" (Reveal Smooth Animations)
           ========================================== */}
      <section id="portfolio" className="py-24 bg-black relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-bold text-gold uppercase tracking-widest">Galeria de Beleza</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold">Nosso Portfólio de Luxo</h2>
            <div className="w-12 h-0.5 bg-gold mx-auto mt-4" />
          </div>

          {/* Grid de Portfólio com Animação Scroll-Reveal */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PORTFOLIO_ITEMS.map((item, i) => (
              <motion.div 
                key={item.id}
                initial={{ opacity: 0, y: 55 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                className="relative overflow-hidden rounded-2xl group border border-white/5"
              >
                {/* Imagem Real do Portfolio com Overlay de Texto */}
                <div className="aspect-[3/4] w-full bg-neutral-900 relative overflow-hidden">
                  <img 
                    src={item.image} 
                    alt={item.title} 
                    className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    draggable="false"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/45 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
                  
                  <div className="absolute bottom-0 left-0 right-0 p-6 space-y-2.5 z-10">
                    <span className="text-[9px] font-bold text-gold uppercase tracking-widest border border-gold/45 bg-black/60 px-2.5 py-0.5 rounded-full inline-block">Trabalho Real</span>
                    <h3 className="font-serif text-lg font-bold text-white leading-snug">{item.title}</h3>
                    <p className="text-gray-300 text-xs font-light leading-relaxed group-hover:text-white transition-colors">{item.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ==========================================
           7. SISTEMA DE AGENDAMENTO (Wizard Component)
           ========================================== */}
      <section id="agendamento" className="py-24 bg-[#1A1A1A] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-bold text-gold uppercase tracking-widest">Reserva Imediata</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold">Solicite seu Horário</h2>
            <div className="w-12 h-0.5 bg-gold mx-auto mt-4" />
          </div>

          <BookingWizard />
        </div>
      </section>

      {/* ==========================================
           8. LOCALIZAÇÃO E CONTATOS
           ========================================== */}
      <section id="localizacao" className="py-24 bg-cream text-black relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-bold text-gold uppercase tracking-widest">Visite Nosso Espaço</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold">Onde Nos Encontrar</h2>
            <div className="w-12 h-0.5 bg-gold mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Info */}
            <div className="lg:col-span-5 space-y-6">
              {[
                { icon: MapPin, title: "Nosso Endereço", val: "R. Dr. Pedro Rangel, 241 - São João", val2: "Itajaí - SC, 88304-430 (Edifício Monte Castelo)" },
                { icon: Phone, title: "Telefones & WhatsApp", val: "Fixo: (47) 3344-1438", val2: "Celular/WhatsApp: (47) 93344-1438" },
                { icon: Clock, title: "Horários de Funcionamento", val: "Segunda a Sexta: 09:00 às 19:00", val2: "Sábado: 09:00 às 17:00 | Domingo: Fechado" }
              ].map((item, i) => {
                const Icon = item.icon;
                return (
                  <div key={i} className="flex items-start gap-4 p-5 bg-white rounded-2xl border border-gold-light/10 shadow-sm">
                    <span className="w-10 h-10 rounded-xl bg-gold/10 text-gold flex items-center justify-center flex-shrink-0"><Icon className="w-5 h-5" /></span>
                    <div>
                      <h4 className="font-serif font-bold text-base">{item.title}</h4>
                      <p className="text-xs sm:text-sm text-gray-600 mt-1 leading-relaxed">{item.val}</p>
                      <p className="text-xs sm:text-sm text-gray-500 leading-relaxed">{item.val2}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Map Frame */}
            <div className="lg:col-span-7">
              <div className="rounded-3xl overflow-hidden border border-gold/15 shadow-lg h-[350px] sm:h-[400px] relative">
                <iframe 
                  src="https://maps.google.com/maps?q=R.%20Dr.%20Pedro%20Rangel%2C%20241%20-%20S%C3%A3o%20Jo%C3%A3o%2C%20Itaja%C3%AD%20-%20SC%2C%2088304-430&t=&z=16&ie=UTF8&iwloc=&output=embed" 
                  className="w-full h-full border-0" 
                  allowFullScreen={false} 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Localização do Salão no Maps"
                />
              </div>
              <div className="text-center mt-6">
                <a 
                  href="https://maps.app.goo.gl/3Xg499jR2Y555K3R7" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-gold to-gold-light text-black font-bold uppercase text-xs tracking-wider rounded-full hover:scale-105 transition shadow-lg shadow-gold/20"
                >
                  Abrir Rota no Google Maps
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
           9. BOTÃO DE AGENDAMENTO FLUTUANTE QUE PULSA
           ========================================== */}
      <a 
        href="#agendamento"
        className="fixed bottom-6 right-6 z-40 bg-gold text-black w-14 h-14 rounded-full flex items-center justify-center shadow-2xl hover:scale-110 active:scale-95 transition-all duration-300 animate-pulse border border-white/40"
        style={{ animationDuration: "2.5s" }}
        aria-label="Agendar atendimento agora"
      >
        <Sparkles className="w-6 h-6 text-black" />
      </a>

      {/* ==========================================
           10. FOOTER
           ========================================== */}
      <footer className="bg-black text-white py-16 border-t border-gold/15 text-xs sm:text-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
            
            {/* Coluna 1: Logo & Socials */}
            <div className="space-y-4">
              <div className="flex flex-col items-start select-none">
                <span className="font-script text-[32px] text-white font-normal leading-none tracking-wide">
                  Studio Hair
                </span>
                <div className="flex items-center gap-1.5 w-[140px] mt-1">
                  <span className="h-[1px] bg-white/20 flex-grow" />
                  <span className="font-sans text-[9px] font-bold tracking-[0.25em] text-white uppercase whitespace-nowrap">
                    Loiros & Cia
                  </span>
                  <span className="h-[1px] bg-white/20 flex-grow" />
                </div>
              </div>
              <p className="text-gray-400 leading-relaxed font-light">Especialistas em Loiros, Mega Hair e Tratamentos de Luxo. Mais de 20 anos dedicados à autoestima de Itajaí/SC.</p>
              <div className="flex gap-4">
                <a href="https://instagram.com/loirosecia" target="_blank" rel="noopener noreferrer" className="p-2.5 rounded-full bg-white/5 border border-white/10 hover:bg-gold hover:text-black transition" aria-label="Instagram">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
                </a>
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="p-2.5 rounded-full bg-white/5 border border-white/10 hover:bg-gold hover:text-black transition" aria-label="Facebook">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
                </a>
              </div>
            </div>

            {/* Coluna 2: Links */}
            <div className="space-y-4">
              <h4 className="font-serif text-base font-bold text-white border-b border-gold/15 pb-2 inline-block">Navegação</h4>
              <div className="grid grid-cols-2 gap-2 text-gray-400 font-light">
                <a href="#inicio" className="hover:text-gold transition-colors">Início</a>
                <a href="#diferenciais" className="hover:text-gold transition-colors">Diferenciais</a>
                <a href="#servicos" className="hover:text-gold transition-colors">Serviços</a>
                <a href="#antes-depois" className="hover:text-gold transition-colors">Antes & Depois</a>
                <a href="#portfolio" className="hover:text-gold transition-colors">Portfólio</a>
                <a href="#agendamento" className="hover:text-gold transition-colors">Agendamento</a>
              </div>
            </div>

            {/* Coluna 3: Funcionamento */}
            <div className="space-y-4">
              <h4 className="font-serif text-base font-bold text-white border-b border-gold/15 pb-2 inline-block">Atendimento</h4>
              <div className="space-y-2 text-gray-400 font-light">
                <div className="flex justify-between"><span>Segunda a Sexta:</span> <span>09:00 - 19:00</span></div>
                <div className="flex justify-between"><span>Sábado:</span> <span>09:00 - 17:00</span></div>
                <div className="flex justify-between text-red-400"><span>Domingo:</span> <span>Fechado</span></div>
              </div>
            </div>

          </div>

          <div className="border-t border-white/5 pt-8 text-center text-gray-500 text-[10px] sm:text-xs">
            <p>© 2025 Studio Hair Loiros & Cia — R. Dr. Pedro Rangel, 241 - São João, Itajaí/SC</p>
          </div>
        </div>
      </footer>

    </div>
  );
}
