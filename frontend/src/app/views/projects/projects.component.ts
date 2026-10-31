import { Component } from '@angular/core';
import {Router, RouterLink} from '@angular/router';

interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  image: string;
}

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss'
})
export class ProjectsComponent {

  categories = [
    'Todos',
    'Isolamento térmico',
    'Climatização',
    'Construção civil',
    'Remodelação'
  ];

  selectedCategory = 'Todos';

  // Replace these examples with real company projects and photographs.
  projects: Project[] = [
    {
      id: 1,
      title: 'Projeto de isolamento térmico',
      category: 'Isolamento térmico',
      description: 'Trabalho de isolamento térmico em edifício.',
      image: '/images/project-1.jpg'
    },
    {
      id: 2,
      title: 'Instalação de climatização',
      category: 'Climatização',
      description: 'Trabalho na área de climatização.',
      image: '/images/project-2.jpg'
    },
    {
      id: 3,
      title: 'Obra de construção civil',
      category: 'Construção civil',
      description: 'Trabalho de construção civil.',
      image: '/images/project-3.jpg'
    },
    {
      id: 4,
      title: 'Reabilitação de edifício',
      category: 'Remodelação',
      description: 'Trabalho de remodelação e reabilitação.',
      image: '/images/project-4.jpg'
    }
  ];

  get filteredProjects(): Project[] {
    if (this.selectedCategory === 'Todos') {
      return this.projects;
    }

    return this.projects.filter(
      project => project.category === this.selectedCategory
    );
  }

  selectCategory(category: string): void {
    this.selectedCategory = category;
  }

}
