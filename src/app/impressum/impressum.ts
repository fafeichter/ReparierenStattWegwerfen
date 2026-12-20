import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FabianEmailAddress } from '../fabian-email-address/fabian-email-address.component';
import { RouterLink } from '@angular/router';
import { MatCard, MatCardContent, MatCardHeader, MatCardTitle } from '@angular/material/card';
import { AnalyticsService } from '../analytics/AnalyticsService';
import { AnalyticsCategory } from '../config/analytics';
import { MatIcon } from '@angular/material/icon';
import { MatIconButton } from '@angular/material/button';
import { CdkCopyToClipboard } from '@angular/cdk/clipboard';
import { NgOptimizedImage } from '@angular/common';
import { UidRevealDirective } from './uid-reveal.directive';

@Component({
  selector: 'app-impressum',
  imports: [
    FabianEmailAddress,
    RouterLink,
    MatCard,
    MatCardHeader,
    MatCardTitle,
    MatCardContent,
    MatIcon,
    CdkCopyToClipboard,
    MatIconButton,
    NgOptimizedImage,
    UidRevealDirective,
  ],
  templateUrl: './impressum.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './impressum.css',
})
export class Impressum {
  analyticsService: AnalyticsService = inject(AnalyticsService);
  readonly AnalyticsCategory = AnalyticsCategory;

  encodedEmail = 'ZmFiaWFuQHJlcGFyaWVyZW4tc3RhdHQtd2Vnd2VyZmVuLmF0'; // Base64
  encodedUid = 'QVRVODMwODcyNTk=';

  protected address() {
    return (
      'Fabian Feichter\n' +
      'Heinzelgasse 13/7\n' +
      '9020 Klagenfurt\n' +
      'Österreich\n\n' +
      'E-Mail: ' +
      atob(this.encodedEmail)
    );
  }
}
