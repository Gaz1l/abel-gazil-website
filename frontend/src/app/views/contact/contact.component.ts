import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [RouterLink, ReactiveFormsModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss'
})
export class ContactComponent {
  // Replace this with the company's real email address.
  private readonly companyEmail = 'INSERIR_EMAIL_DA_EMPRESA';

  submitted = false;

  contactForm!: FormGroup;

  constructor(private fb: FormBuilder) {
    this.contactForm = this.fb.nonNullable.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      phone: [''],
      subject: ['', Validators.required],
      message: ['', [Validators.required, Validators.minLength(10)]],
      privacy: [false, Validators.requiredTrue]
    });
  }

  get controls() {
    return this.contactForm.controls;
  }

  onSubmit(): void {
    this.submitted = true;

    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      return;
    }

    const form = this.contactForm.getRawValue();

    const subject = encodeURIComponent(form.subject);
    const body = encodeURIComponent(
      `Nome: ${form.name}\n` +
      `Email: ${form.email}\n` +
      `Telefone: ${form.phone || 'Não indicado'}\n\n` +
      `Mensagem:\n${form.message}`
    );

    window.location.href =
      `mailto:${this.companyEmail}?subject=${subject}&body=${body}`;
  }
}
