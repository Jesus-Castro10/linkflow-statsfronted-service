import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-search-panel',
  templateUrl: './search-panel.component.html',
  styleUrls: ['./search-panel.component.scss'],
  standalone: false
})
export class SearchPanelComponent {
  @Output() search = new EventEmitter<string>();
  
  onSearch(value: string) {
    if (!value) return;
    
    let code = value.trim();
    // Extract code from URL if full URL is provided
    if (code.includes('/')) {
      const parts = code.split('/');
      code = parts[parts.length - 1];
    }
    
    this.search.emit(code);
  }
}
