'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { 
  Home, 
  Image as ImageIcon, 
  Video, 
  Bell, 
  GalleryVertical,
  Sparkles,
  Zap,
  Edit3,
  FolderOpen,
} from 'lucide-react';
import Link from 'next/link';
import { useState, type SVGProps, type ComponentType } from 'react';
import { Avatar } from './ui/Avatar';
import { Button } from './ui/Button';
import { ThemeToggle } from './ui/ThemeToggle';

type NavItem = {
  name: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  href: string;
};

export function Navbar() {
  const [activeItem, setActiveItem] = useState('Home');
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems: NavItem[] = [
    { name: 'Home', icon: Home, href: '#' },
    { name: 'Image', icon: ImageIcon, href: '#' },
    { name: 'Video', icon: Video, href: '#' },
    { name: 'Enhancer', icon: Sparkles, href: '#' },
    { name: 'Realtime', icon: Zap, href: '#' },
    { name: 'Edit', icon: Edit3, href: '#' },
    { name: 'Asset', icon: FolderOpen, href: '#' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full ">
      <div className="container mx-auto flex h-14 items-center px-6 max-w-7xl">
        {/* Left side */}
        <div className="flex items-center space-x-1">
          <Link href="/" className="flex items-center space-x-1">
            <div className="h-6 w-6 bg-gray-800 rounded-sm flex items-center justify-center">
              <span className="text-white text-sm font-bold">K</span>
            </div>
            <span className="font-semibold text-lg">Krea</span>
          </Link>
          <div className="flex items-center space-x-1 text-sm text-gray-600 ml-2">
            <span>user@example.com</span>
            <span>▾</span>
          </div>
        </div>
      
        <div className="flex-1"></div>

        
        <nav className="hidden md:flex items-center space-x-2 px-3 py-1">
          {navItems.map((item) => {
            const IconComponent = item.icon;
            return (
              <div key={item.name} className="relative">
                <Link
                  href={item.href}
                  className={`flex flex-col items-center justify-center p-2 transition-colors group ${
                    activeItem === item.name 
                      ? 'text-gray-900' 
                      : 'text-gray-500 hover:text-gray-900'
                  }`}
                  onMouseEnter={() => setHoveredItem(item.name)}
                  onMouseLeave={() => setHoveredItem(null)}
                  onClick={() => setActiveItem(item.name)}
                >
                  <IconComponent className="h-5 w-5" />
                  
                  {/* Tooltip */}
                  <AnimatePresence>
                    {hoveredItem === item.name && (
                      <motion.div
                        initial={{ opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -5 }}
                        transition={{ duration: 0.2 }}
                        className="absolute top-full mt-1 px-2 py-1 bg-gray-800 text-white text-xs rounded whitespace-nowrap z-50"
                      >
                        {item.name}
                        <div className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-gray-800 rotate-45"></div>
                      </motion.div>
                    )}
                  </AnimatePresence>
         
                  {activeItem === item.name && (
                    <motion.div
                      className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-gray-900 rounded-full"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.2 }}
                    />
                  )}
                </Link>
              </div>
            );
          })}
        </nav>

        <div className="flex-1"></div>

        
        <div className="hidden md:flex items-center space-x-1">
          <Button variant="ghost" size="sm" className="flex items-center space-x-1 text-sm text-gray-700 hover:bg-gray-50">
            <GalleryVertical className="h-4 w-4" />
            <span>Gallery</span>
          </Button>
          <Button variant="ghost" size="sm" className="flex items-center space-x-1 text-sm text-gray-700 hover:bg-gray-50">
            <span>🎧</span>
            <span>Support</span>
          </Button>
          <Button variant="ghost" size="icon" className="relative hover:bg-gray-50">
            <Bell className="h-4 w-4 text-gray-700" />
            <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] text-white">
              3
            </span>
          </Button>
          <ThemeToggle />
          <Avatar />
        </div>

        {/* Mobile menu button */}
        <div className="flex md:hidden">
          <Button
            variant="ghost"
            size="sm"
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? (
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </Button>
        </div>
      </div>
      {/* Mobile slide-down menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-gray-200 dark:border-gray-800">
          <div className="px-6 py-3 space-y-2">
            <div className="grid grid-cols-3 gap-2">
              {navItems.map((item) => {
                const IconComponent = item.icon;
                const active = activeItem === item.name;
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => { setActiveItem(item.name); setMobileOpen(false); }}
                    className={`flex items-center gap-2 rounded-md px-3 py-2 text-sm transition-colors ${active ? 'bg-gray-100 text-gray-900 dark:bg-gray-800 dark:text-white' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-white'}`}
                  >
                    <IconComponent className="h-4 w-4" />
                    <span>{item.name}</span>
                  </Link>
                );
              })}
            </div>

            <div className="flex items-center justify-between pt-2">
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="sm" className="text-sm text-gray-700 dark:text-gray-200">
                  <GalleryVertical className="h-4 w-4" />
                  <span className="ml-1">Gallery</span>
                </Button>
                <Button variant="ghost" size="sm" className="text-sm text-gray-700 dark:text-gray-200">
                  <span>🎧</span>
                  <span className="ml-1">Support</span>
                </Button>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon" className="relative">
                  <Bell className="h-4 w-4 text-gray-700 dark:text-gray-300" />
                  <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] text-white">3</span>
                </Button>
                <ThemeToggle />
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}