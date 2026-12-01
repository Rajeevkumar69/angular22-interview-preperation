import { Component, output, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-search-bar',
  styleUrl: './search-bar.scss',
  templateUrl: './search-bar.html',
})
export class SearchBar {

  public searchText = signal('');

  public searchEvent = output<string>();

  public onSearch() {
    this.searchEvent.emit(this.searchText());
  }
}