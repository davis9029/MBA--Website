import React, { useState, useRef } from 'react';
import { motion } from "motion/react";
import { Volume2, VolumeX } from "lucide-react";

interface Testimonial {
  id: number;
  name: string;
  title: string;
  videoUrl: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Inês Cravo",
    title: "Aluna Alumni",
    videoUrl: "https://youtube.com/shorts/0Fkkgg49Ae0?feature=share"
  },
  {
    id: 2,
    name: "André Geraldes",
    title: "Aluno Alumni",
    videoUrl: "https://cdn.pixabay.com/video/2021/04/12/70860-536551842_large.mp4" // Placeholder video
  },
  {
    id: 3,
    name: "Pedro Lourenço",
    title: "Aluno Alumni",
    videoUrl: "https://cdn.pixabay.com/video/2021/04/12/70860-536551842_large.mp4" // Placeholder video
  }
];

const VideoCard: React.FC<{ testimonial: Testimonial }> = ({ testimonial }) => {
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted;
      setIsMuted(videoRef.current.muted);
    }
  };

  return (
    <div className="flex flex-col items-center gap-6">
      <motion.div 
        className="relative aspect-[9/16] w-full rounded-[2rem] overflow-hidden border border-white/50 backdrop-blur-[10px] shadow-xl group cursor-pointer"
        whileHover={{ boxShadow: "inset 0 0 40px rgba(93, 224, 230, 0.4)" }}
        transition={{ duration: 0.3 }}
      >
        <video
          ref={videoRef}
          src={testimonial.videoUrl}
          autoPlay
          loop
          muted
          playsInline
          title={`Depoimento de ${testimonial.name}`}
          className="absolute inset-0 w-full h-full object-cover z-0"
        />
        
        {/* Inner Glow Overlay (Visible on Hover) */}
        <div className="absolute inset-0 pointer-events-none group-hover:shadow-[inset_0_0_60px_rgba(93,224,230,0.6)] transition-shadow duration-300 z-10" aria-hidden="true" />

        {/* Mute Toggle Icon */}
        <button 
          onClick={(e) => {
            e.stopPropagation();
            toggleMute();
          }}
          aria-label={isMuted ? "Ativar som" : "Desativar som"}
          className="absolute bottom-6 right-6 z-20 p-3 rounded-full bg-black/20 backdrop-blur-md border border-white/20 text-white hover:bg-black/40 transition-all"
        >
          {isMuted ? <VolumeX className="w-5 h-5" aria-hidden="true" /> : <Volume2 className="w-5 h-5" aria-hidden="true" />}
        </button>
      </motion.div>

      <div className="text-center">
        <p className="text-lg font-sans font-bold text-black tracking-tight">
          {testimonial.name} <span className="font-normal opacity-60">| {testimonial.title}</span>
        </p>
      </div>
    </div>
  );
};

const VideoTestimonials: React.FC = () => {
  return (
    <section className="py-32 px-6 bg-white relative overflow-hidden">
      {/* Background Fluid Simulation can be seen through glass borders if the parent has it, 
          but here we are on a white base as requested. */}
      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold text-black mb-4 italic">
            histórias de <br />
            <span className="not-italic text-brand-blue">sucesso</span>
          </h2>
          <div className="w-24 h-1 bg-brand-blue mx-auto" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-20 items-start">
          {testimonials.map((testimonial) => (
            <VideoCard key={testimonial.id} testimonial={testimonial} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default VideoTestimonials;
