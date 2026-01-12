import { Component, OnInit, ElementRef, AfterViewInit, NgZone, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../../services/data.service';
import { JourneyEntry } from '../../models/journey.model';

@Component({
    selector: 'app-journey',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './journey.html'
})
export class JourneyComponent implements OnInit, AfterViewInit {
    journey: JourneyEntry[] = [];
    isVisible: boolean[] = [];
    showHighlights: boolean[] = [];
    typedText: string[] = [];
    isTyping: boolean[] = [];
    private inViewItems = new Set<number>();
    private typingQueue: number[] = [];
    private isProcessingQueue = false;

    constructor(
        private dataService: DataService,
        private el: ElementRef,
        private ngZone: NgZone,
        private cdr: ChangeDetectorRef
    ) { }

    ngOnInit(): void {
        this.journey = this.dataService.getJourney();
        this.isVisible = new Array(this.journey.length).fill(false);
        this.showHighlights = new Array(this.journey.length).fill(false);
        this.typedText = new Array(this.journey.length).fill('');
        this.isTyping = new Array(this.journey.length).fill(false);
    }

    ngAfterViewInit(): void {
        const options = {
            root: null,
            threshold: 0, // Trigger as soon as any part enters the center band
            rootMargin: '-45% 0px -45% 0px' // Focus strictly on the middle 10% of the viewport
        };

        const observer = new IntersectionObserver((entries) => {
            this.ngZone.run(() => {
                entries.forEach(entry => {
                    const index = parseInt(entry.target.getAttribute('id')?.split('-')[2] || '0');

                    if (entry.isIntersecting) {
                        this.inViewItems.add(index);
                        if (!this.isVisible[index]) {
                            this.addToQueue(index);
                        }
                    } else {
                        this.inViewItems.delete(index);
                        this.resetItem(index);
                    }
                });
                this.cdr.detectChanges();
            });
        }, options);

        this.journey.forEach((item, i) => {
            const element = document.getElementById(`journey-item-${i}`);
            if (element) observer.observe(element);
        });
    }

    private resetItem(index: number): void {
        this.isVisible[index] = false;
        this.showHighlights[index] = false;
        this.typedText[index] = '';
        this.isTyping[index] = false;
        this.typingQueue = this.typingQueue.filter(i => i !== index);
    }

    private addToQueue(index: number): void {
        if (!this.isVisible[index] && !this.typingQueue.includes(index)) {
            this.typingQueue.push(index);
            // We don't sort here anymore - we want discovery order for a natural scroll feel
            this.processQueue().catch(() => this.isProcessingQueue = false);
        }
    }

    private async processQueue(): Promise<void> {
        if (this.isProcessingQueue || this.typingQueue.length === 0) return;

        this.isProcessingQueue = true;

        try {
            while (this.typingQueue.length > 0) {
                const index = this.typingQueue.shift()!;

                // If it left the center focal point while waiting in queue, skip it
                if (!this.inViewItems.has(index)) continue;

                // Ensure all or most other cards are hidden to maintain single focus
                // This is a safety check for "No two cards should load at the same time"
                this.ngZone.run(() => {
                    this.isVisible[index] = true;
                    this.cdr.detectChanges();
                });

                await this.startTyping(index, 15); // Fast, smooth center-typing
            }
        } finally {
            this.isProcessingQueue = false;
        }
    }

    private startTyping(index: number, speed: number): Promise<void> {
        return new Promise((resolve) => {
            const fullText = this.journey[index].description;
            let currentText = '';
            let charIndex = 0;

            this.ngZone.run(() => {
                this.isTyping[index] = true;
                this.cdr.detectChanges();
            });

            const type = () => {
                // Halt instantly if the card leaves the center focal point
                if (!this.inViewItems.has(index)) {
                    this.ngZone.run(() => {
                        this.isTyping[index] = false;
                        this.cdr.detectChanges();
                    });
                    resolve();
                    return;
                }

                if (charIndex < fullText.length) {
                    this.ngZone.run(() => {
                        currentText += fullText[charIndex];
                        this.typedText[index] = currentText;
                        charIndex++;
                        this.cdr.detectChanges();
                    });
                    setTimeout(type, speed);
                } else {
                    this.ngZone.run(() => {
                        this.isTyping[index] = false;
                        this.showHighlights[index] = true;
                        this.cdr.detectChanges();
                    });
                    resolve();
                }
            };

            type();
        });
    }
}
