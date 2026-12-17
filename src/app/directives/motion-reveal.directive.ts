import {
  Directive,
  ElementRef,
  Input,
  OnDestroy,
  afterNextRender,
  inject,
} from '@angular/core';
import { animate, inView } from 'motion';

@Directive({
  selector: '[appMotionReveal]',
  standalone: true,
})
export class MotionRevealDirective implements OnDestroy {
  private readonly el = inject(ElementRef<HTMLElement>);
  private stopInView?: VoidFunction;

  @Input() motionDelay = 0;
  @Input() motionY = 24;
  @Input() motionScale = 0.98;
  @Input() motionDuration = 0.55;

  constructor() {
    afterNextRender(() => {
      const node = this.el.nativeElement;
      const prefersReduced =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (prefersReduced || typeof IntersectionObserver === 'undefined') {
        node.style.opacity = '1';
        return;
      }

      node.style.opacity = '0';
      node.style.transform = `translateY(${this.motionY}px) scale(${this.motionScale})`;
      node.style.willChange = 'transform, opacity';

      this.stopInView = inView(
        node,
        () => {
          animate(
            node,
            {
              opacity: [0, 1],
              y: [this.motionY, 0],
              scale: [this.motionScale, 1],
            },
            {
              duration: this.motionDuration,
              delay: this.motionDelay,
              ease: [0.22, 1, 0.36, 1],
            }
          ).finished.then(() => {
            node.style.willChange = 'auto';
          });
        },
        { amount: 0.12 }
      );
    });
  }

  ngOnDestroy(): void {
    this.stopInView?.();
  }
}
