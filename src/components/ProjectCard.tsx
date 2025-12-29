import React from 'react';
import { motion } from 'framer-motion';

interface Project {
  id: number;
  name: string;
  address: string;
  progress: number;
  status: 'en-cours' | 'planifie' | 'termine';
  startDate: string;
  endDate: string;
  image: string;
}

interface ProjectCardProps {
  project: Project;
  index: number;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, index }) => {
  const statusConfig = {
    'en-cours': { label: 'En cours', color: 'bg-[#4A90E2]', textColor: 'text-[#4A90E2]' },
    'planifie': { label: 'Planifié', color: 'bg-[#D2B48C]', textColor: 'text-[#D2B48C]' },
    'termine': { label: 'Terminé', color: 'bg-[#355E3B]', textColor: 'text-[#355E3B]' }
  };

  const config = statusConfig[project.status];

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ scale: 1.02, y: -5 }}
      className="bg-gradient-to-br from-white to-gray-50 rounded-xl shadow-md hover:shadow-xl transition-all overflow-hidden border border-gray-100"
    >
      <div className="flex flex-col md:flex-row">
        <div className="md:w-48 h-48 md:h-auto relative overflow-hidden">
          <motion.img
            src={project.image}
            alt={project.name}
            className="w-full h-full object-cover"
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.3 }}
          />
          <div className="absolute top-4 right-4">
            <span className={`px-3 py-1 rounded-full text-xs font-semibold text-white ${config.color} shadow-lg`}>
              {config.label}
            </span>
          </div>
        </div>

        <div className="flex-1 p-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">{project.name}</h3>
              <p className="text-gray-600 text-sm flex items-center">
                <span className="mr-2">📍</span>
                {project.address}
              </p>
            </div>
          </div>

          <div className="mb-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">Avancement</span>
              <span className="text-sm font-bold text-gray-800">{project.progress}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
              <motion.div
                className={`h-full ${config.color} rounded-full`}
                initial={{ width: 0 }}
                animate={{ width: `${project.progress}%` }}
                transition={{ duration: 1, delay: index * 0.1 + 0.3 }}
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 mb-4">
            <div className="flex items-center">
              <span className="mr-2">📅</span>
              <span>Début: {new Date(project.startDate).toLocaleDateString('fr-FR')}</span>
            </div>
            <div className="flex items-center">
              <span className="mr-2">🏁</span>
              <span>Fin: {new Date(project.endDate).toLocaleDateString('fr-FR')}</span>
            </div>
          </div>

          <div className="flex space-x-3">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex-1 py-2 px-4 bg-[#4A90E2] text-white rounded-lg font-semibold hover:bg-[#3a7bc2] transition-colors text-sm"
            >
              Voir les détails
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="py-2 px-4 bg-gray-100 text-gray-700 rounded-lg font-semibold hover:bg-gray-200 transition-colors text-sm"
            >
              📄 Docs
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;
