import {
  Directive,
  ElementRef,
  Inject,
  Input,
  OnInit,
  PLATFORM_ID,
  Renderer2,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Directive({
  selector: '[appUidReveal]',
})
export class UidRevealDirective implements OnInit {
  @Input('appUidReveal') encodedUid = ''; // Base64-kodierte UID

  constructor(
    private el: ElementRef<HTMLElement>,
    private renderer: Renderer2,
    @Inject(PLATFORM_ID) private platformId: Object,
  ) {}

  ngOnInit() {
    if (!isPlatformBrowser(this.platformId)) {
      return; // SSR: nichts tun
    }

    let link = this.el.nativeElement;
    this.renderer.setProperty(link, 'textContent', 'UID anzeigen');

    const unlisten = this.renderer.listen(link, 'click', (event: Event) => {
      event.preventDefault();

      this.revealUid(link);

      // remove the click handler so default behavior works next time
      unlisten();
    });
  }

  private revealUid(link: HTMLElement) {
    const uid = atob(this.encodedUid);

    const parent = this.renderer.parentNode(link);
    const text = this.renderer.createText(uid);
    this.renderer.insertBefore(parent, text, link);
    this.renderer.removeChild(parent, link);
  }
}
