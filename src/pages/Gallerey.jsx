import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useParams, useNavigate } from 'react-router-dom';
import { MdArrowBack, MdClose } from 'react-icons/md';
import { Product_photos } from "../constants/index"

// Sample data - in a real app, this would come from an API or context
const categoriesData = {
  1: {
    title: "Product Photography",
    images: Product_photos.map((url, index) => ({
      id: index + 1,
      url: url,
      alt: `Product photography ${index + 1}`,
      caption: `Professional product shot ${index + 1}`
    }))
  },
  2: {
    title: "Event Photography",
    images: [
      {
        id: 1,
        url: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800&h=600&fit=crop",
        alt: "Wedding ceremony",
        caption: "Beautiful wedding moment captured"
      },
      {
        id: 2,
        url: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800&h=600&fit=crop",
        alt: "Corporate event",
        caption: "Corporate gathering photography"
      },
      {
        id: 3,
        url: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=800&h=600&fit=crop",
        alt: "Birthday party",
        caption: "Celebration moments"
      }
    ]
  },
  3: {
    title: "Photo Journal",
    images: [
      {
        id: 1,
        url: "https://images.unsplash.com/photo-1551966775-a4ddc8df052b?w=800&h=600&fit=crop",
        alt: "Documentary story",
        caption: "Everyday life captured beautifully"
      },
      {
        id: 2,
        url: "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?w=800&h=600&fit=crop",
        alt: "Photo journal entry",
        caption: "Visual storytelling at its best"
      }
    ]
  }
  // Add other categories similarly...
};

const Gallery = () => {
  const { categoryId } = useParams();
  const navigate = useNavigate();
  const [selectedImage, setSelectedImage] = useState(null);

  const category = categoriesData[categoryId];

  if (!category) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-neutral-900 via-purple-900/20 to-neutral-900">
        <div className="text-center">
          <h2 className="text-2xl text-white mb-4">Category not found</h2>
          <button 
            onClick={() => navigate('/works')}
            className="px-6 py-2 bg-cyan-500 text-white rounded-lg hover:bg-cyan-600 transition-colors"
          >
            Back to Works
          </button>
        </div>
      </div>
    );
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5
      }
    }
  };

  return (
    <div className="min-h-screen py-20 px-8 bg-transparent">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-7xl mx-auto mb-12"
      >
        <button
          onClick={() => navigate('/works')}
          className="flex items-center text-cyan-300 hover:text-cyan-200 mb-6 transition-colors group"
        >
          <MdArrowBack className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" />
          Back to Works
        </button>
        
        <h1 className="text-4xl lg:text-5xl font-light text-white mb-4">
          {category.title}
        </h1>
        <p className="text-gray-400">
          {category.images.length} projects
        </p>
      </motion.div>

      {/* Gallery Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 max-w-7xl mx-auto"
      >
        {category.images.map((image, index) => (
          <motion.div
            key={image.id}
            variants={itemVariants}
            whileHover={{ scale: 1.05 }}
            className="relative group cursor-pointer"
            onClick={() => setSelectedImage(image)}
          >
            <div className="aspect-square overflow-hidden rounded-2xl bg-gray-800 shadow-lg">
              <motion.img
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.4 }}
                src={image.url}
                alt={image.alt}
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>

            {/* Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              whileHover={{ opacity: 1 }}
              className="absolute inset-0 bg-black bg-opacity-40 rounded-2xl flex items-end justify-start p-4"
            >
              <motion.p
                initial={{ y: 20, opacity: 0 }}
                whileHover={{ y: 0, opacity: 1 }}
                className="text-white text-sm font-medium"
              >
                {image.caption}
              </motion.p>
            </motion.div>
          </motion.div>
        ))}
      </motion.div>

      {/* Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: "spring", damping: 25 }}
              className="relative max-w-4xl max-h-full"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="absolute -top-12 right-0 text-white text-3xl font-light hover:text-gray-300 transition-colors z-10"
                onClick={() => setSelectedImage(null)}
              >
                <MdClose className="w-8 h-8" />
              </motion.button>

              {/* Image */}
              <motion.img
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                src={selectedImage.url}
                alt={selectedImage.alt}
                className="rounded-2xl shadow-2xl max-w-full max-h-[80vh] object-contain"
              />

              {/* Caption */}
              {selectedImage.caption && (
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="absolute bottom-4 left-4 right-4 bg-black bg-opacity-60 text-white p-4 rounded-lg backdrop-blur-sm"
                >
                  <p className="text-lg font-medium">{selectedImage.caption}</p>
                </motion.div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Gallery;