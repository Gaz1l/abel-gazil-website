import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import {Service} from '../../shared/models/service.model';
import {ServiceCardComponent} from '../../shared/components/service-card/service-card.component';
import {ProjectCardComponent} from '../../shared/components/project-card/project-card.component';
import {MaterialCardComponent} from '../../shared/components/material-card/material-card.component';
import {Project} from '../../shared/models/project.model';
import {Material} from '../../shared/models/material.model';



@Component({
  selector: 'app-home',
  imports: [RouterLink, ServiceCardComponent, ProjectCardComponent, MaterialCardComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {

  services: Service[] = [
    {
      title: 'Isolamento Térmico',
      description:
        'Soluções de isolamento térmico e revestimento de edifícios.',
      image: '/images/thermal-insulation.jpg',
      slug: 'isolamento-termico'
    },
    {
      title: 'Climatização',
      description:
        'Soluções de climatização adaptadas a diferentes espaços.',
      image: '/images/hvac.jpg',
      slug: 'climatizacao'
    },
    {
      title: 'Construção Civil',
      description:
        'Execução de obras e serviços de construção civil.',
      image: '/images/construction.jpg',
      slug: 'construcao-civil'
    },
    {
      title: 'Remodelação e Reabilitação',
      description:
        'Remodelação e reabilitação de edifícios.',
      image: '/images/renovation.jpg',
      slug: 'reabilitacao'
    }
  ];

  materials: Material[] = [
    {
      title: 'Materiais de Isolamento',
      description: 'Materiais destinados ao isolamento térmico.',
      image: '/images/material-insulation.jpg'
    },
    {
      title: 'Materiais de Revestimento',
      description: 'Soluções e materiais para revestimento.',
      image: '/images/material-coating.jpg'
    },
    {
      title: 'Materiais de Construção',
      description: 'Produtos para diferentes trabalhos de construção.',
      image: '/images/material-construction.jpg'
    },
    {
      title: 'Materiais de Climatização',
      description: 'Equipamentos e materiais de climatização.',
      image: '/images/material-hvac.jpg'
    }
  ];

  projects: Project[] = [
    {
      title: 'Projeto de Isolamento Térmico',
      category: 'Isolamento',
      description: 'Exemplo de trabalho de isolamento térmico.',
      image: '/images/project-1.jpg'
    },
    {
      title: 'Instalação de Climatização',
      category: 'Climatização',
      description: 'Exemplo de instalação de climatização.',
      image: '/images/project-2.jpg'
    },
    {
      title: 'Reabilitação de Edifício',
      category: 'Reabilitação',
      description: 'Exemplo de trabalho de reabilitação.',
      image: '/images/project-3.jpg'
    }
  ];

}
