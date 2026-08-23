import { Component, inject, input } from '@angular/core';
import { CustomModalType } from './custom-modal.model';

import { ModalService } from '../../../app/core/services/modal.service';

@Component({
  selector: 'app-custom-modal',
  imports: [],
  templateUrl: './custom-modal.html',
  styleUrl: './custom-modal.css',
})
export class CustomModal {
  modalService = inject(ModalService);

  closeModal()
  {
    this.modalService.closeModal()
  }
}
