import { Injectable } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';

@Injectable({
  providedIn: 'root',
})
export class BillService {
     constructor(private fb: FormBuilder) {}

  createBillForm(): FormGroup {
    return this.fb.group({
      branch: ['', Validators.required],
      customerName: ['', Validators.required],
      billDate: [ new Date(), Validators.required],
      totalAmount: [0, Validators.min(0)],
      discount: [0],
      notes: [''],
      billItems: this.fb.array([])
    });
  }

  getBillItems(form: FormGroup): FormArray {
    return form.get('billItems') as FormArray;
  }

  addBillItem(form: FormGroup) {
    const billItems = this.getBillItems(form);
    const itemForm = this.fb.group({
      itemName: ['', Validators.required],
      quantity: [1, Validators.min(1)],
      unitPrice: [0, Validators.min(0)],
      totalPrice: [0],
      hsnCode: ['']
    });
    billItems.push(itemForm);
  }

  removeBillItem(form: FormGroup, index: number) {
  const billItems = this.getBillItems(form);
  if (index >= 0 && index < billItems.length) {
    billItems.removeAt(index);
  }
}


  calculateItemTotal(form: FormGroup, index: number) {
    const billItems = this.getBillItems(form);
    const item = billItems.at(index);
    const qty = item.get('quantity')?.value || 0;
    const price = item.get('unitPrice')?.value || 0;
    item.patchValue({ totalPrice: qty * price });
  }
}
