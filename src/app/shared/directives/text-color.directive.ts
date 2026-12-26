import { Directive, ElementRef, HostListener, inject } from '@angular/core';

@Directive({
    selector: '[toogleColor]',
})
export class TextColorDirective {

    private el = inject(ElementRef);

    @HostListener('mouseenter') onMouseEnter() {
        this.el.nativeElement.style.color = 'red';
    }

    @HostListener('mouseleave') onMouseLeave() {
        this.el.nativeElement.style.color = '';
    }
}