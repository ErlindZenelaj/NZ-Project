import { Component, input } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { workshopMap } from '../site-pages';
import { Inquiry, InquiryForm } from './inquiry-form';

@Component({
  selector: 'app-contactform',
  standalone: true,
  imports: [ReactiveFormsModule, TranslateModule],
  templateUrl: './contactform.component.html',
  styleUrl: './contactform.component.scss',
})
export class ContactformComponent extends InquiryForm {
  readonly homeHref = input('/');
  readonly mapHref = workshopMap;

  protected async deliver(inquiry: Inquiry): Promise<void> {
    const { default: emailjs } = await import('@emailjs/browser');
    emailjs.init('Ssw4lLEsP4LSAEYBC');
    await emailjs.send("service_ye8us49", "template_lbipmq1", {
      name: inquiry.name,
      email: inquiry.email,
      message: inquiry.message,
    });
  }
}
