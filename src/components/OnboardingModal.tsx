import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Mail, MailOpen, Lock, ArrowRight, Check, ChevronDown } from 'lucide-react';
import { useUI } from '../context/UIContext';
import { saveLead } from '../lib/leads';

interface OnboardingModalProps {
  type: 'login' | 'signup';
  isOpen: boolean;
  onClose: () => void;
}

const countryCodes = [
  { code: '+351', country: 'Portugal' },
  { code: '+34', country: 'Espanha' },
  { code: '+33', country: 'França' },
  { code: '+44', country: 'Reino Unido' },
  { code: '+1', country: 'EUA/Canadá' },
  { code: '+55', country: 'Brasil' },
  { code: '+244', country: 'Angola' },
  { code: '+238', country: 'Cabo Verde' },
  { code: '+258', country: 'Moçambique' },
];

const OnboardingModal: React.FC<OnboardingModalProps> = ({ type, isOpen, onClose }) => {
  const { setIsHeaderHidden } = useUI();
  const [step, setStep] = useState(1);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    lastName: '',
    email: '',
    phone: '',
    countryCode: '+351',
    password: '',
    confirmPassword: '',
    goal: '',
    experience: '',
    focus: ''
  });

  // Sync header visibility
  React.useEffect(() => {
    setIsHeaderHidden(isOpen);
    if (!isOpen) {
      setStep(1);
      setIsSubmitted(false);
    }
  }, [isOpen, setIsHeaderHidden]);

  const handleNext = () => setStep(s => s + 1);
  const handleBack = () => setStep(s => s - 1);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (type === 'signup') {
      try {
        await saveLead({
          name: formData.name,
          lastName: formData.lastName,
          email: formData.email,
          phone: formData.phone,
          countryCode: formData.countryCode,
          goal: formData.goal,
          experience: formData.experience,
          focus: formData.focus,
          timestamp: new Date().toISOString()
        });
        setIsSubmitted(true);
      } catch (error) {
        console.error('Error saving lead:', error);
      }
    } else {
      setIsSubmitted(true);
    }
  };

  const goalOptions = ['Liderança', 'Transição de Carreira', 'Empreendedorismo'];
  const experienceOptions = ['2-3 anos', '3-5 anos', '6-10 anos', '10+ anos'];
  const focusOptions = ['Estratégia', 'Digital', 'Finanças'];

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center md:p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/40 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full h-full md:h-auto md:max-w-xl bg-black/80 backdrop-blur-[40px] md:rounded-[40px] shadow-2xl overflow-hidden flex flex-col"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors z-50 text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="p-8 md:p-12 flex-grow flex flex-col justify-center">
              <AnimatePresence mode="wait">
                {isSubmitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-8 bg-white/90 backdrop-blur-xl rounded-[30px] p-8"
                  >
                    <div className="w-20 h-20 rounded-full bg-black/5 flex items-center justify-center mx-auto mb-8">
                      <Check className="w-10 h-10 text-black" />
                    </div>
                    <h2 className="text-2xl font-bold text-black mb-4">Sucesso!</h2>
                    <p className="text-black font-extrabold leading-relaxed text-lg">
                      A brochura foi enviada para o seu e-mail. Verifique a sua caixa de entrada.
                    </p>
                    <button
                      onClick={onClose}
                      className="mt-10 px-10 py-4 bg-black text-white text-[10px] font-bold uppercase tracking-[0.2em] rounded-full hover:scale-105 transition-all"
                    >
                      Entendido
                    </button>
                  </motion.div>
                ) : type === 'login' ? (
                  <motion.div
                    key="login"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-10"
                  >
                    <div>
                      <h2 className="text-3xl font-bold tracking-tight text-white">Bem-vindo de volta.</h2>
                      <p className="text-gray-400 mt-2 font-medium">Aceda à sua plataforma de elite.</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-8">
                      <div className="relative group">
                        <Mail className="absolute left-0 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-[#5de0e6] transition-colors" />
                        <input
                          required
                          type="email"
                          placeholder="Email Corporativo"
                          className="w-full bg-transparent border-b-2 border-white/10 py-4 pl-10 text-lg font-medium focus:outline-none focus:border-[#5de0e6] transition-all placeholder:text-white/30 text-white"
                        />
                      </div>
                      <div className="relative group">
                        <Lock className="absolute left-0 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-[#5de0e6] transition-colors" />
                        <input
                          required
                          type="password"
                          placeholder="Palavra-passe"
                          className="w-full bg-transparent border-b-2 border-white/10 py-4 pl-10 text-lg font-medium focus:outline-none focus:border-[#5de0e6] transition-all placeholder:text-white/30 text-white"
                        />
                      </div>
                      
                      <div className="flex justify-between items-center">
                        <button type="button" className="text-sm font-semibold text-gray-400 hover:text-black transition-colors">
                          Recuperar palavra-passe
                        </button>
                      </div>

                      <button
                        type="submit"
                        className="w-full py-5 bg-[#5de0e6] text-white text-xs font-bold uppercase tracking-[0.3em] rounded-2xl shadow-lg shadow-[#5de0e6]/20 hover:scale-[1.02] transition-all"
                      >
                        Entrar na Plataforma
                      </button>
                    </form>
                  </motion.div>
                ) : (
                  <motion.div
                    key={`signup-step-${step}`}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.5 }}
                    className="space-y-10"
                  >
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#5de0e6] mb-2 block">
                        Passo {step} de 4
                      </span>
                      <h2 className="text-3xl font-bold tracking-tight text-white line-clamp-1">
                        {step === 1 && "Qual o seu objetivo principal?"}
                        {step === 2 && "Anos de experiência executiva?"}
                        {step === 3 && "Área de foco prioritária?"}
                        {step === 4 && "Envio da Brochura"}
                      </h2>
                    </div>

                    <div className="space-y-4">
                      {step === 1 && goalOptions.map(opt => (
                        <button
                          key={opt}
                          onClick={() => { setFormData({...formData, goal: opt}); handleNext(); }}
                          className="w-full p-6 text-left rounded-2xl border border-white/5 bg-white/5 hover:bg-[#5de0e6] hover:text-black transition-all group"
                        >
                          <span className="text-lg font-bold">{opt}</span>
                        </button>
                      ))}

                      {step === 2 && experienceOptions.map(opt => (
                        <button
                          key={opt}
                          onClick={() => { setFormData({...formData, experience: opt}); handleNext(); }}
                          className="w-full p-6 text-left rounded-2xl border border-white/5 bg-white/5 hover:bg-[#5de0e6] hover:text-black transition-all group"
                        >
                          <span className="text-lg font-bold">{opt}</span>
                        </button>
                      ))}

                      {step === 3 && focusOptions.map(opt => (
                        <button
                          key={opt}
                          onClick={() => { setFormData({...formData, focus: opt}); handleNext(); }}
                          className="w-full p-6 text-left rounded-2xl border border-white/5 bg-white/5 hover:bg-[#5de0e6] hover:text-black transition-all group"
                        >
                          <span className="text-lg font-bold">{opt}</span>
                        </button>
                      ))}

                      {step === 4 && (
                        <form onSubmit={handleSubmit} className="space-y-6">
                          <div className="grid grid-cols-2 gap-4">
                            <div className="relative group">
                              <input
                                required
                                type="text"
                                placeholder="Nome"
                                value={formData.name}
                                onChange={(e) => setFormData({...formData, name: e.target.value})}
                                className="w-full bg-transparent border-b-2 border-white/20 py-4 text-lg font-medium focus:outline-none focus:border-[#5de0e6] transition-all placeholder:text-white/30 text-white"
                              />
                            </div>
                            <div className="relative group">
                              <input
                                required
                                type="text"
                                placeholder="Apelido"
                                value={formData.lastName}
                                onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                                className="w-full bg-transparent border-b-2 border-white/20 py-4 text-lg font-medium focus:outline-none focus:border-[#5de0e6] transition-all placeholder:text-white/30 text-white"
                              />
                            </div>
                          </div>

                          <div className="relative group">
                            <input
                              required
                              type="email"
                              placeholder="E-mail Corporativo"
                              value={formData.email}
                              onChange={(e) => setFormData({...formData, email: e.target.value})}
                              className="w-full bg-transparent border-b-2 border-white/20 py-4 text-lg font-medium focus:outline-none focus:border-[#5de0e6] transition-all placeholder:text-white/30 text-white"
                            />
                          </div>

                          <div className="flex gap-4">
                            <div className="relative w-1/3">
                              <select
                                value={formData.countryCode}
                                onChange={(e) => setFormData({...formData, countryCode: e.target.value})}
                                className="w-full bg-transparent border-b-2 border-white/20 py-4 text-lg font-medium focus:outline-none focus:border-[#5de0e6] transition-all text-white appearance-none cursor-pointer"
                              >
                                {countryCodes.map(c => (
                                  <option key={c.code} value={c.code} className="bg-black text-white">
                                    {c.code} ({c.country})
                                  </option>
                                ))}
                              </select>
                              <div className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none">
                                <ChevronDown className="w-4 h-4 text-white/30" />
                              </div>
                            </div>
                            <div className="relative flex-grow group">
                              <input
                                required
                                type="tel"
                                placeholder="Nº de Telemóvel"
                                value={formData.phone}
                                onChange={(e) => setFormData({...formData, phone: e.target.value})}
                                className="w-full bg-transparent border-b-2 border-white/20 py-4 text-lg font-medium focus:outline-none focus:border-[#5de0e6] transition-all placeholder:text-white/30 text-white"
                              />
                            </div>
                          </div>

                          <button
                            type="submit"
                            className="w-full py-5 bg-[#5de0e6] text-white text-xs font-bold uppercase tracking-[0.3em] rounded-2xl shadow-lg shadow-[#5de0e6]/20 hover:scale-[1.02] transition-all mt-6"
                          >
                            Receber Brochura
                          </button>
                        </form>
                      )}
                    </div>

                    {step > 1 && (
                      <button
                        onClick={handleBack}
                        className="text-xs font-bold uppercase tracking-widest text-gray-400 hover:text-black transition-colors"
                      >
                        Voltar
                      </button>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default OnboardingModal;
