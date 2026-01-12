import { Component, OnInit, OnDestroy, ElementRef, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hero.html',
  styles: [`
    .cursor-blink {
      animation: blink 1s step-end infinite;
    }
    @keyframes blink {
      0%, 100% { opacity: 1; }
      80% { opacity: 0; }
    }
  `]
})
export class HeroComponent implements AfterViewInit, OnDestroy {
  fullText = "Hello world...";
  displayText = "";
  typingSpeed = 400;
  timer: any;
  observer: IntersectionObserver | undefined;

  @ViewChild('heroSection') heroSection!: ElementRef;

  ngAfterViewInit() {
    this.observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          this.resetAndType();
        }
      });
    }, { threshold: 0.5 });

    if (this.heroSection) {
      this.observer.observe(this.heroSection.nativeElement);
    }
  }

  ngOnDestroy() {
    if (this.timer) clearTimeout(this.timer);
    if (this.observer) this.observer.disconnect();
  }

  resetAndType() {
    if (this.timer) clearTimeout(this.timer);
    this.displayText = "";
    this.typeText();
  }

  typeText() {
    let index = 0;
    const type = () => {
      if (index < this.fullText.length) {
        this.displayText += this.fullText.charAt(index);
        const element = document.querySelector('.typewriter-text');
        if (element) element.textContent = this.displayText;
        index++;
        this.timer = setTimeout(type, this.typingSpeed);
      }
    };
    type();
  }
}