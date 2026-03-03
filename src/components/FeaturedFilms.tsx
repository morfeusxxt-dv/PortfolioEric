import { motion } from 'motion/react';
import { Play } from 'lucide-react';
import { Film } from '../types';
import LazyImage from './LazyImage';

const films: Film[] = [
  {
    id: '1',
    title: 'The Eternal Shore',
    category: 'Documentary',
    imageUrl: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&q=80&w=1000',
  },
  {
    id: '2',
    title: 'Urban Rhythm',
    category: 'Commercial',
    imageUrl: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&q=80&w=1000',
  },
];

export default function FeaturedFilms() {
  return (
    <section id="films" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
        <div>
          <p className="text-primary uppercase tracking-[0.3em] text-[10px] font-semibold mb-2">Motion</p>
          <h2 className="text-4xl md:text-5xl font-display">Featured Films</h2>
        </div>
          <a
          href="#"
          className="text-xs font-bold uppercase tracking-widest border-b-2 border-primary pb-1 hover:text-primary transition-colors"
        >
          View All Works
        </a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {films.map((film, index) => (
          <motion.div
            key={film.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.2 }}
            className="group relative aspect-video bg-slate-900 overflow-hidden cursor-pointer"
          >
            <LazyImage
              src={film.imageUrl}
              alt={film.title}
              className="transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-8">
              <p className="text-primary text-xs uppercase tracking-widest mb-2 font-medium">
                {film.category}
              </p>
              <h3 className="text-white text-2xl font-display mb-4">{film.title}</h3>
              <button className="w-12 h-12 rounded-full bg-white/20 backdrop-blur flex items-center justify-center hover:bg-primary hover:text-black transition-all">
                <Play size={20} fill="currentColor" />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
