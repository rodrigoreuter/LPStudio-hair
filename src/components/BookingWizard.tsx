"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Calendar, 
  Clock, 
  User, 
  Sparkles, 
  Check, 
  ChevronLeft, 
  ChevronRight,
  Wand2,
  Crown,
  Scissors,
  Droplet,
  Gem
} from "lucide-react";

interface Service {
  id: string;
  name: string;
  price: string;
  icon: React.ComponentType<{ className?: string }>;
  desc: string;
}

const SERVICES: Service[] = [
  { id: "mechas", name: "Loiro Perfeito & Mechas", price: "A partir de R$ 350", icon: Sparkles, desc: "Iluminação sob medida com babylights, contouring ou balayage livre. Inclui proteção plex." },
  { id: "colorimetria", name: "Diagnóstico de Colorimetria", price: "A partir de R$ 180", icon: Wand2, desc: "Correção de ruivos, remoção de tons escuros e harmonização utilizando tinturas importadas." },
  { id: "megahair", name: "Mega Hair Invisível de Fita", price: "A partir de R$ 580", icon: Crown, desc: "Técnica ultra confortável e invisível para preenchimento de pontas ou alongamento luxuoso." },
  { id: "corte", name: "Corte Feminino com Visagismo", price: "A partir de R$ 90", icon: Scissors, desc: "Estudo da forma do rosto para criar um corte fluido que harmonize com seu estilo." },
  { id: "tratamento", name: "Tratamento Molecular Capilar", price: "A partir de R$ 120", icon: Droplet, desc: "Fusão de queratina, aminoácidos e lipídios sob vácuo de vapor quente para reparação intensa." },
  { id: "loiro-completo", name: "Protocolo Loiro Completo", price: "A partir de R$ 680", icon: Gem, desc: "A transformação integral definitiva: descoloração, reconstrução, matização e finalização." },
];

const TIME_SLOTS = ["09:00", "10:00", "11:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00"];

const MONTHS_BR = [
  "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho",
  "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"
];

export default function BookingWizard() {
  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [calendarMonth, setCalendarMonth] = useState(new Date().getMonth());
  const [calendarYear, setCalendarYear] = useState(new Date().getFullYear());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  // Expor a função bookingShortcut no escopo global para que os botões na página possam acessá-la
  useEffect(() => {
    (window as any).bookingShortcut = (serviceId: string) => {
      const serviceObj = SERVICES.find(s => s.id === serviceId);
      if (serviceObj) {
        setSelectedService(serviceObj);
        setSelectedDate(null);
        setSelectedTime(null);
        setStep(2);
        const bookingSection = document.getElementById("agendamento");
        if (bookingSection) {
          bookingSection.scrollIntoView({ behavior: "smooth" });
        }
      }
    };
    return () => {
      delete (window as any).bookingShortcut;
    };
  }, []);

  // --- Funções Auxiliares do Calendário ---
  const getDaysInMonth = (month: number, year: number) => new Date(year, month + 1, 0).getDate();
  const getFirstDayOfMonth = (month: number, year: number) => new Date(year, month, 1).getDay();

  const handlePrevMonth = () => {
    if (calendarMonth === 0) {
      setCalendarMonth(11);
      setCalendarYear(prev => prev - 1);
    } else {
      setCalendarMonth(prev => prev - 1);
    }
  };

  const handleNextMonth = () => {
    if (calendarMonth === 11) {
      setCalendarMonth(0);
      setCalendarYear(prev => prev + 1);
    } else {
      setCalendarMonth(prev => prev + 1);
    }
  };

  const isPrevMonthDisabled = () => {
    const currentRealMonth = new Date().getMonth();
    const currentRealYear = new Date().getFullYear();
    return calendarYear === currentRealYear && calendarMonth === currentRealMonth;
  };

  // --- Função Estável de Ocupação ---
  const isTimeSlotBusy = (date: Date | null, time: string) => {
    if (!date) return false;
    const dateStr = `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;
    const key = dateStr + time;
    let hash = 0;
    for (let i = 0; i < key.length; i++) {
      hash = key.charCodeAt(i) + ((hash << 5) - hash);
    }
    return Math.abs(hash) % 3 === 0;
  };

  // --- Formatar Máscara de Telefone ---
  const handlePhoneChange = (val: string) => {
    let value = val.replace(/\D/g, "");
    if (value.length > 11) value = value.slice(0, 11);
    
    if (value.length > 6) {
      setPhone(`(${value.slice(0, 2)}) ${value.slice(2, 7)}-${value.slice(7)}`);
    } else if (value.length > 2) {
      setPhone(`(${value.slice(0, 2)}) ${value.slice(2)}`);
    } else if (value.length > 0) {
      setPhone(`(${value}`);
    } else {
      setPhone("");
    }
  };

  // --- Validação de Etapas ---
  const isStepValid = () => {
    switch (step) {
      case 1: return selectedService !== null;
      case 2: return selectedDate !== null;
      case 3: return selectedTime !== null;
      case 4:
        const cleanPhone = phone.replace(/\D/g, "");
        return name.trim().length > 2 && cleanPhone.length >= 10;
      default: return false;
    }
  };

  const handleNext = () => {
    if (isStepValid() && step < 4) {
      setStep(prev => prev + 1);
    } else if (step === 4) {
      sendToWhatsApp();
    }
  };

  const handlePrev = () => {
    if (step > 1) {
      setStep(prev => prev - 1);
    }
  };

  // --- Disparo do Agendamento via WhatsApp ---
  const sendToWhatsApp = () => {
    if (!selectedService || !selectedDate || !selectedTime) return;
    
    const formattedDate = selectedDate.toLocaleDateString("pt-BR");
    let message = `Olá! Gostaria de agendar:\n\n`;
    message += `✂️ *Serviço:* ${selectedService.name}\n`;
    message += `📅 *Data:* ${formattedDate}\n`;
    message += `🕐 *Horário:* ${selectedTime}\n`;
    message += `👤 *Nome:* ${name.trim()}\n`;
    message += `📞 *WhatsApp:* ${phone.trim()}`;
    
    if (notes.trim() !== "") {
      message += `\n\n📝 *Observações:* ${notes.trim()}`;
    }
    
    const encoded = encodeURIComponent(message);
    window.open(`https://wa.me/5547933441438?text=${encoded}`, "_blank");
  };

  // Calendário
  const totalDays = getDaysInMonth(calendarMonth, calendarYear);
  const firstDayIdx = getFirstDayOfMonth(calendarMonth, calendarYear);
  const emptyCells = Array.from({ length: firstDayIdx });
  const dayNumbers = Array.from({ length: totalDays }, (_, i) => i + 1);

  return (
    <div className="w-full max-w-3xl mx-auto bg-dark-card/60 backdrop-blur-xl border border-gold/15 rounded-3xl overflow-hidden shadow-2xl">
      {/* Header */}
      <div className="bg-gradient-to-r from-black to-[#2A2415] p-6 text-center border-b border-gold/10">
        <h3 className="font-serif text-2xl md:text-3xl text-gold-light tracking-wide font-bold">Reserva de Horário Online</h3>
        <p className="text-gray-400 text-xs md:text-sm mt-1">Defina seu atendimento exclusivo em poucos passos</p>
      </div>

      {/* Progress Bar */}
      <div className="px-6 py-5 bg-black/20 border-b border-gold/5">
        <div className="flex justify-between items-center max-w-lg mx-auto relative">
          <div className="absolute left-0 right-0 h-[2px] bg-white/10 z-0" />
          <div 
            className="absolute left-0 h-[2px] bg-gradient-to-r from-gold to-gold-light transition-all duration-300 z-10" 
            style={{ width: `${((step - 1) / 3) * 100}%` }}
          />
          {[
            { n: 1, label: "Serviço", icon: Sparkles },
            { n: 2, label: "Data", icon: Calendar },
            { n: 3, label: "Horário", icon: Clock },
            { n: 4, label: "Confirmação", icon: User }
          ].map((s) => {
            const Icon = s.icon;
            const isActive = step === s.n;
            const isCompleted = step > s.n;
            return (
              <div key={s.n} className="flex flex-col items-center relative z-20">
                <div 
                  className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold border transition-all duration-300 ${
                    isCompleted 
                      ? "bg-gold border-gold text-black" 
                      : isActive 
                        ? "bg-dark border-gold text-gold-light shadow-[0_0_10px_rgba(201,168,76,0.3)]" 
                        : "bg-neutral-800 border-neutral-700 text-neutral-500"
                  }`}
                >
                  {isCompleted ? <Check className="w-4 h-4" /> : s.n}
                </div>
                <span className={`text-[10px] md:text-xs mt-1.5 transition-colors font-medium ${isActive ? "text-gold-light font-bold" : isCompleted ? "text-gold/85" : "text-neutral-500"}`}>
                  {s.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Content Area with Framer Motion Animation */}
      <div className="p-6 md:p-8 min-h-[380px] flex flex-col justify-between">
        <div className="flex-grow">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.25 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-4"
              >
                {SERVICES.map((s) => {
                  const isSel = selectedService?.id === s.id;
                  return (
                    <button
                      key={s.id}
                      onClick={() => {
                        setSelectedService(s);
                        // Avanço automático sutil
                        setTimeout(() => setStep(2), 200);
                      }}
                      className={`flex items-start text-left p-4 rounded-xl border-2 transition-all duration-200 cursor-pointer group ${
                        isSel 
                          ? "bg-gold/10 border-gold shadow-[0_0_15px_rgba(201,168,76,0.1)]" 
                          : "bg-white/5 border-white/5 hover:bg-white/10 hover:border-gold/30"
                      }`}
                    >
                      <span className="mr-4 bg-white/5 w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 text-gold-light group-hover:text-gold transition-colors">
                        <s.icon className="w-6 h-6 stroke-[1.5]" />
                      </span>
                      <div className="flex-grow">
                        <h4 className="font-semibold text-white text-sm md:text-base">{s.name}</h4>
                        <p className="text-gray-400 text-xs mt-0.5 line-clamp-2 leading-relaxed">{s.desc}</p>
                        <span className="text-gold-light font-bold text-xs mt-2 block">{s.price}</span>
                      </div>
                    </button>
                  );
                })}
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.25 }}
                className="max-w-sm mx-auto"
              >
                <div className="bg-black/35 rounded-2xl border border-white/10 p-5">
                  <div className="flex justify-between items-center mb-4">
                    <button 
                      onClick={handlePrevMonth} 
                      disabled={isPrevMonthDisabled()}
                      className="p-1.5 rounded-full border border-white/10 text-white disabled:opacity-20 disabled:cursor-not-allowed hover:bg-white/5 transition"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <span className="font-serif text-lg font-semibold text-white">{MONTHS_BR[calendarMonth]} {calendarYear}</span>
                    <button 
                      onClick={handleNextMonth} 
                      className="p-1.5 rounded-full border border-white/10 text-white hover:bg-white/5 transition"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>
                  
                  <div className="grid grid-cols-7 gap-1 text-center font-bold text-xs text-gold-light uppercase tracking-wider mb-2">
                    {["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sab"].map(d => (
                      <span key={d} className="py-1">{d}</span>
                    ))}
                  </div>

                  <div className="grid grid-cols-7 gap-1.5 text-center">
                    {emptyCells.map((_, i) => (
                      <span key={`empty-${i}`} />
                    ))}
                    {dayNumbers.map((d) => {
                      const thisDate = new Date(calendarYear, calendarMonth, d);
                      thisDate.setHours(0, 0, 0, 0);
                      const isSunday = thisDate.getDay() === 0;
                      const isPast = thisDate < today;
                      const isToday = thisDate.getTime() === today.getTime();
                      const isSel = selectedDate?.getTime() === thisDate.getTime();
                      const isDisabled = isSunday || isPast;

                      return (
                        <button
                          key={`day-${d}`}
                          disabled={isDisabled}
                          onClick={() => {
                            setSelectedDate(thisDate);
                            setSelectedTime(null); // reset do horario
                            setTimeout(() => setStep(3), 200);
                          }}
                          className={`aspect-square rounded-full flex items-center justify-center font-semibold text-xs md:text-sm transition-all duration-150 ${
                            isSel 
                              ? "bg-gradient-to-r from-gold to-gold-light text-black font-bold shadow-md" 
                              : isToday 
                                ? "border-2 border-gold text-gold-light font-bold" 
                                : isDisabled 
                                  ? "text-white/10 cursor-not-allowed pointer-events-none" 
                                  : "text-white hover:bg-white/10"
                          }`}
                        >
                          {d}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.25 }}
                className="max-w-md mx-auto text-center"
              >
                <span className="text-gray-400 text-xs md:text-sm block mb-4">
                  Dia escolhido: <strong className="text-gold-light">{selectedDate?.toLocaleDateString("pt-BR")}</strong>
                </span>

                <div className="grid grid-cols-3 gap-3">
                  {TIME_SLOTS.map((t) => {
                    const isBusy = isTimeSlotBusy(selectedDate, t);
                    const isSel = selectedTime === t;
                    
                    return (
                      <button
                        key={t}
                        disabled={isBusy}
                        onClick={() => {
                          setSelectedTime(t);
                          setTimeout(() => setStep(4), 200);
                        }}
                        className={`py-3 px-4 rounded-xl text-center text-sm font-semibold transition-all border ${
                          isSel 
                            ? "bg-gold border-gold text-black shadow-md font-bold" 
                            : isBusy 
                              ? "bg-neutral-900/40 border-neutral-800 text-neutral-700 cursor-not-allowed pointer-events-none" 
                              : "bg-white/5 border-white/5 hover:bg-white/10 hover:border-gold/30 text-white"
                        }`}
                      >
                        {t}
                        {isBusy && <span className="block text-[9px] text-neutral-600 font-normal">ocupado</span>}
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {step === 4 && (
              <motion.div
                key="step4"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.25 }}
                className="max-w-md mx-auto"
              >
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs text-gray-400 font-medium mb-1.5 uppercase tracking-wider">Nome Completo *</label>
                    <input 
                      type="text" 
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Digite seu nome completo"
                      className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-gold transition"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-gray-400 font-medium mb-1.5 uppercase tracking-wider">WhatsApp *</label>
                    <input 
                      type="tel" 
                      value={phone}
                      onChange={(e) => handlePhoneChange(e.target.value)}
                      placeholder="(47) 99999-9999"
                      className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-gold transition"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-gray-400 font-medium mb-1.5 uppercase tracking-wider">Observações (opcional)</label>
                    <textarea 
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Ex: Desejo fazer mega hair fita adesiva, meu cabelo está na altura dos ombros..."
                      className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-gold transition h-20 resize-none"
                    />
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer Navigation Buttons */}
        <div className="flex justify-between items-center border-t border-white/5 pt-6 mt-8">
          <button
            onClick={handlePrev}
            style={{ visibility: step > 1 ? "visible" : "hidden" }}
            className="flex items-center text-xs md:text-sm font-semibold text-gray-300 hover:text-white transition"
          >
            <ChevronLeft className="w-4 h-4 mr-1" /> Voltar
          </button>
          
          <button
            onClick={handleNext}
            disabled={!isStepValid()}
            className={`flex items-center px-6 py-3 rounded-full text-xs md:text-sm font-bold transition-all duration-200 ${
              step === 4 
                ? "bg-whatsapp text-white hover:bg-whatsapp/90 hover:scale-105 shadow-lg shadow-whatsapp/20" 
                : "bg-gradient-to-r from-gold to-gold-light text-black hover:scale-105 disabled:opacity-40 disabled:scale-100 disabled:cursor-not-allowed"
            }`}
          >
            {step === 4 ? "Confirmar via WhatsApp" : "Avançar"}
            {step !== 4 && <ChevronRight className="w-4 h-4 ml-1" />}
          </button>
        </div>
      </div>
    </div>
  );
}
