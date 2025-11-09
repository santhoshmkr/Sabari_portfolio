import { MdLinkedCamera } from "react-icons/md";
import { SiAdobephotoshop, SiAdobeillustrator, SiAdobepremierepro } from "react-icons/si";
import { GiDeliveryDrone } from "react-icons/gi";
import { FaPencilAlt } from "react-icons/fa";
import { motion } from "framer-motion";

// Multiple animation variants
const floatAnimation = (duration) => ({
  initial: { y: -10 },
  animate: {
    y: [10, -10],
    transition: {
      duration: duration,
      ease: "easeInOut",
      repeat: Infinity,
      repeatType: "reverse",
    },
  },
});

const scaleAnimation = (duration) => ({
  initial: { scale: 1 },
  animate: {
    scale: [1, 1.1, 1],
    transition: {
      duration: duration,
      ease: "easeInOut",
      repeat: Infinity,
      repeatType: "reverse",
    },
  },
});

const rotateAnimation = (duration) => ({
  initial: { rotate: 0 },
  animate: {
    rotate: [0, 5, 0, -5, 0],
    transition: {
      duration: duration,
      ease: "easeInOut",
      repeat: Infinity,
      repeatType: "reverse",
    },
  },
});

const glowAnimation = (duration) => ({
  initial: { boxShadow: "0 0 0px rgba(255,255,255,0.3)" },
  animate: {
    boxShadow: [
      "0 0 0px rgba(255,255,255,0.3)",
      "0 0 20px rgba(255,255,255,0.6)",
      "0 0 0px rgba(255,255,255,0.3)"
    ],
    transition: {
      duration: duration,
      ease: "easeInOut",
      repeat: Infinity,
      repeatType: "reverse",
    },
  },
});

function Technologies() {
  const skills = [
    {
      icon: MdLinkedCamera,
      title: "Photography",
      color: "text-cyan-400",
      borderColor: "border-cyan-400",
      bgGradient: "from-cyan-500/10 to-blue-500/10",
      animation: glowAnimation(3)
    },
    {
      icon: SiAdobephotoshop,
      title: "Adobe PhotoShop",
      color: "text-blue-400",
      borderColor: "border-blue-400",
      bgGradient: "from-blue-500/10 to-indigo-500/10",
      animation: glowAnimation(4)
    },
    
    {
      icon: SiAdobeillustrator,
      title: "Adobe illustrator",
      color: "text-orange-500",
      borderColor: "border-orange-500",
      bgGradient: "from-orange-500/10 to-red-500/10",
      animation: glowAnimation(6)
    },
    {
      icon: SiAdobepremierepro,
      title: "Adobe premierepro",
      color: "text-purple-500",
      borderColor: "border-purple-500",
      bgGradient: "from-purple-500/10 to-pink-500/10",
      animation: glowAnimation(4)
    },
    {
      icon: GiDeliveryDrone,
      title: "Drone",
      color: "text-yellow-400",
      borderColor: "border-yellow-400",
      bgGradient: "from-yellow-500/10 to-orange-500/10",
      animation: glowAnimation(5)
    },
    {
      icon: FaPencilAlt,
      title: "Sketching",
      color: "text-pink-500",
      borderColor: "border-pink-500",
      bgGradient: "from-pink-500/10 to-rose-500/10",
      animation: glowAnimation(3.5)
    }
  ];

  return (
    <div className="border-b border-neutral-900 pb-4 lg:pb-24">
      <motion.h2
        whileInView={{ opacity: 1, y: 0 }}
        initial={{ opacity: 0, y: -100 }}
        transition={{ duration: 0.5 }}
        className="my-20 text-center text-4xl font-light text-white"
      >
        Creative Skills
      </motion.h2>
      
      <motion.div
        whileInView={{ opacity: 1, x: 0 }}
        initial={{ opacity: 0, x: -100 }}
        transition={{ duration: 1.5 }}
        className="flex flex-wrap justify-center gap-6 mx-10"
      >
        {skills.map((skill, index) => (
          <motion.div
            key={skill.title}
            variants={skill.animation}
            initial="initial"
            animate="animate"
            whileHover={{ 
              scale: 1.1,
              transition: { duration: 0.2 }
            }}
            className={`relative rounded-2xl border-2 ${skill.borderColor} p-6 bg-gradient-to-br ${skill.bgGradient} backdrop-blur-sm group cursor-pointer`}
          >
            <div className="flex flex-col items-center justify-center space-y-3">
              <skill.icon className={`text-6xl ${skill.color} group-hover:scale-110 transition-transform duration-300`} />
              <span className="text-white font-medium text-lg tracking-tight text-center">
                {skill.title}
              </span>
            </div>
            
            {/* Hover effect overlay */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-transparent to-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </motion.div>
        ))}
      </motion.div>

      {/* Skills Description */}
      <motion.div
        whileInView={{ opacity: 1, y: 0 }}
        initial={{ opacity: 0, y: 50 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        className="mt-16 text-center max-w-4xl mx-auto px-4"
      >
        <p className="text-gray-300 text-lg leading-relaxed">
          Mastering the art of visual storytelling through <span className="text-cyan-400 font-semibold">professional photography</span>, 
          advanced <span className="text-blue-400 font-semibold">photo editing</span>, creative <span className="text-orange-500 font-semibold">graphic design</span>, 
          dynamic <span className="text-purple-500 font-semibold">video editing</span>, innovative <span className="text-yellow-400 font-semibold">drone photography</span>, 
          and traditional <span className="text-pink-500 font-semibold">sketching techniques</span>.
        </p>
      </motion.div>
    </div>
  );
}

export default Technologies;