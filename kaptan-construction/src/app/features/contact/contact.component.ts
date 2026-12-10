import { Component, signal } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { COMPANY_INFO } from '../../core/data/company.data';

@Component({
  selector: 'app-contact',
  imports: [ReactiveFormsModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss',
})
export class ContactComponent {
  private fb = new FormBuilder();

  protected readonly company = COMPANY_INFO;
  protected readonly formSubmitted = signal(false);
  protected readonly formSubmitting = signal(false);

  protected contactForm: FormGroup = this.fb.group({
    fullName: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', [Validators.required, Validators.pattern(/^\+?[\d\s-]{7,}$/)]],
    subject: ['', Validators.required],
    message: ['', Validators.required],
  });

  protected onSubmit(): void {
    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      return;
    }
    this.formSubmitting.set(true);
    // Mock submission
    setTimeout(() => {
      this.formSubmitting.set(false);
      this.formSubmitted.set(true);
    }, 1500);
  }

  protected resetForm(): void {
    this.contactForm.reset();
    this.formSubmitted.set(false);
  }

  protected isFieldInvalid(fieldName: string): boolean {
    const field = this.contactForm.get(fieldName);
    return !!(field && field.invalid && field.touched);
  }
}
