import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';
import StatsCard from '../components/StatsCard';
import ProjectCard from '../components/ProjectCard';
import ProgressChart from '../components/ProgressChart';
import DocumentCard from '../components/DocumentCard';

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

interface Document {
  id: number;
  name: string;
  type: string;
  date: string;
  size: string;
}

const Dashboard: React.FC = () => {
  const [projects] = useState<Project[]>([
    {
      id: 1,
      name: 'Rénovation Appartement - Paris 15ème',
      address: '123 Rue de la Paix, 75015 Paris',
      progress: 75,
      status: 'en-cours',
      startDate: '2024-01-15',
      endDate: '2024-04-30',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop'
    },
    {
      id: 2,
      name: 'Extension Maison - Lyon',
      address: '45 Avenue des Champs, 69000 Lyon',
      progress: 45,
      status: 'en-cours',
      startDate: '2024-02-01',
      endDate: '2024-06-15',
      image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=600&fit=crop'
    },
    {
      id: 3,
      name: 'Rénovation Cuisine - Marseille',
      address: '78 Boulevard du Vieux-Port, 13001 Marseille',
      progress: 100,
      status: 'termine',
      startDate: '2023-11-01',
      endDate: '2024-01-20',
      image: 'https://images.unsplash.com/photo-1556912172-45b7abe8b7e4?w=800&h=600&fit=crop'
    },
    {
      id: 4,
      name: 'Isolation Thermique - Bordeaux',
      address: '12 Rue Sainte-Catherine, 33000 Bordeaux',
      progress: 20,
      status: 'planifie',
      startDate: '2024-03-10',
      endDate: '2024-05-25',
      image: 'https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=800&h=600&fit=crop'
    }
  ]);

  const [documents] = useState<Document[]>([
    { id: 1, name: 'Devis_Renovation_Paris_15.pdf', type: 'Devis', date: '2024-01-10', size: '2.4 MB' },
    { id: 2, name: 'Plan_Architecte_Appartement.pdf', type: 'Plan', date: '2024-01-12', size: '5.1 MB' },
    { id: 3, name: 'Facture_Travaux_Phase1.pdf', type: 'Facture', date: '2024-02-15', size: '1.8 MB' },
    { id: 4, name: 'Photo_Avancement_Chantier.jpg', type: 'Photo', date: '2024-03-01', size: '3.2 MB' },
    { id: 5, name: 'Contrat_Intervention.pdf', type: 'Contrat', date: '2024-01-08', size: '892 KB' }
  ]);

  const [stats] = useState({
    totalProjects: 4,
    activeProjects: 2,
    completedProjects: 1,
    totalDocuments: 24
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-gray-100">
      <Header />
      
      <main className="container mx-auto px-4 py-8 md:px-6 lg:px-8 mt-20">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-8"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-2">
              Bienvenue, <span className="text-[#4A90E2]">Jean Dupont</span>
            </h1>
            <p className="text-gray-600 text-lg">
              Suivez l'avancement de vos projets de rénovation en temps réel
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <StatsCard
              title="Projets Actifs"
              value={stats.activeProjects}
              icon="📊"
              color="bg-[#4A90E2]"
              delay={0.1}
            />
            <StatsCard
              title="Projets Terminés"
              value={stats.completedProjects}
              icon="✅"
              color="bg-[#355E3B]"
              delay={0.2}
            />
            <StatsCard
              title="Total Projets"
              value={stats.totalProjects}
              icon="🏗️"
              color="bg-[#7D7D7D]"
              delay={0.3}
            />
            <StatsCard
              title="Documents"
              value={stats.totalDocuments}
              icon="📄"
              color="bg-[#D2B48C]"
              delay={0.4}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="lg:col-span-2"
            >
              <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8">
                <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                  <span className="mr-3">📋</span>
                  Mes Projets
                </h2>
                <div className="space-y-6">
                  {projects.map((project, index) => (
                    <ProjectCard key={project.id} project={project} index={index} />
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="space-y-6"
            >
              <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8">
                <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                  <span className="mr-3">📈</span>
                  Vue d'ensemble
                </h2>
                <ProgressChart projects={projects} />
              </div>

              <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8">
                <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                  <span className="mr-3">📁</span>
                  Documents Récents
                </h2>
                <div className="space-y-4">
                  {documents.map((doc, index) => (
                    <DocumentCard key={doc.id} document={doc} index={index} />
                  ))}
                </div>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full mt-6 py-3 bg-gradient-to-r from-[#4A90E2] to-[#355E3B] text-white rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all"
                >
                  Voir tous les documents
                </motion.button>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </main>

      <Footer />
    </div>
  );
};

export default Dashboard;
