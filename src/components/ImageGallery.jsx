import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

function ImageGallery({ images, className = '' }) {
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [scale, setScale] = useState(1);

  const openLightbox = useCallback((index) => {
    setSelectedIndex(index);
    setScale(1);
  }, []);

  const closeLightbox = useCallback(() => {
    setSelectedIndex(null);
  }, []);

  const nextImage = useCallback(() => {
    if (selectedIndex !== null) {
      setSelectedIndex((selectedIndex + 1) % images.length);
    }
  }, [selectedIndex, images.length]);

  const prevImage = useCallback(() => {
    if (selectedIndex !== null) {
      setSelectedIndex((selectedIndex - 1 + images.length) % images.length);
    }
  }, [selectedIndex, images.length]);

  const zoomIn = useCallback(() => {
    setScale(Math.min(scale + 0.25, 3));
  }, [scale]);

  const zoomOut = useCallback(() => {
    setScale(Math.max(scale - 0.25, 1));
  }, [scale]);

  return (
    <motion.div 
className={`space-y-8 ${className}`}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
    >
      <motion.h3 
        className="text-5xl font-black bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent text-center"
        whileInView={{ scale: [1, 1.05, 1] }}
      >
        Championship Gallery
      </motion.h3>
      
      {/* Thumbnails */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {images.map((image, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.05, y: -8 }}
            className="group relative aspect-video overflow-hidden rounded-3xl glass cursor-pointer shadow-xl hover:shadow-2xl transition-all duration-500 pro-hover"
            onClick={() => openLightbox(index)}
          >
            <img 
              src={image} 
              alt={`Gallery ${index + 1}`}
              className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110 group-hover:brightness-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="absolute bottom-6 left-6 right-6 opacity-0 group-hover:opacity-100 transition-all duration-300">
              <p className="text-lg font-bold text-white drop-shadow-lg">Gallery {index + 1}</p>
            </div>
            <motion.div 
              className="absolute -top-3 -right-3 w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-2xl opacity-0 group-hover:opacity-100"
              whileHover={{ scale: 1.1 }}
            >
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
              </svg>
            </motion.div>
          </motion.div>
        ))}
      </div>

      {/* Pro Lightbox */}
      <AnimatePresence>
        {selectedIndex !== null && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[9999] grid place-items-center p-8 bg-black/98 backdrop-blur-2xl"
            onClick={closeLightbox}
          >
            <motion.div 
              layout
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="relative max-w-6xl max-h-[95vh] w-full h-full"
              style={{ transform: `scale(${scale})` }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Image */}
              <motion.img 
                src={images[selectedIndex]} 
                alt={`Gallery ${selectedIndex + 1}`}
                className="max-w-full max-h-full rounded-3xl shadow-2xl object-contain cursor-zoom-in"
                drag
                dragConstraints={{ top: -50, left: -50, right: 50, bottom: 50 }}
                onDoubleClick={zoomIn}
              />

              {/* Controls */}
              <motion.button
                className="absolute left-6 top-1/2 -translate-y-1/2 w-16 h-16 bg-white/10 hover:bg-white/20 backdrop-blur-xl rounded-2xl flex items-center justify-center text-2xl font-bold text-white shadow-2xl hover:shadow-white/20 transition-all duration-300"
                onClick={prevImage}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                ‹
              </motion.button>
              
              <motion.button
                className="absolute right-6 top-1/2 -translate-y-1/2 w-16 h-16 bg-white/10 hover:bg-white/20 backdrop-blur-xl rounded-2xl flex items-center justify-center text-2xl font-bold text-white shadow-2xl hover:shadow-white/20 transition-all duration-300"
                onClick={nextImage}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                ›
              </motion.button>

              {/* Close */}
              <motion.button
                className="absolute top-8 right-8 w-14 h-14 bg-white/10 hover:bg-white/20 backdrop-blur-xl rounded-2xl flex items-center justify-center text-2xl font-bold text-white shadow-2xl hover:shadow-white/20 transition-all duration-300"
                onClick={closeLightbox}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                ×
              </motion.button>

              {/* Zoom controls */}
              <div className="absolute bottom-8 left-1/2 -translate-x-1/2 bg-white/10 backdrop-blur-xl rounded-2xl p-4 flex gap-2">
                <motion.button
                  className="w-12 h-12 flex items-center justify-center text-lg font-bold text-white hover:bg-white/20 rounded-xl transition-all"
                  onClick={zoomOut}
                  whileHover={{ scale: 1.1 }}
                >
                  -
                </motion.button>
                <span className="text-lg font-mono text-white min-w-[40px] text-center">
                  {Math.round(scale * 100)}%
                </span>
                <motion.button
                  className="w-12 h-12 flex items-center justify-center text-lg font-bold text-white hover:bg-white/20 rounded-xl transition-all"
                  onClick={zoomIn}
                  whileHover={{ scale: 1.1 }}
                >
                  +
                </motion.button>
              </div>

              {/* Caption */}
              <motion.div 
                className="absolute bottom-4 left-8 right-8 text-center glass px-6 py-3 rounded-2xl backdrop-blur-xl border border-white/20"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <p className="text-lg font-medium text-white">
                  Finals Moment {selectedIndex + 1} / {images.length}
                </p>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default ImageGallery;
