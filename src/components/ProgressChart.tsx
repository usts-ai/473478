import React from 'react';
import { motion } from 'framer-motion';

interface Project {
  id: number;
  name: string;
  progress: number;
  status: 'en-cours' | 'planifie' | 'termine';
}

interface ProgressChartProps {
  projects: Project[];
}

const ProgressChart: React.FC<ProgressChartProps> = ({ projects }) => {
  const activeProjects = projects.filter(p => p.status === 'en-cours');
  const totalProgress = activeProjects.length > 0
    ? Math.round(activeProjects.reduce((sum, p) => sum + p.progress, 0) / activeProjects.length)
    : 0;

  const statusCounts = {
    'en-cours': projects.filter(p => p.status === 'en-cours').length,
    'planifie': projects.filter(p => p.status === 'planifie').length,
    'termine': projects.filter(p => p.status === 'termine').length
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 200, delay: 0.3 }}
          className="relative w-32 h-32 mx-auto mb-4"
        >
          <svg className="transform -rotate-90 w-32 h-32">
            <circle
              cx="64"
              cy="64"
              r="56"
              stroke="#e5e7eb"
              strokeWidth="12"
              fill="none"
            />
            <motion.circle
              cx="64"
              cy="64"
              r="56"
              stroke="#4A90E2"
              strokeWidth="12"
              fill="none"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: totalProgress / 100 }}
              transition={{ duration: 1.5, delay: 0.5 }}
              strokeDasharray={`${2 * Math.PI * 56}`}
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                className="text-3xl font-bold text-gray-800"
              >
                {totalProgress}%
              </motion.span>
              <p className="text-xs text-gray-600 mt-1">Moyenne</p>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
          <div className="flex items-center">
            <div className="w-3 h-3 bg-[#4A90E2] rounded-full mr-3"></div>
            <span className="text-sm font-medium text-gray-700">En cours</span>
          </div>
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="text-lg font-bold text-gray-800"
          >
            {statusCounts['en-cours']}
          </motion.span>
        </div>

        <div className="flex items-center justify-between p-3 bg-amber-50 rounded-lg">
          <div className="flex items-center">
            <div className="w-3 h-3 bg-[#D2B48C] rounded-full mr-3"></div>
            <span className="text-sm font-medium text-gray-700">Planifié</span>
          </div>
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="text-lg font-bold text-gray-800"
          >
            {statusCounts['planifie']}
          </motion.span>
        </div>

        <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
          <div className="flex items-center">
            <div className="w-3 h-3 bg-[#355E3B] rounded-full mr-3"></div>
            <span className="text-sm font-medium text-gray-700">Terminé</span>
          </div>
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
            className="text-lg font-bold text-gray-800"
          >
            {statusCounts['termine']}
          </motion.span>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
        className="pt-4 border-t border-gray-200"
      >
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-600">Projets actifs</span>
          <span className="font-semibold text-gray-800">{activeProjects.length}</span>
        </div>
      </motion.div>
    </div>
  );
};

export default ProgressChart;
