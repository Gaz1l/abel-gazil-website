import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface MaterialCategory {
  title: string;
  description: string;
  image: string;
  examples: string[];
}

@Component({
  selector: 'app-materials',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './materials.component.html',
  styleUrl: './materials.component.scss'
})
export class MaterialsComponent {

  categories: MaterialCategory[] = [
    {
      title: 'Materiais de isolamento',
      description:
        'Soluções e materiais destinados ao isolamento térmico de edifícios.',
      image: '/images/material-insulation.jpg',
      examples: [
        'Materiais de isolamento térmico',
        'Soluções para isolamento de edifícios'
      ]
    },
    {
      title: 'Materiais de revestimento',
      description:
        'Materiais utilizados em sistemas de revestimento e acabamento.',
      image: '/images/material-coating.jpg',
      examples: [
        'Materiais de revestimento',
        'Produtos para acabamento'
      ]
    },
    {
      title: 'Materiais de construção',
      description:
        'Materiais destinados a diferentes trabalhos de construção civil.',
      image: '/images/material-construction.jpg',
      examples: [
        'Materiais de construção',
        'Produtos para reabilitação'
      ]
    },
    {
      title: 'Materiais de climatização',
      description:
        'Equipamentos e materiais relacionados com sistemas de climatização.',
      image: '/images/material-hvac.jpg',
      examples: [
        'Materiais de climatização',
        'Componentes para instalações'
      ]
    }
  ];

}
