import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Check, ArrowRight, Send, Linkedin, Mail, User } from 'lucide-react';
import { useUI } from '../context/UIContext';

interface ProposalWizardProps {
  isOpen: boolean;
  onClose: () => void;
  serviceTitle: string;
}

const ProposalWizard: React.FC<ProposalWizardProps> = ({ isOpen, onClose, serviceTitle }) => {
  const { setIsHeaderHidden } = useUI();
  const [step, setStep] = useState(1);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    scope: '',
    profile: '',
    name: '',
    email: ''
  });

  const totalSteps = 3;
  const progress = (step / totalSteps) * 100;

  // Header visibility and Reset form on close
  useEffect(() => {
    setIsHeaderHidden(isOpen);
    if (!isOpen) {
      const timer = setTimeout(() => {
        setStep(1);
        setIsSubmitted(false);
        setFormData({
          scope: '',
          profile: '',
          name: '',
          email: ''
        });
      }, 500); // Wait for transition
      return () => clearTimeout(timer);
    }
  }, [isOpen, setIsHeaderHidden]);

  const handleNext = () => {
    if (step < totalSteps) setStep(step + 1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  const scopeOptions = ['Liderança', 'Estratégia', 'Digital', 'Soft Skills', 'Gestão de Equipas'];
  const profileOptions = ['Executivo', 'CEO / Founder', 'HR Manager', 'Diretor de Departamento'];

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 md:p-8">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/40 backdrop-blur-md"
          />

          {/* Form Container */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl bg-black/80 backdrop-blur-[40px] border border-white/10 rounded-[40px] shadow-2xl overflow-hidden flex flex-col"
          >
            {/* Progress Bar */}
            {!isSubmitted && (
              <div className="absolute top-0 left-0 w-full h-1 bg-white/5">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  className="h-full bg-[#5de0e6] shadow-[0_0_15px_rgba(93,224,230,0.8)]"
                />
              </div>
            )}

            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors z-50 text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="p-8 md:p-12 flex-grow flex flex-col">
              <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  <motion.div
                    key={step}
                    initial={{ x: 20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: -20, opacity: 0 }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                    className="flex-grow flex flex-col"
                  >
                    {/* Step Header */}
                    <div className="mb-10">
                      <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#5de0e6] mb-2 block">
                        Passo {step} de {totalSteps}
                      </span>
                      <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-white">
                        {step === 1 && "Em que área podemos potenciar a sua carreira?"}
                        {step === 2 && "Qual o seu perfil atual?"}
                        {step === 3 && "Como podemos entrar em contacto?"}
                      </h2>
                      <p className="text-gray-400 mt-2 text-sm font-medium">
                        Solicitação para: <span className="text-white">{serviceTitle}</span>
                      </p>
                    </div>

                    {/* Step Content */}
                    <div className="flex-grow">
                      {step === 1 && (
                        <div className="flex flex-wrap gap-3">
                          {scopeOptions.map((option) => (
                            <button
                              key={option}
                              onClick={() => {
                                setFormData({ ...formData, scope: option });
                                handleNext();
                              }}
                              className={`px-6 py-4 rounded-2xl border transition-all text-sm font-bold tracking-wide ${
                                formData.scope === option
                                  ? 'bg-[#5de0e6] text-black border-[#5de0e6] shadow-lg'
                                  : 'bg-white/5 border-white/10 text-white hover:border-white/30 hover:bg-white/10'
                              }`}
                            >
                              {option}
                            </button>
                          ))}
                        </div>
                      )}

                      {step === 2 && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {profileOptions.map((option) => (
                            <button
                              key={option}
                              onClick={() => {
                                setFormData({ ...formData, profile: option });
                                handleNext();
                              }}
                              className={`p-6 rounded-2xl border transition-all text-left group ${
                                formData.profile === option
                                  ? 'bg-[#5de0e6] text-black border-[#5de0e6] shadow-lg'
                                  : 'bg-white/5 border-white/10 text-white hover:border-white/30 hover:bg-white/10'
                              }`}
                            >
                              <span className="text-xs font-bold uppercase tracking-widest opacity-50 mb-2 block">Perfil</span>
                              <span className="text-lg font-bold">{option}</span>
                            </button>
                          ))}
                        </div>
                      )}

                      {step === 3 && (
                        <form onSubmit={handleSubmit} className="space-y-8">
                          <div className="relative group">
                            <User className="absolute left-0 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 group-focus-within:text-[#5de0e6] transition-colors" />
                            <input
                              required
                              type="text"
                              placeholder="Nome Completo"
                              value={formData.name}
                              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                              className="w-full bg-transparent border-b-2 border-white/10 py-4 pl-10 text-lg font-medium focus:outline-none focus:border-[#5de0e6] transition-all placeholder:text-white/30 text-white"
                            />
                            <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#5de0e6] group-focus-within:w-full transition-all duration-500 shadow-[0_0_10px_rgba(93,224,230,0.5)]" />
                          </div>

                          <div className="relative group">
                            <Mail className="absolute left-0 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 group-focus-within:text-[#5de0e6] transition-colors" />
                            <input
                              required
                              type="email"
                              placeholder="Email Corporativo"
                              value={formData.email}
                              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                              className="w-full bg-transparent border-b-2 border-white/10 py-4 pl-10 text-lg font-medium focus:outline-none focus:border-[#5de0e6] transition-all placeholder:text-white/30 text-white"
                            />
                            <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#5de0e6] group-focus-within:w-full transition-all duration-500 shadow-[0_0_10px_rgba(93,224,230,0.5)]" />
                          </div>

                          <button
                            type="submit"
                            className="relative w-full group/submit overflow-hidden py-5 bg-black text-white text-xs font-bold uppercase tracking-[0.3em] rounded-2xl transition-all shadow-xl"
                          >
                            <span className="relative z-10 flex items-center justify-center gap-3">
                              Enviar Solicitação <Send className="w-4 h-4" />
                            </span>
                            <div className="absolute inset-0 bg-[#5de0e6] translate-y-full group-hover/submit:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)]" />
                          </button>
                        </form>
                      )}
                    </div>

                    {/* Navigation Footer */}
                    {step < 3 && (
                      <div className="mt-12 flex justify-between items-center">
                        <button
                          onClick={() => step > 1 && setStep(step - 1)}
                          className={`text-xs font-bold uppercase tracking-widest transition-opacity ${step === 1 ? 'opacity-0 pointer-events-none' : 'opacity-40 hover:opacity-100'} text-white`}
                        >
                          Voltar
                        </button>
                        <div className="flex gap-1">
                          {[1, 2, 3].map((s) => (
                            <div
                              key={s}
                              className={`w-1.5 h-1.5 rounded-full transition-all duration-500 ${
                                s === step ? 'w-6 bg-[#5de0e6]' : 'bg-white/10'
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                    )}
                  </motion.div>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="flex-grow flex flex-col items-center justify-center text-center py-12"
                  >
                    <div className="w-24 h-24 rounded-full bg-[#5de0e6]/20 flex items-center justify-center mb-8 shadow-[0_0_40px_rgba(93,224,230,0.3)]">
                      <Check className="w-10 h-10 text-[#5de0e6]" />
                    </div>
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-4">
                      A sua jornada de elite começa agora.
                    </h2>
                    <p className="text-gray-400 text-lg font-medium max-w-md">
                      Entraremos em contacto em 24h para desenhar o seu percurso personalizado.
                    </p>
                    <button
                      onClick={onClose}
                      className="mt-12 px-10 py-4 bg-[#5de0e6] text-black text-[10px] font-bold uppercase tracking-[0.2em] rounded-full hover:scale-105 transition-all"
                    >
                      Fechar
                    </button>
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

export default ProposalWizard;
