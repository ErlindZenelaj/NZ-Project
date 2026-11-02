import {AfterViewInit, Component, ElementRef, NgZone, OnDestroy, Renderer2, ViewChild} from '@angular/core';
import Swiper from "swiper";
import {Autoplay, EffectFade, Keyboard} from 'swiper/modules';
import 'swiper/swiper-bundle.css';
import {LangChangeEvent, TranslateModule, TranslateService} from "@ngx-translate/core";

@Component({
  selector: 'app-slider',
  imports: [
    TranslateModule
  ],
  templateUrl: './slider.component.html',
  standalone: true,
  styleUrl: './slider.component.scss'
})
export class SliderComponent implements AfterViewInit, OnDestroy {
  @ViewChild('swiperContainer', {static: false}) swiperContainer!: ElementRef;
  @ViewChild('progressBar') progressBar!: ElementRef;
  swiper?: Swiper;
  selectedLanguage: string = '';


  constructor(public translateService: TranslateService, private renderer: Renderer2, private ngZone: NgZone) {
    this.translateService.onLangChange.subscribe((event: LangChangeEvent) => {
      this.selectedLanguage = event.lang.toUpperCase();
    });
    this.translateService.use('en');
  }


  ngAfterViewInit(): void {
    this.initSwiper();
    this.updateTotalSlidesNumber();
    this.updateCurrentSlideNumber();
  }

  ngOnDestroy(): void {
    this.swiper?.destroy(true, true);
  }

  initSwiper(): void {
    // Progress updates only change DOM styles, so they do not need Angular change detection.
    this.swiper = this.ngZone.runOutsideAngular(() => new Swiper(this.swiperContainer.nativeElement, {
      modules: [Autoplay, EffectFade, Keyboard],
      effect: "fade",
      loop: true,
      speed: 1000,
      slidesPerView: 1,
      spaceBetween: 0,
      grabCursor: true,
      keyboard: {
        enabled: true,
        onlyInViewport: true
      },
      watchOverflow: true,
      roundLengths: true,
      autoplay: {
        delay: 3000,
        disableOnInteraction: false
      },
      fadeEffect: {
        crossFade: true
      },
      on: {
        realIndexChange: () => this.updateCurrentSlideNumber(),
        autoplayTimeLeft: (_swiper, _timeLeft, progress) => this.updateProgressBar(1 - progress)
      }
    }));
  }

  updateProgressBar(progress: number): void {
    const progressBarElement = this.progressBar.nativeElement.querySelector('.progress-bar') as HTMLElement;
    if (progressBarElement) {
      this.renderer.setStyle(progressBarElement, 'width', `${Math.min(1, Math.max(0, progress)) * 100}%`);
    }
  }

  updateCurrentSlideNumber(): void {
    const currentSlideNumberElement = document.getElementById('current-slide-number');
    if (this.swiper && currentSlideNumberElement) {
      currentSlideNumberElement.textContent = String(this.swiper.realIndex + 1).padStart(2, '0');
    }
  }

  updateTotalSlidesNumber(): void {
    const totalSlideNumberElement = document.getElementById('total-slide-number');
    if (this.swiper && totalSlideNumberElement) {
      totalSlideNumberElement.textContent = String(this.swiper.slides.length).padStart(2, '0');
    }
  }

  scrollToContactForm(): void {
    const contactFormElement = document.getElementById('contact');
    if (contactFormElement) {
      window.scrollTo({
        top: contactFormElement.offsetTop,
        behavior: 'smooth'
      });
    } else {
      console.log('Contact form element not found.');
    }
  }

}
