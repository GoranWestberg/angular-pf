import { Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-contact',
  imports: [ReactiveFormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css'
})
export class Contact {
  contactForm;
  submitted = false;

  onSubmit() {
    if (!this.contactForm.valid) {
      this.contactForm.markAllAsTouched();
      this.submitted = true;
      return
    }
    alert("El formulario es válido");
  }

  constructor(private builder : FormBuilder) {
    const {required, minLength, email} = Validators;
    this.contactForm = this.builder.group({
      name: ["", [required, minLength(4)]],
      email: ["", [required, email]],
      message: [""]
    })

    this.contactForm.valueChanges.subscribe(v => {
      this.submitted = false;
    });
  }

}
