import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  imports: [ReactiveFormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {
form=new FormGroup({
  name:new FormControl(''),
  email:new FormControl(''),
  contact:new FormControl(''),
  gender:new FormControl(''),
  feedback:new FormControl(''),
})
submitForm()
{
console.log(this.form.value)
alert("Thanks for your Feedback!")
this.form.reset();
}
}
