import { Directive, ElementRef, ViewChild, inject } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';

export interface Inquiry {
  name: string;
  email: string;
  message: string;
}

@Directive()
export abstract class InquiryForm {
  private readonly formBuilder = inject(FormBuilder).nonNullable;
  private readonly host: ElementRef<HTMLElement> = inject(ElementRef);
  @ViewChild('successDialog', { static: true }) private successDialog!: ElementRef<HTMLDialogElement>;

  readonly contactForm = this.formBuilder.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email, Validators.pattern(/^[^@\s]+@[^@\s]+\.[^@\s]+$/)]],
    message: ['', Validators.required],
  });

  state: 'idle' | 'sending' | 'failure' = 'idle';

  invalid(field: keyof Inquiry): boolean {
    const control = this.contactForm.controls[field];
    return control.touched && control.invalid;
  }

  clearFeedback(): void {
    if (this.state === 'failure') this.state = 'idle';
  }

  async onSubmit(): Promise<void> {
    if (this.state === 'sending') return;

    const values = this.contactForm.getRawValue();
    this.contactForm.setValue({
      name: values.name.trim(),
      email: values.email.trim(),
      message: values.message.trim(),
    });

    if (this.contactForm.invalid) {
      this.state = 'idle';
      this.contactForm.markAllAsTouched();
      this.host.nativeElement.querySelector<HTMLElement>('input.ng-invalid, textarea.ng-invalid')?.focus();
      return;
    }

    this.state = 'sending';
    try {
      await this.deliver(this.contactForm.getRawValue());
    } catch {
      this.state = 'failure';
      return;
    }

    this.contactForm.reset();
    this.state = 'idle';
    const dialog = this.successDialog.nativeElement;
    if (dialog.isConnected) dialog.showModal();
  }

  protected abstract deliver(inquiry: Inquiry): Promise<void>;
}
