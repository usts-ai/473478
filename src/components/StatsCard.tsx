import React from 'react';
import { motion } from 'framer-motion';

interface StatsCardProps {
  title: string;
  value: number;
  icon: string;
  color: string;
  delay: number;
}

const StatsCard: React.FC<StatsCardProps> = ({ title, value, icon, color, delay }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay }}
      whileHover={{ y: -5, scale: 1.02 }}
      className="bg-white rounded-2xl shadow-lg p-6 cursor-pointer overflow-hidden relative group"
    >
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-gray-100 to-transparent rounded-bl-full opacity-50 group-hover:opacity-100 transition-opacity" />
      
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-4">
          <div className={`w-14 h-14 ${color} rounded-xl flex items-center justify-center text-2xl shadow-md`}>
            {icon}
          </div>
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: delay + 0.3, type: 'spring', stiffness: 200 }}
            className="text-3xl font-bold text-gray-800"
          >
            {value}
          </motion.div>
        </div>
        <h3 className="text-gray-600 font-medium text-sm md:text-base">
          {title}
        </h3>
      </div>

      <motion.div
        className={`absolute bottom-0 left-0 h-1 ${color} rounded-full`}
        initial={{ width: 0 }}
        animate={{ width: '100%' }}
        transition={{ duration: 1, delay: delay + 0.5 }}
      />
    </motion.div>
  );
};

export default StatsCard;
