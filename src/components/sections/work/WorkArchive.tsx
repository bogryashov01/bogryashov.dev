'use client';

import Link from 'next/link';
import { useState } from 'react';
import Container from '@/components/UI/Container/Container';
import { ALL_PROJECTS } from '@/lib/projects';
import ProjectCover from './ProjectCover';
import styles from './WorkArchive.module.scss';

const filters = ['All', 'Mobile App', 'Shopify Store', 'E-commerce'] as const;

export default function WorkArchive() {
  const [filter, setFilter] = useState<typeof filters[number]>('All');
  const projects = ALL_PROJECTS.filter(project => filter === 'All' || project.category === filter);

  return (
    <Container className={styles.archive}>
      <h1>Work<span>.</span></h1>
      <div className={styles.toolbar}>
        <div role="group" aria-label="Filter projects">
          {filters.map(item => (
            <button key={item} type="button" aria-pressed={filter === item} onClick={() => setFilter(item)}>
              {item.split(' ')[0]}
            </button>
          ))}
        </div>
        <span role="status">{projects.length} {projects.length === 1 ? 'project' : 'projects'}</span>
      </div>
      <div className={styles.grid}>
        {projects.map((project, index) => (
          <Link key={project.slug} href={`/work/${project.slug}`} className={styles.card}>
            <div className={styles.preview}>
              <ProjectCover slug={project.slug} src={project.image} priority={index === 0} />
              <span className={styles.prompt} aria-hidden="true">View project ↗</span>
            </div>
            <h2>{project.title}<span aria-hidden="true">↗</span></h2>
            <p>{project.category} · {project.year}{project.tags.includes('In progress') && ' · In progress'}</p>
          </Link>
        ))}
      </div>
    </Container>
  );
}
