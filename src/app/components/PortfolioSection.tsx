'use client'
import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { projects, projectCategories } from "@/lib/projects";

export default function PortfolioSection() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects = activeCategory === "All" 
    ? projects 
    : projects.filter(project => project.category === activeCategory);

  return (
    <section className="relative bg-[#0f1419] py-16 px-4 md:px-12 overflow-hidden" id="portfolio">
      {/* Smooth Background Lights */}
      <div className="absolute -left-40 top-1/4 w-[400px] h-[400px] rounded-full bg-[#135ACD]/8 blur-[100px] pointer-events-none" />
      <div className="absolute -right-40 -bottom-40 w-[400px] h-[400px] rounded-full bg-[#135ACD]/5 blur-[100px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto text-center relative z-10">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Our Portfolio</h2>
        <p className="text-gray-400 text-lg mb-12">
          A glimpse into what we've built for our clients.
        </p>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {projectCategories.map(category => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${
                activeCategory === category
                  ? "bg-gradient-to-r from-[#135ACD] to-[#1a6dd4] text-white shadow-lg shadow-[#135ACD]/40"
                  : "bg-[#1a2332] text-gray-400 hover:bg-[#252e3f] border border-[#135ACD]/10"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.length > 0 ? (
            filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="rounded-2xl overflow-hidden shadow-xl backdrop-blur-sm bg-white/5 border border-white/10 hover:scale-[1.02] transition-transform duration-300"
                whileHover={{ scale: 1.03 }}
              >
                <div className="relative h-48 w-full overflow-hidden bg-gray-800">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                </div>
                <div className="p-6 text-left">
                  <span className="text-[#FFFFFF] text-xs font-semibold uppercase tracking-wider">
                    {project.category}
                  </span>
                  <h3 className="text-white text-xl font-semibold mt-2 mb-3">{project.title}</h3>
                  <p className="text-gray-400 mb-4 text-sm leading-relaxed">{project.description}</p>
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-[#FFFFFF] hover:text-[#135ACD] transition-colors text-sm font-medium"
                    >
                      View Project <span className="ml-2">→</span>
                    </a>
                  )}
                </div>
              </motion.div>
            ))
          ) : (
            <div className="col-span-full text-center py-12">
              <p className="text-gray-400">No projects found in this category.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
