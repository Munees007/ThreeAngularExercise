import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { BillService } from './billing.service';
import { Bill } from './billing.model';
import { HotToastService } from '@ngxpert/hot-toast';

@Component({
  selector: 'app-billing',
  imports: [ReactiveFormsModule],
  templateUrl: './billing.html',
  styleUrl: './billing.css',
})
export class Billing {
  billForm: FormGroup;
  todayDate = new Date()
  constructor(private billService: BillService,private toast:HotToastService) {
    this.billForm = this.billService.createBillForm();
  }

  get billItems() {
    return this.billService.getBillItems(this.billForm);
  }

  addBillItem() {
    this.billService.addBillItem(this.billForm);
  }
  removeBillItem(index: number) {
  this.billService.removeBillItem(this.billForm, index);
}

  calculateItemTotal(index: number) {
    this.billService.calculateItemTotal(this.billForm, index);
  }


  submitBill() {
    if (this.billForm.valid) {
      const bill: Bill = this.billForm.value;  // typed as Bill interface
      console.log('Bill submitted:', bill);
      this.toast.success("Bill Submitted")

    } else {
      console.log('Form is invalid!');
      this.toast.error("Form Invalid")
    }
  }
  
}
