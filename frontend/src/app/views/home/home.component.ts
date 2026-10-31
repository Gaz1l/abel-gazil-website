import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import {Service} from '../../shared/models/service.model';
import {ServiceCardComponent} from '../../shared/components/service-card/service-card.component';

@Component({
  selector: 'app-home',
  imports: [RouterLink, ServiceCardComponent],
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
}
