import { motion } from 'motion/react';
import { Photo } from '../types';
import LazyImage from './LazyImage';

const photos: Photo[] = [
  {
    id: '1',
    title: 'Minimalist Arch',
    category: 'Still Life',
    imageUrl: 'https://images.unsplash.com/photo-1518005020251-58296d8511ff?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: '2',
    title: 'Desert Cactus',
    category: 'Editorial',
    imageUrl: 'https://images.unsplash.com/photo-1509223197845-458d87318791?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: '3',
    title: 'Framed Horizon',
    category: 'Still Life',
    imageUrl: 'https://images.unsplash.com/photo-1513519245088-0e12902e35ca?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: '4',
    title: 'Sandstone Shapes',
    category: 'Editorial',
    imageUrl: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: '5',
    title: 'Botanical Study',
    category: 'Still Life',
    imageUrl: 'https://images.unsplash.com/photo-1497250681960-ef046c08a56e?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: '6',
    title: 'Mountain Peak',
    category: 'Editorial',
    imageUrl: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=800',
  },
];

export default function PhotographyGallery() {
  return (
    <section id="portfolio" className="py-24 px-6 bg-slate-50 dark:bg-zinc-950/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-primary uppercase tracking-[0.3em] text-xs font-semibold mb-2">
            Still Life & Editorial
          </p>
          <h2 className="text-4xl md:text-5xl font-display">Photography Galleries</h2>
        </div>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {photos.map((photo, index) => (
            <motion.div
              key={photo.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative group overflow-hidden cursor-pointer break-inside-avoid"
            >
              <LazyImage
                src={photo.imageUrl}
                alt={photo.title}
                className="transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="text-white border border-white px-6 py-2 uppercase text-xs tracking-widest">
                  View Series
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
