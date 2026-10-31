import {Component, Input} from '@angular/core';
import {Material} from '../../models/material.model';


@Component({
  selector: 'app-material-card',
  imports: [],
  templateUrl: './material-card.component.html',
  styleUrl: './material-card.component.scss'
})
export class MaterialCardComponent {
  @Input({ required: true }) material!: Material;
}
