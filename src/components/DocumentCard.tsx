import React from 'react';
import { motion } from 'framer-motion';

interface Document {
  id: number;
  name: string;
  type: string;
  date: string;
  size: string;
}

interface DocumentCardProps {
  document: Document;
  index: number;
}

const DocumentCard: React.FC<DocumentCardProps> = ({ document, index }) => {
  const getTypeIcon = (type: string) => {
    switch (type.toLowerCase()) {
      case 'devis':
        return '📋';
      case 'facture':
        return '💰';
      case 'plan':
        return '📐';
      case 'photo':
        return '📷';
      case 'contrat':
        return '📝';
      default:
        return '📄';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type.toLowerCase()) {
      case 'devis':
        return 'bg-blue-100 text-blue-700';
      case 'facture':
        return 'bg-green-100 text-green-700';
      case 'plan':
        return 'bg-purple-100 text-purple-700';
      case 'photo':
        return 'bg-pink-100 text-pink-700';
      case 'contrat':
        return 'bg-amber-100 text-amber-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      whileHover={{ x: 5, scale: 1.02 }}
      className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer group border border-gray-200"
    >
      <div className="flex items-center space-x-3 flex-1 min-w-0">
        <div className={`w-10 h-10 rounded-lg flex items-center justify-center text-lg ${getTypeColor(document.type)} flex-shrink-0`}>
          {getTypeIcon(document.type)}
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="font-semibold text-gray-800 text-sm truncate group-hover:text-[#4A90E2] transition-colors">
            {document.name}
          </h4>
          <div className="flex items-center space-x-3 mt-1">
            <span className={`text-xs px-2 py-0.5 rounded-full ${getTypeColor(document.type)} font-medium`}>
              {document.type}
            </span>
            <span className="text-xs text-gray-500">
              {new Date(document.date).toLocaleDateString('fr-FR')}
            </span>
            <span className="text-xs text-gray-500">{document.size}</span>
          </div>
        </div>
      </div>
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="ml-4 p-2 text-gray-600 hover:text-[#4A90E2] transition-colors flex-shrink-0"
        aria-label="Télécharger"
      >
        <span className="text-xl">⬇️</span>
      </motion.button>
    </motion.div>
  );
};

export default DocumentCard;
