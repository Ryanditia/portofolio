import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { portfolioProjects, categories } from '../mock/mockData';
import { Sparkles, Filter, Grid3x3, LayoutGrid } from 'lucide-react';

const Portfolio = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [viewMode, setViewMode] = useState('grid');
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [hoveredProject, setHoveredProject] = useState(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const filteredProjects = activeCategory === 'all'
    ? portfolioProjects
    : portfolioProjects.filter((project) => project.category === activeCategory);

  return (
    <div className="min-h-screen relative overflow-hidden">
      <div className="particle-bg">
        {[...Array(15)].map((_, i) => (
          <div key={i} className="particle" style={{ width: `${Math.random() * 3 + 2}px`, height: `${Math.random() * 3 + 2}px`, left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%`, animationDelay: `${Math.random() * 10}s` }} />
        ))}
      </div>
      <section className="relative pt-32 pb-12 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl space-y-6 animate-slide-up">
            <div className="inline-flex items-center space-x-2 glass px-4 py-2 rounded-full">
              <Sparkles className="text-blue-400" size={16} />
              <span className="text-xs tracking-widest text-blue-300 uppercase font-medium">Portfolio</span>
            </div>
            <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
              <span className="gradient-text">Selected</span>
              <br />
              <span className="text-white">Creative</span> <span className="neon-text text-blue-400">Works</span>
            </h1>
            <p className="text-lg text-gray-300 leading-relaxed">
              Koleksi project desain grafis, branding, dan public speaking yang telah saya kerjakan.
              Setiap project menceritakan kisah unik dan memiliki tantangan yang berbeda.
            </p>
          </div>
        </div>
      </section>
      <section className="relative pb-12 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="flex items-center space-x-2">
              <Filter className="text-blue-400" size={20} />
              <div className="flex flex-wrap gap-3">
                {categories.map((category) => (
                  <button key={category.id} onClick={() => setActiveCategory(category.id)} className={`group relative px-6 py-3 text-sm font-medium rounded-xl transition-all duration-300 ${activeCategory === category.id ? 'bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-lg shadow-blue-500/50 scale-105' : 'glass text-gray-300 hover:text-blue-400 hover:bg-blue-500/10'}`}>
                    <span className="relative z-10">{category.name}</span>
                    <span className="ml-2 text-xs opacity-70">({category.count})</span>
                  </button>
                ))}
              </div>
            </div>
            <div className="flex items-center space-x-2 glass px-2 py-2 rounded-xl">
              <button onClick={() => setViewMode('grid')} className={`p-2 rounded-lg transition-all ${viewMode === 'grid' ? 'bg-blue-500 text-white' : 'text-gray-400 hover:text-blue-400'}`}>
                <Grid3x3 size={20} />
              </button>
              <button onClick={() => setViewMode('masonry')} className={`p-2 rounded-lg transition-all ${viewMode === 'masonry' ? 'bg-blue-500 text-white' : 'text-gray-400 hover:text-blue-400'}`}>
                <LayoutGrid size={20} />
              </button>
            </div>
          </div>
        </div>
      </section>
      <section className="relative pb-20 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 ${viewMode === 'masonry' ? 'masonry-grid' : ''}`}>
            {filteredProjects.map((project, idx) => (
              <Link key={project.id} to={`/portfolio/${project.id}`} className="group relative animate-slide-up" style={{ animationDelay: `${idx * 0.1}s` }} onMouseEnter={() => setHoveredProject(project.id)} onMouseLeave={() => setHoveredProject(null)}>
                <div className="relative glass-card rounded-2xl overflow-hidden card-3d">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-blue-900/95 via-blue-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500" />
                    <div className="absolute top-4 left-4 opacity-0 group-hover:opacity-100 transition-all duration-300 transform -translate-y-2 group-hover:translate-y-0">
                      <span className="inline-block px-4 py-2 bg-blue-500 text-white text-xs font-medium rounded-full shadow-lg shadow-blue-500/50">{project.category}</span>
                    </div>
                    <div className="absolute top-4 right-4 glass-card px-3 py-1 rounded-full">
                      <span className="text-xs text-blue-400 font-medium">{project.year}</span>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 p-6 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">
                      <div className="flex flex-wrap gap-2 mb-3">
                        {project.tags.map((tag, index) => (
                          <span key={index} className="text-xs px-3 py-1 glass-card text-blue-300 rounded-full">{tag}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="p-6 space-y-3">
                    <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors">{project.title}</h3>
                    <p className="text-sm text-gray-400 leading-relaxed line-clamp-2">{project.description}</p>
                  </div>
                  {hoveredProject === project.id && (
                    <div className="absolute -inset-1 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-2xl blur-xl -z-10" />
                  )}
                </div>
              </Link>
            ))}
            {filteredProjects.length === 0 && (
              <div className="text-center py-20 glass-card rounded-2xl">
                <p className="text-gray-400 text-lg">No projects found in this category.</p>
              </div>
            )}
          </div>
        </div>
      </section>
      <div className="fixed w-6 h-6 rounded-full bg-blue-500/30 pointer-events-none z-50 transition-transform duration-100" style={{ left: mousePosition.x - 12, top: mousePosition.y - 12, transform: hoveredProject ? 'scale(3)' : 'scale(1)' }} />
    </div>
  );
};

export default Portfolio;