import { motion } from 'framer-motion';
import { useState } from 'react';

interface SkillCardProps {
  skill: {
    id: string;
    name: string;
    category: string;
    level: number;
  };
  index: number;
}

const categoryColors: Record<string, { gradient: string; glow: string }> = {
  Frontend: { gradient: 'from-blue-500 to-cyan-500', glow: 'rgba(59, 130, 246, 0.3)' },
  Backend: { gradient: 'from-purple-500 to-pink-500', glow: 'rgba(168, 85, 247, 0.3)' },
  Language: { gradient: 'from-green-500 to-emerald-500', glow: 'rgba(34, 197, 94, 0.3)' },
  Database: { gradient: 'from-orange-500 to-red-500', glow: 'rgba(249, 115, 22, 0.3)' },
  Animation: { gradient: 'from-pink-500 to-rose-500', glow: 'rgba(236, 72, 153, 0.3)' },
  DevOps: { gradient: 'from-indigo-500 to-blue-500', glow: 'rgba(99, 102, 241, 0.3)' },
  Tools: { gradient: 'from-gray-500 to-slate-500', glow: 'rgba(107, 114, 128, 0.3)' },
};

const categoryIcons: Record<string, string> = {
  Frontend: '⚛️',
  Backend: '⚙️',
  Language: '💻',
  Database: '🗄️',
  Animation: '✨',
  DevOps: '🚀',
  Tools: '🛠️',
};

export function SkillCard({ skill, index }: SkillCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const colors = categoryColors[skill.category] || { gradient: 'from-accent to-blue-600', glow: 'rgba(59, 130, 246, 0.3)' };
  const icon = categoryIcons[skill.category] || '⭐';

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: index * 0.04, duration: 0.5, type: "spring", stiffness: 100 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="group relative"
    >
      <div className="glass-card relative overflow-hidden h-full cursor-pointer">
        {/* Animated gradient background */}
        <motion.div
          className={`absolute inset-0 bg-gradient-to-br ${colors.gradient} opacity-0`}
          animate={{ opacity: isHovered ? 0.15 : 0 }}
          transition={{ duration: 0.3 }}
        />
        
        {/* Glow effect */}
        <motion.div
          className="absolute -inset-1 rounded-2xl blur-xl opacity-0"
          style={{ backgroundColor: colors.glow }}
          animate={{ opacity: isHovered ? 0.4 : 0 }}
          transition={{ duration: 0.3 }}
        />

        {/* Shine effect */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -skew-x-12"
          animate={{
            x: isHovered ? ['-200%', '200%'] : '-200%',
          }}
          transition={{
            duration: 1.2,
            repeat: isHovered ? Infinity : 0,
            ease: "linear",
          }}
        />

        <div className="relative z-10">
          {/* Header with icon and category */}
          <div className="flex items-start justify-between mb-4">
            <motion.div
              className="text-4xl"
              animate={{ rotate: isHovered ? [0, -10, 10, 0] : 0 }}
              transition={{ duration: 0.5 }}
            >
              {icon}
            </motion.div>
            <motion.span
              className={`text-xs px-2.5 py-1 rounded-full bg-gradient-to-r ${colors.gradient} bg-opacity-20 border border-white/10 backdrop-blur-sm font-medium`}
              animate={{ scale: isHovered ? 1.05 : 1 }}
            >
              {skill.category}
            </motion.span>
          </div>

          {/* Skill Name */}
          <h3 className="text-xl font-bold mb-5 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-200 transition-all duration-300">
            {skill.name}
          </h3>

          {/* Progress Section */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="text-gray-400 font-medium">Proficiency</span>
              <motion.span
                className="font-bold text-white"
                animate={{ scale: isHovered ? 1.1 : 1 }}
              >
                {skill.level}%
              </motion.span>
            </div>
            
            {/* Progress Bar Container */}
            <div className="relative w-full h-2.5 bg-gray-900/50 rounded-full overflow-hidden border border-white/5">
              {/* Animated fill */}
              <motion.div
                className={`h-full bg-gradient-to-r ${colors.gradient} rounded-full relative overflow-hidden`}
                initial={{ width: 0 }}
                animate={{ width: `${skill.level}%` }}
                transition={{ delay: index * 0.04 + 0.4, duration: 1, ease: "easeOut" }}
              >
                {/* Shimmer effect */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent"
                  animate={{
                    x: ['-100%', '200%'],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                />
              </motion.div>
              
              {/* Glow on hover */}
              {isHovered && (
                <motion.div
                  className={`absolute top-0 left-0 h-full bg-gradient-to-r ${colors.gradient} rounded-full blur-sm`}
                  style={{ width: `${skill.level}%` }}
                  animate={{ opacity: [0.5, 0.8, 0.5] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
