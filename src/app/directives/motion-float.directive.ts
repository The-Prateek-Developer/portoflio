import {
  Directive,
  ElementRef,
  Input,
  OnDestroy,
  afterNextRender,
  inject,
} from '@angular/core';
import { animate } from 'motion';

@Directive({
  selector: '[appMotionFloat]',
  standalone: true,
})
export class MotionFloatDirective implements OnDestroy {
  private readonly el = inject(ElementRef<HTMLElement>);
  private animationControl?: ReturnType<typeof animate>;

  @Input() floatDistance = 7;
  @Input() floatDuration = 5.5;
  @Input() floatDelay = 0;

  constructor() {
    afterNextRender(() => {
      const prefersReduced =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (prefersReduced) {
        return;
      }

      const node = this.el.nativeElement;
      this.animationControl = animate(
        node,
        {
          y: [-this.floatDistance, this.floatDistance, -this.floatDistance],
        },
        {
          duration: this.floatDuration,
          delay: this.floatDelay,
          repeat: Infinity,
          ease: 'easeInOut',
        }
      );
    });
  }

  ngOnDestroy(): void {
    this.animationControl?.stop();
  }
}
