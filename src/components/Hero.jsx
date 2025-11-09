import { HERO_CONTENT } from '../constants/index';
import Profilepic from '../assets/profile.jpg';
import { motion } from "framer-motion";

// Animation variants
const container = (delay) => ({
  hidden: { x: -100, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.8, delay: delay, ease: "easeOut" }
  }
});

const floatingElements = {
  hidden: { scale: 0, opacity: 0 },
  visible: {
    scale: 1,
    opacity: 1,
    transition: { duration: 0.6, ease: "easeOut" }
  }
};

const imageAnimation = {
  hidden: { scale: 0.8, opacity: 0, rotateY: 180 },
  visible: {
    scale: 1,
    opacity: 1,
    rotateY: 0,
    transition: { 
      duration: 1.2, 
      ease: "easeOut",
      delay: 0.3
    }
  }
};

const contentSlide = {
  hidden: { x: -100, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.8, ease: "easeOut" }
  }
};

const Hero = () => {
  return (
    <div className="border-b border-neutral-900 pb-4 lg:mb-35 lg:mx-36 sm:mx-10">
      <div className="flex flex-col lg:flex-row mx-10">
        {/* Image Section - Comes First */}
        <div className="w-full lg:w-1/2 relative">
          <motion.div 
            className="relative"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {/* Main Profile Image */}
            <motion.div
              variants={imageAnimation}
              className="relative z-10 overflow-hidden rounded-2xl shadow-2xl"
            >
              <img
                height={400}
                width={600}
                className="w-full h-auto object-cover transform transition-transform duration-300 hover:scale-105"
                src={Profilepic}
                alt="Professional Photographer"
              />
              
              {/* Professional Overlay Elements */}
              
            </motion.div>

            {/* Background Decorative Elements */}
            <motion.div
              variants={floatingElements}
              transition={{ delay: 2.4 }}
              className="absolute -z-10 top-4 left-4 w-full h-full border-2 border-blue-400 rounded-2xl"
            />
          </motion.div>
        </div>

        {/* Content Section - Slides in after image */}
        <div className="w-full lg:w-1/2 lg:pl-12 mt-8 lg:mt-0">
          <div className="flex flex-col items-center lg:items-start">
            <motion.div
              variants={contentSlide}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ delay: 1.2 }}
              className="w-full"
            >
              <motion.h1
                variants={container(0)}
                initial="hidden"
                whileInView="visible"
                className="pb-8 text-5xl lg:text-7xl font-light tracking-tight lg:mt-16 text-center lg:text-left"
              >
                Sabareeshen K.S
              </motion.h1>
              
              <motion.div
                variants={container(0.3)}
                initial="hidden"
                whileInView="visible"
                className="mb-6"
              >
                <span className="bg-gradient-to-r from-yellow-400 via-red-500 to-purple-600 bg-clip-text text-2xl lg:text-3xl font-semibold tracking-tight text-transparent">
                  Photographer • Video Editor • Graphic Designer
                </span>
              </motion.div>

              <motion.p
                variants={container(0.6)}
                initial="hidden"
                whileInView="visible"
                className="my-4 max-w-xl py-4 font-light leading-relaxed text-justify text-gray-300"
              >
                {HERO_CONTENT}
              </motion.p>

              {/* Professional Skills Tags */}
              <motion.div
                variants={container(0.9)}
                initial="hidden"
                whileInView="visible"
                className="flex flex-wrap gap-3 mt-6"
              >
                {['Product Photography', 'Event Photograohy', 'Street photograohy', 'Photo journal', 'Graphic Design', 'Video Editing'].map((skill, index) => (
                  <motion.span
                    key={skill}
                    variants={container(1.2 + index * 0.1)}
                    className="px-4 py-2 bg-gray-800 rounded-full text-sm font-medium text-gray-200 border border-gray-700 hover:border-yellow-400 transition-colors"
                  >
                    {skill}
                  </motion.span>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;