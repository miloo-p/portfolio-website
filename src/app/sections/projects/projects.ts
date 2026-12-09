import { Component, ElementRef, OnDestroy, afterNextRender, viewChild } from '@angular/core';
import { BtnCtaPrimary } from '../../shared/components/btn-cta-primary/btn-cta-primary';
import { BtnCtaSecondary } from '../../shared/components/btn-cta-secondary/btn-cta-secondary';
import { TranslatePipe } from '@ngx-translate/core';
import { Reveal } from '../../shared/directives/reveal';
import { RouterLink } from '@angular/router';

/**
 * A portfolio project shown as a card.
 */
interface Project {
  /** Translation key of the project name. */
  name: string;
  /** Translation key of the project description. */
  description: string;
  /** Technologies used in the project. */
  techStack: string[];
  /** URL of the live demo. If empty, only the GitHub button is shown; if gitUrl is empty too, the project is shown as work in progress. */
  liveUrl: string;
  /** Path to the project thumbnail: a composition on a transparent background. */
  iconUrl: string;
  /** Background color behind the thumbnail; fills the free space at any aspect ratio of the card. */
  mediaColor?: string;
  /** URL of the GitHub repository. */
  gitUrl: string;
  /** Router path of the case study page, if the project has one. */
  detailUrl?: string;
}

/**
 * Projects section: the featured project as a wide card, the others as tiles in a two-column grid,
 * each with screenshot, tech stack and links.
 * Darkens the whole page while it crosses the middle of the viewport.
 */
@Component({
  selector: 'app-projects',
  imports: [BtnCtaPrimary, BtnCtaSecondary, TranslatePipe, Reveal, RouterLink],
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
})
export class Projects implements OnDestroy {
  private readonly sectionEl = viewChild.required<ElementRef<HTMLElement>>('sectionEl');
  private observer?: IntersectionObserver;

  constructor() {
    afterNextRender(() => {
      this.observer = new IntersectionObserver(
        (entries) =>
          document.documentElement.classList.toggle(
            'is-projects-in-view',
            entries.at(-1)!.isIntersecting,
          ),
        { rootMargin: '-49% 0px -49% 0px' },
      );
      this.observer.observe(this.sectionEl().nativeElement);
    });
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
    document.documentElement.classList.remove('is-projects-in-view');
  }

  /** The projects to showcase; the first one is shown as a wide card. */
  public myProjects: Project[] = [
    {
      name: 'PROJECTS.ITEMS.INCUSYNC.NAME',
      iconUrl: 'assets/images/project-thumbnails/project_incusync.webp',
      mediaColor: '#0a0d0c',
      description: 'PROJECTS.ITEMS.INCUSYNC.DESCRIPTION',
      techStack: ['Angular', 'TypeScript', 'SCSS', 'SVG', 'Vitest'],
      liveUrl: 'https://miloo-p.github.io/incu-sync/',
      gitUrl: 'https://github.com/miloo-p/incu-sync',
      detailUrl: '/projects/incusync',
    },
    {
      name: 'PROJECTS.ITEMS.JOIN.NAME',
      iconUrl: 'assets/images/project-thumbnails/project_join.webp',
      mediaColor: '#1d2633',
      description: 'PROJECTS.ITEMS.JOIN.DESCRIPTION',
      techStack: ['Angular', 'TypeScript', 'SCSS'],
      liveUrl: 'https://join.timo-boening.de',
      gitUrl: 'https://github.com/miloo-p/join-app',
    },
    {
      name: 'PROJECTS.ITEMS.LIGHT_DARK.NAME',
      iconUrl: 'assets/images/project-thumbnails/project_light-shadow.webp',
      mediaColor: '#1a1024',
      description: 'PROJECTS.ITEMS.LIGHT_DARK.DESCRIPTION',
      techStack: ['JavaScript', 'HTML5 Canvas', 'OOP'],
      liveUrl: 'https://light-and-dark.timo-boening.de',
      gitUrl: 'https://github.com/miloo-p/light-and-dark',
    },
    {
      name: 'PROJECTS.ITEMS.CODERR.NAME',
      iconUrl: 'assets/images/project-thumbnails/project_coderr.webp',
      mediaColor: '#0b4428',
      description: 'PROJECTS.ITEMS.CODERR.DESCRIPTION',
      techStack: ['Python', 'Django', 'REST-API'],
      liveUrl: 'https://coderr.timo-boening.de/',
      gitUrl: 'https://github.com/miloo-p/coderr.git',
    },
    {
      name: 'PROJECTS.ITEMS.VIDEOFLIX.NAME',
      iconUrl: 'assets/images/project-thumbnails/project_videoflix.webp',
      mediaColor: '#151b5e',
      description: 'PROJECTS.ITEMS.VIDEOFLIX.DESCRIPTION',
      techStack: ['Django', 'Docker', 'PostgreSQL'],
      liveUrl: '',
      gitUrl: 'https://github.com/miloo-p/videoflix-api',
    },
    /*     {
      name: 'PROJECTS.ITEMS.POKEDEX.NAME',
      iconUrl: 'assets/images/project-thumbnails/project_pokedex.webp',
      description: 'PROJECTS.ITEMS.POKEDEX.DESCRIPTION',
      techStack: ['JavaScript', 'REST-API', 'HTML/CSS'],
      liveUrl: 'https://pokedex.timo-boening.de',
      gitUrl: 'https://github.com/miloo-p/da-pokedex',
    }, */
    /*     {
      name: 'PROJECTS.ITEMS.KANMIND.NAME',
      iconUrl: 'assets/images/project-thumbnails/project_soon.webp',
      description: 'PROJECTS.ITEMS.KANMIND.DESCRIPTION',
      techStack: ['Python', 'Django', 'REST-API'],
      liveUrl: '',
      gitUrl: '',
    }, */
  ];
}
