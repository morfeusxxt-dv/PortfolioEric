import { motion } from 'motion/react';
import { Film, Camera, Video } from 'lucide-react';

const services = [
  {
    title: 'Film Direction',
    description: 'Concept development and direction for short films, music videos, and commercial brand stories.',
    icon: Film,
  },
  {
    title: 'Editorial Photography',
    description: 'High-end fashion, architectural, and documentary photography for print and digital media.',
    icon: Camera,
  },
  {
    title: 'Post Production',
    description: 'Expert color grading and cinematic editing to ensure every frame meets the highest standard.',
    icon: Video,
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <div>
          <motion.h2
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-display mb-12"
          >
            Crafting Cinematic <br /> Excellence
          </motion.h2>
          
          <div className="space-y-12">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="flex gap-6"
              >
                <div className="text-primary shrink-0">
                  <service.icon size={32} strokeWidth={1.5} />
                </div>
                <div>
                  <h4 className="text-xl font-display mb-2">{service.title}</h4>
                  <p className="text-slate-500 dark:text-slate-400 font-light leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative"
        >
          <img
            src="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&q=80&w=1200"
            alt="Behind the scenes"
            className="grayscale hover:grayscale-0 transition-all duration-700"
            referrerPolicy="no-referrer"
          />
          <div className="absolute -bottom-8 -right-8 bg-primary p-12 hidden md:block shadow-xl">
            <p className="font-display italic text-2xl text-black">
              "Every frame is a painting waiting to be seen."
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
