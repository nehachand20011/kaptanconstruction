import { Component, signal } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { JOB_OPENINGS } from '../../core/data/jobs.data';

@Component({
  selector: 'app-careers',
  imports: [ReactiveFormsModule],
  templateUrl: './careers.component.html',
  styleUrl: './careers.component.scss',
})
export class CareersComponent {
  private fb = new FormBuilder();

  protected readonly jobs = signal(JOB_OPENINGS);
  protected readonly selectedJob = signal<string | null>(null);
  protected readonly showApplicationForm = signal(false);
  protected readonly formSubmitted = signal(false);
  protected readonly formSubmitting = signal(false);
  protected readonly fileName = signal<string>('');

  protected applicationForm: FormGroup = this.fb.group({
    fullName: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', [Validators.required, Validators.pattern(/^\+?[\d\s-]{7,}$/)]],
    position: ['', Validators.required],
    message: ['', [Validators.required, Validators.minLength(20)]],
  });

  protected toggleJobDetails(id: string): void {
    this.selectedJob.update((current) => (current === id ? null : id));
  }

  protected openApplicationForm(position?: string): void {
    if (position) {
      this.applicationForm.patchValue({ position });
    }
    this.showApplicationForm.set(true);
  }

  protected closeApplicationForm(): void {
    this.showApplicationForm.set(false);
    this.formSubmitted.set(false);
    this.applicationForm.reset();
    this.fileName.set('');
  }

  protected onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.fileName.set(input.files[0].name);
    }
  }

  protected onSubmit(): void {
    if (this.applicationForm.invalid) {
      this.applicationForm.markAllAsTouched();
      return;
    }
    this.formSubmitting.set(true);
    // Mock submission
    setTimeout(() => {
      this.formSubmitting.set(false);
      this.formSubmitted.set(true);
    }, 1500);
  }

  protected isFieldInvalid(fieldName: string): boolean {
    const field = this.applicationForm.get(fieldName);
    return !!(field && field.invalid && field.touched);
  }
}
