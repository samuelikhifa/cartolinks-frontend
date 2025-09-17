'use client';

import { motion } from 'framer-motion';
import { 
  ChevronRight, 
  Image, 
  Video, 
  Layout, 
  Zap, 
  RotateCcw, 
  Sparkles, 
  Settings,
  Music
} from 'lucide-react';
import { useState, useEffect } from 'react';

type ToolCard = {
  id: number;
  title: string;
  description: string;
  icon: React.ComponentType<any>;
  color: string;
  status?: string;
};

const tools: ToolCard[] = [
  {
    id: 1,
    title: 'Image',
    description: 'Generate images with AI from text',
    icon: Image,
    color: 'from-blue-500 to-blue-600',
    status: 'NEW'
  },
  {
    id: 2,
    title: 'Video',
    description: 'Create amazing videos',
    icon: Video,
    color: 'from-purple-500 to-purple-600',
  },
  {
    id: 3,
    title: 'Video Layout',
    description: 'Design video layouts',
    icon: Layout,
    color: 'from-pink-500 to-pink-600',
    status: 'NEW'
  },
  {
    id: 4,
    title: 'Realtime',
    description: 'Generate content in realtime',
    icon: Zap,
    color: 'from-yellow-500 to-yellow-600',
    status: 'PRO'
  },
  {
    id: 5,
    title: 'Motion Transfer',
    description: 'Transfer motion between videos',
    icon: RotateCcw,
    color: 'from-green-500 to-green-600',
    status: 'NEW'
  },
  {
    id: 6,
    title: 'Enhancer',
    description: 'Enhance and upscale images',
    icon: Sparkles,
    color: 'from-red-500 to-red-600',
  },
  {
    id: 7,
    title: 'Tools',
    description: 'Additional creative tools',
    icon: Settings,
    color: 'from-gray-500 to-gray-600',
  },
  {
    id: 8,
    title: 'Audio',
    description: 'Create and edit audio',
    icon: Music,
    color: 'from-indigo-500 to-indigo-600',
  },
];

export function GenerateSection() {
  const [currentPage, setCurrentPage] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const cardsPerPage = 8;
  const totalPages = Math.ceil(tools.length / cardsPerPage);

  useEffect(() => {
    if (!isPaused && totalPages > 1) {
      const timer = setInterval(() => {
        setCurrentPage((prevPage) => (prevPage >= totalPages - 1 ? 0 : prevPage + 1));
      }, 4000);
      return () => clearInterval(timer);
    }
  }, [isPaused, totalPages]);

  const nextPage = () => {
    setCurrentPage((prevPage) => (prevPage >= totalPages - 1 ? 0 : prevPage + 1));
  };

  const getCurrentPageTools = () => {
    const startIndex = currentPage * cardsPerPage;
    return tools.slice(startIndex, startIndex + cardsPerPage);
  };

  return (
    <section className="py-5 sm:py-6">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between mb-3 sm:mb-4">
          <h2 className="text-base sm:text-lg font-medium text-gray-900">Generate</h2>
          <a href="#" className="text-xs sm:text-sm text-gray-500 hover:text-gray-700 flex items-center">
            Show all
            <ChevronRight className="h-3 w-3 ml-1" />
          </a>
        </div>
        
        <div 
          className="relative"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <motion.div
            key={currentPage}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 sm:gap-3"
          >
            {getCurrentPageTools().map((tool) => {
              const IconComponent = tool.icon;
              return (
                <div 
                  key={tool.id} 
                  className="flex flex-col p-2 rounded-lg hover:bg-gray-50/50 dark:hover:bg-gray-800/40 cursor-pointer transition-colors group"
                >
                  <div className="relative mb-2">
                    <div className={`flex h-8 w-8 items-center justify-center rounded-md bg-gradient-to-r ${tool.color}`}>
                      <IconComponent className="h-4 w-4 text-white" />
                    </div>
                    {tool.status && (
                      <span className={`absolute -top-1 -right-1 px-1 py-0.5 text-xs font-medium rounded text-white ${
                        tool.status === 'NEW' 
                          ? 'bg-blue-500' 
                          : 'bg-purple-500'
                      }`}>
                        {tool.status}
                      </span>
                    )}
                  </div>
                  <h3 className="text-xs sm:text-sm font-medium text-gray-900 mb-1 leading-tight">
                    {tool.title}
                  </h3>
                  <p className="text-[11px] sm:text-xs text-gray-500 leading-snug">
                    {tool.description}
                  </p>
                </div>
              );
            })}
          </motion.div>
        </div>
        
        {totalPages > 1 && (
          <div className="mt-3 sm:mt-4 flex justify-center space-x-1">
            {Array.from({ length: totalPages }).map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentPage(index)}
                className={`h-1 rounded-full transition-all duration-300 ${
                  index === currentPage ? 'bg-gray-700 w-4' : 'bg-gray-300 w-1 hover:bg-gray-400'
                }`}
                aria-label={`Go to page ${index + 1}`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}