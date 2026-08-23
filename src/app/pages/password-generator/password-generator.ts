import { Clipboard, ClipboardModule } from '@angular/cdk/clipboard';
import { Component, inject } from '@angular/core';
import { FormControl, Validators, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HotToastService } from '@ngxpert/hot-toast';

@Component({
  selector: 'app-password-generator',
  imports: [ReactiveFormsModule,FormsModule,ClipboardModule],
  templateUrl: './password-generator.html',
  styleUrl: './password-generator.css',
})
export class PasswordGenerator {
  text = new FormControl('',[Validators.min(8),Validators.max(25)])
  strongPassword:string = ""
  showModel:boolean = false
  passwordChecker: string[] = []
  clipboard = inject(Clipboard)
  toast = inject(HotToastService)
  handleSubmit = () =>{
    const specialCharacters = ['$','_','@']
    const textLen:number = this.text.value?.length!
    this.strongPassword = ""
    for(let i=0;i<textLen;i++)
    {
      const rand = Math.floor(Math.random()*textLen)
      const rand1 = Math.floor(Math.random()*specialCharacters.length)
      this.strongPassword += this.text?.value![rand]
      this.strongPassword += specialCharacters[rand1]
    }
  }
  copyPassword = () =>{
    this.clipboard.copy(this.strongPassword)
    this.toast.success("Copied!")
  }
}
