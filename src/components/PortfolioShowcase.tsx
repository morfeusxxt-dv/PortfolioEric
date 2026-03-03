import { motion } from 'motion/react';
import { Photo } from '../types';
import { useState } from 'react';
import LazyImage from './LazyImage';
import Lightbox from './Lightbox';

const photos: Photo[] = [
  {
    id: '1',
    title: 'The Golden Hour Vows',
    category: 'Weddings',
    imageUrl: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=1000',
  },
  {
    id: '2',
    title: 'Urban Motion Campaign',
    category: 'Commercial',
    imageUrl: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&q=80&w=1200',
  },
  {
    id: '3',
    title: 'Midnight Echoes',
    category: 'Street Photography',
    imageUrl: 'https://images.unsplash.com/photo-1514565131-fce0801e5785?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: '4',
    title: 'The Last Dialogue',
    category: 'Short Films',
    imageUrl: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: '5',
    title: 'Aura: Summer Collection',
    category: 'Commercial',
    imageUrl: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&q=80&w=1200',
  },
  {
    id: '6',
    title: 'Intrinsic Vows',
    category: 'Weddings',
    imageUrl: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: '7',
    title: 'Heritage Rhythms',
    category: 'Cultural',
    imageUrl: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&q=80&w=1000',
  },
  {
    id: '8',
    title: 'Ancestral Echoes',
    category: 'Cultural',
    imageUrl: 'https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&q=80&w=1000',
  },
];

const categories = ['All Works', 'Weddings', 'Commercial', 'Short Films', 'Street Photography', 'Cultural'];

export default function PortfolioShowcase() {
  const [activeCategory, setActiveCategory] = useState('All Works');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const filteredPhotos = activeCategory === 'All Works' 
    ? photos 
    : photos.filter(p => p.category === activeCategory);

  const openLightbox = (index: number) => {
    const globalIndex = photos.findIndex(photo => photo.id === filteredPhotos[index].id);
    setCurrentImageIndex(globalIndex);
    setLightboxOpen(true);
  };

  const lightboxImages = photos.map(photo => ({
    src: photo.imageUrl,
    alt: photo.title,
    title: photo.title
  }));

  return (
    <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto">
      <header className="text-center mb-16">
        <h2 className="font-display text-4xl md:text-6xl mb-4 italic">Portfolio Showcase</h2>
        <div className="w-24 h-1 bg-primary mx-auto mb-8"></div>
        
        <div className="flex flex-wrap justify-center gap-4 md:gap-10 text-xs font-semibold uppercase tracking-[0.2em]">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`pb-2 transition-all ${
                activeCategory === cat 
                  ? 'text-primary border-b-2 border-primary' 
                  : 'text-slate-500 hover:text-primary'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPhotos.map((photo, index) => (
          <motion.div
            key={photo.id}
            layout
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className={`relative group overflow-hidden cursor-pointer ${
              index === 0 ? 'lg:row-span-2 aspect-[3/4]' : 
              index === 1 ? 'lg:col-span-2 aspect-video' : 
              'aspect-square'
            }`}
            onClick={() => openLightbox(index)}
          >
            <LazyImage
              src={photo.imageUrl}
              alt={photo.title}
              className="transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/70 flex flex-col justify-end p-8 opacity-0 group-hover:opacity-100 transition-all duration-400">
              <p className="text-primary text-xs uppercase tracking-widest mb-2">{photo.category}</p>
              <h3 className="font-display text-2xl text-white">{photo.title}</h3>
              <div className="h-0.5 w-12 bg-primary mt-4 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500"></div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-20 text-center">
        <button className="px-10 py-4 border border-primary text-primary text-xs uppercase tracking-[0.3em] hover:bg-primary hover:text-black transition-all duration-300">
          Discover More
        </button>
      </div>

      <Lightbox
        images={lightboxImages}
        currentIndex={currentImageIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
      />
    </div>
  );
}
