import { motion } from 'motion/react';

export default function About() {
  return (
    <section id="about" className="py-24 bg-white dark:bg-[#080808] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image Side */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/5] overflow-hidden rounded-sm">
              <img 
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=1000" 
                alt="Eric Correa" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Decorative elements */}
            <div className="absolute -bottom-6 -right-6 w-48 h-48 border-2 border-primary/30 -z-10 hidden md:block"></div>
            <div className="absolute top-12 -left-12 text-[120px] font-display font-bold text-black/5 dark:text-white/5 leading-none select-none">
              ERIC
            </div>
          </motion.div>

          {/* Text Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="text-primary text-xs uppercase tracking-[0.4em] mb-4 block font-bold">Who is me</span>
            <h2 className="font-display text-4xl md:text-6xl mb-8 italic leading-tight">
              Capturing the soul <br /> 
              <span className="text-slate-400 dark:text-zinc-600">behind the lens.</span>
            </h2>
            
            <div className="space-y-6 text-slate-600 dark:text-zinc-400 font-light leading-relaxed text-lg">
              <p>
                I am Eric Correa, a cinematographer and photographer dedicated to the art of visual storytelling. 
                With over a decade of experience, my work bridges the gap between raw emotion and cinematic precision.
              </p>
              <p>
                Based in the heart of the creative industry, I travel worldwide to capture moments that transcend time. 
                Whether it's a high-fashion editorial, a deeply personal wedding film, or a global commercial campaign, 
                my approach remains the same: find the truth in the frame.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-8 mt-12 pt-12 border-t border-black/5 dark:border-white/5">
              <div>
                <h4 className="font-display text-3xl mb-1">12+</h4>
                <p className="text-xs uppercase tracking-widest text-slate-500">Years of Experience</p>
              </div>
              <div>
                <h4 className="font-display text-3xl mb-1">250+</h4>
                <p className="text-xs uppercase tracking-widest text-slate-500">Projects Completed</p>
              </div>
              <div>
                <h4 className="font-display text-3xl mb-1">15</h4>
                <p className="text-xs uppercase tracking-widest text-slate-500">Global Awards</p>
              </div>
              <div>
                <h4 className="font-display text-3xl mb-1">Worldwide</h4>
                <p className="text-xs uppercase tracking-widest text-slate-500">Service Area</p>
              </div>
            </div>

            <div className="mt-12">
              <button className="group flex items-center gap-4 text-xs uppercase tracking-[0.3em] font-bold hover:text-primary transition-colors">
                Read Full Biography
                <div className="w-12 h-px bg-black dark:bg-white group-hover:bg-primary group-hover:w-20 transition-all"></div>
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
