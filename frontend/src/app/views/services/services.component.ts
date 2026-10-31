import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import {Service} from '../../shared/models/service.model';

@Component({
  selector: 'app-services',
  imports: [RouterLink],
  templateUrl: './services.component.html',
  styleUrl: './services.component.scss'
})
export class ServicesComponent {

  services: Service[] = [
    {
      title: 'Isolamento Térmico',
      slug: 'isolamento-termico',
      image: '/images/thermal-insulation.jpg',
      description:
        'Soluções de isolamento térmico e revestimento para edifícios.',
      details: [
        'Execução de obras de isolamento térmico',
        'Aplicação de materiais de isolamento',
        'Soluções de revestimento de edifícios'
      ]
    },
    {
      title: 'Climatização',
      slug: 'climatizacao',
      image: '/images/hvac.jpg',
      description:
        'Soluções de climatização adaptadas às necessidades de cada espaço.',
      details: [
        'Execução de obras de climatização',
        'Comercialização de materiais de climatização',
        'Soluções para espaços residenciais e comerciais'
      ]
    },
    {
      title: 'Construção Civil',
      slug: 'construcao-civil',
      image: '/images/construction.jpg',
      description:
        'Serviços de construção civil e execução de obras.',
      details: [
        'Execução de obras de construção civil',
        'Trabalhos de construção e melhoramento de edifícios'
      ]
    },
    {
      title: 'Remodelação e Reabilitação',
      slug: 'reabilitacao',
      image: '/images/renovation.jpg',
      description:
        'Serviços de remodelação e reabilitação de edifícios.',
      details: [
        'Remodelação de espaços',
        'Reabilitação de edifícios',
        'Trabalhos de renovação e melhoramento'
      ]
    }
  ];
}
