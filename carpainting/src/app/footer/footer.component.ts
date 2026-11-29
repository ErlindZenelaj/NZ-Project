import { workshopLocation, workshopMap, workshopPhone, workshopPhoneLabel } from '../site-pages';
import { Component, input } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [TranslateModule],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
})
export class FooterComponent {
  readonly homeHref = input('/');
  readonly workshopLocation = workshopLocation;
  readonly workshopMap = workshopMap;
  readonly workshopPhone = workshopPhone;
  readonly workshopPhoneLabel = workshopPhoneLabel;
  readonly links = ['Home', 'Work', 'Gallery', 'Contact'];
}
