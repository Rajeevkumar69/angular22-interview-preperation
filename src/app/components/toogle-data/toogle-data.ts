import { CommonModule } from '@angular/common';
import { Component, computed, signal } from '@angular/core';

@Component({
    imports: [CommonModule],
    selector: 'app-toogle-data',
    styleUrl: './toogle-data.scss',
    templateUrl: './toogle-data.html',
})
export class ToogleData {
    public count = signal<number>(0);

    public onClick() {
        this.count.update((val) => val + 1);
    }

    public showLabel = computed(() => this.count() % 2 == 0);
}