import { useState } from 'react';
import SectionHeading from '../ui/SectionHeading';
import ProjectCard from '../ui/ProjectCard';
import FilterTab from '../ui/FilterTab';
import { projects, projectCategories } from '../../data/projects';

/**
 * Projects section with category filter tabs and responsive card grid.
 * Supports filtering by All / SWE / DevOps / MLOps categories.
 */
export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredProjects =
    activeFilter === 'All'
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <section id="projects" className="relative py-24 sm:py-32 edge-glow-top">
      <div className="section-container">
        <SectionHeading title="Selected" accent="Projects" />

        {/* Filter tabs */}
        <div className="flex flex-wrap gap-3 mb-10">
          {projectCategories.map((cat) => (
            <FilterTab
              key={cat}
              label={cat}
              isActive={activeFilter === cat}
              onClick={() => setActiveFilter(cat)}
            />
          ))}
        </div>

        {/* Project grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>

        {/* Empty state */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-16">
            <p className="text-muted text-lg">No projects in this category yet.</p>
          </div>
        )}
      </div>
    </section>
  );
}
