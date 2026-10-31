import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss'
})
export class AboutComponent {
  values = [
    {
      title: 'Qualidade',
      description:
        'Procuramos garantir a qualidade dos materiais e dos serviços prestados em cada projeto.',
      icon: '✓'
    },
    {
      title: 'Profissionalismo',
      description:
        'Trabalhamos com responsabilidade, rigor e atenção às necessidades de cada cliente.',
      icon: '◆'
    },
    {
      title: 'Compromisso',
      description:
        'Valorizamos a confiança dos nossos clientes e o compromisso com cada trabalho.',
      icon: '↗'
    }
  ];

  areas = [
    'Isolamentos térmicos',
    'Climatização',
    'Construção civil',
    'Remodelação e reabilitação de edifícios'
  ];
}
