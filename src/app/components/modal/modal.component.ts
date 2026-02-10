import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ModalService } from '../../services/modal.service';

@Component({
  selector: 'app-modal',
  templateUrl: './modal.component.html',
  imports: [CommonModule],
  standalone: true,
  styleUrls: ['./modal.component.scss']
})
export class ModalComponent {
  @Input() title = '';

  constructor(public modalService: ModalService) { }
}
