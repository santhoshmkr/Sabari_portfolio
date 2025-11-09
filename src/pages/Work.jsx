import React from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { 
  MdCamera, 
  MdPhotoLibrary, 
  MdPerson, 
  MdLocationOn, 
  MdVideocam, 
  MdBrush,
  MdCelebration 
} from 'react-icons/md'
import {Product_photos} from "../constants/index"

const Work = () => {
  const navigate = useNavigate()

  const categories = [
    {
      id: 1,
      title: "Product Photography",
      description: "Professional product shots that highlight features and quality",
      icon: MdCamera,
      color: "from-blue-500 to-cyan-400",
      bgColor: "bg-blue-500/10",
      borderColor: "border-blue-400/30",
      image: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=400&h=300&fit=crop",
      galleryImages: Product_photos
    },
    {
      id: 2,
      title: "Event Photography",
      description: "Capturing memorable moments from weddings, corporate events, and celebrations",
      icon: MdCelebration,
      color: "from-amber-500 to-yellow-400",
      bgColor: "bg-amber-500/10",
      borderColor: "border-amber-400/30",
      image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=400&h=300&fit=crop",
      galleryImages: [
        {
          id: 1,
          url: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800&h=600&fit=crop",
          alt: "Wedding ceremony",
          caption: "Beautiful wedding moment"
        },
        {
          id: 2,
          url: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800&h=600&fit=crop",
          alt: "Corporate event",
          caption: "Corporate gathering"
        },
        {
          id: 3,
          url: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=800&h=600&fit=crop",
          alt: "Birthday party",
          caption: "Celebration moments"
        }
      ]
    },
    {
      id: 3,
      title: "Photo Journal",
      description: "Documentary storytelling through compelling visual narratives",
      icon: MdPhotoLibrary,
      color: "from-purple-500 to-pink-400",
      bgColor: "bg-purple-500/10",
      borderColor: "border-purple-400/30",
      image: "https://images.unsplash.com/photo-1551966775-a4ddc8df052b?w=400&h=300&fit=crop",
      galleryImages: [
        {
          id: 1,
          url: "https://images.unsplash.com/photo-1551966775-a4ddc8df052b?w=800&h=600&fit=crop",
          alt: "Documentary story",
          caption: "Everyday life captured"
        },
        {
          id: 2,
          url: "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?w=800&h=600&fit=crop",
          alt: "Photo journal entry",
          caption: "Visual storytelling"
        }
      ]
    },
    {
      id: 4,
      title: "Model Photography",
      description: "Portrait and fashion photography showcasing personality and style",
      icon: MdPerson,
      color: "from-rose-500 to-orange-400",
      bgColor: "bg-rose-500/10",
      borderColor: "border-rose-400/30",
      image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&h=300&fit=crop",
      galleryImages: [
        {
          id: 1,
          url: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&h=600&fit=crop",
          alt: "Fashion model",
          caption: "Fashion portrait"
        },
        {
          id: 2,
          url: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&h=600&fit=crop",
          alt: "Model portrait",
          caption: "Professional modeling"
        }
      ]
    },
    {
      id: 5,
      title: "Street Photography",
      description: "Capturing authentic moments and urban life in its raw form",
      icon: MdLocationOn,
      color: "from-emerald-500 to-teal-400",
      bgColor: "bg-emerald-500/10",
      borderColor: "border-emerald-400/30",
      image: "https://images.unsplash.com/photo-1508766917616-d22f3f1eea14?w=400&h=300&fit=crop",
      galleryImages: [
        {
          id: 1,
          url: "https://images.unsplash.com/photo-1508766917616-d22f3f1eea14?w=800&h=600&fit=crop",
          alt: "Street life",
          caption: "Urban moments"
        },
        {
          id: 2,
          url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=600&fit=crop",
          alt: "City streets",
          caption: "City life captured"
        }
      ]
    },
    {
      id: 6,
      title: "Video Editing",
      description: "Creative storytelling through seamless video composition",
      icon: MdVideocam,
      color: "from-red-500 to-amber-400",
      bgColor: "bg-red-500/10",
      borderColor: "border-red-400/30",
      image: "https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?w=400&h=300&fit=crop",
      galleryImages: [
        {
          id: 1,
          url: "https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?w=800&h=600&fit=crop",
          alt: "Video editing setup",
          caption: "Professional editing station"
        }
      ]
    },
    {
      id: 7,
      title: "Graphic Design",
      description: "Visual identity creation and brand design solutions",
      icon: MdBrush,
      color: "from-indigo-500 to-violet-400",
      bgColor: "bg-indigo-500/10",
      borderColor: "border-indigo-400/30",
      image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?w=400&h=300&fit=crop",
      galleryImages: [
        {
          id: 1,
          url: "https://images.unsplash.com/photo-1626785774573-4b799315345d?w=800&h=600&fit=crop",
          alt: "Graphic design work",
          caption: "Creative design process"
        }
      ]
    }
  ]

  const handleViewProjects = (categoryId) => {
    navigate(`/gallery/${categoryId}`)
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  }

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  }

  const hoverVariants = {
    rest: { scale: 1 },
    hover: { 
      scale: 1.05,
      transition: { duration: 0.3 }
    }
  }

  return (
    <div className="min-h-screen py-20 px-8 bg-transparent">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-16"
      >
        <h2 className="text-5xl lg:text-6xl font-light mb-6 bg-gradient-to-r from-white via-purple-200 to-cyan-200 bg-clip-text text-transparent">
          Creative Portfolio
        </h2>
        <p className="text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
          Explore my diverse range of photography and design services, 
          each crafted to tell unique stories and create lasting impressions.
        </p>
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 max-w-7xl mx-auto"
      >
        {categories.map((category) => (
          <motion.div
            key={category.id}
            variants={itemVariants}
            whileHover="hover"
            initial="rest"
            className="group cursor-pointer"
          >
            <motion.div
              variants={hoverVariants}
              className={`relative overflow-hidden rounded-3xl ${category.bgColor} border ${category.borderColor} backdrop-blur-sm h-72`}
            >
              {/* Background Image */}
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                style={{ backgroundImage: `url(${category.image})` }}
              />
              
              {/* Gradient Overlay */}
              <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-20 transition-opacity duration-500`} />
              
              {/* Content Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              
              {/* Content */}
              <div className="relative z-10 h-full flex flex-col justify-end p-5">
                <div className="transform group-hover:-translate-y-2 transition-transform duration-500">
                  <div className={`inline-flex items-center justify-center p-3 rounded-2xl bg-gradient-to-br ${category.color} mb-3 shadow-lg`}>
                    <category.icon className="text-2xl text-white" />
                  </div>
                  
                  <h3 className="text-xl font-semibold text-white mb-2">
                    {category.title}
                  </h3>
                  
                  <p className="text-gray-300 text-sm leading-relaxed mb-3 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                    {category.description}
                  </p>
                  
                  <button 
                    onClick={() => handleViewProjects(category.id)}
                    className="flex items-center text-cyan-300 font-medium text-sm opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 delay-200 hover:text-cyan-200"
                  >
                    View Projects
                    <svg className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Shine Effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
            </motion.div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  )
}

export default Work
