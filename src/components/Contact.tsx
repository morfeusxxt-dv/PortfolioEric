import { motion } from 'motion/react';
import { Instagram, Video, Twitter, Mail, Phone } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-32 px-6 bg-slate-900 text-white relative overflow-hidden">
      {/* Background Texture */}
      <div className="absolute inset-0 opacity-10">
        <img
          src="https://images.unsplash.com/photo-1452723312111-3a7d0db0e024?auto=format&fit=crop&q=80&w=2000"
          alt="Abstract camera texture"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="w-20 h-20 mx-auto mb-10 bg-white/10 backdrop-blur flex items-center justify-center font-display font-bold text-2xl border border-white/20"
        >
          EC
        </motion.div>
        
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-4xl md:text-6xl font-display mb-8"
        >
          Ready to bring your vision to life?
        </motion.h2>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-xl text-slate-300 mb-12 max-w-2xl mx-auto font-light"
        >
          Available for commissions worldwide. Let's create something extraordinary together.
        </motion.p>
        
        <motion.a
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          href="mailto:hello@ericcorrea.com"
          className="inline-block bg-primary text-black px-12 py-5 text-xs font-bold uppercase tracking-[0.3em] hover:scale-105 transition-transform"
        >
          Inquire Now
        </motion.a>

        <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-12 text-xs tracking-widest uppercase text-slate-400">
          <div>
            <h5 className="text-white mb-4">Connect</h5>
            <div className="flex justify-center gap-6">
              <a href="#" className="hover:text-primary transition-colors"><Instagram size={16} /></a>
              <a href="#" className="hover:text-primary transition-colors"><Video size={16} /></a>
              <a href="#" className="hover:text-primary transition-colors"><Twitter size={16} /></a>
            </div>
          </div>
          <div>
            <h5 className="text-white mb-4">Inquiries</h5>
            <p className="text-slate-300">(98) 98445-7640</p>
          </div>
          <div>
            <h5 className="text-white mb-4">Studio</h5>
            <p className="text-slate-300">New York / Paris</p>
          </div>
        </div>
      </div>
    </section>
  );
}
