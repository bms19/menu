import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MenuFilters } from '../../models/menu-item.model';

@Component({
  selector: 'app-menu-filters',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './menu-filters.html',
  styleUrls: ['./menu-filters.css']
})
export class MenuFiltersComponent {
  @Output() filtersChanged = new EventEmitter<MenuFilters>();

  // Filter properties
  typeFilter: string = '';
  textFilter: string = '';
  dateAfter: string = '';
  dateBefore: string = '';

  // Available meal types
  mealTypes = ['breakfast', 'lunch', 'dinner'];

  applyFilters() {
    const filters: MenuFilters = {};
    
    // Type filter
    if (this.typeFilter) {
      filters.type = this.typeFilter;
    }
    
    // Text filter (searches description)
    if (this.textFilter.trim()) {
      filters.description = this.textFilter.trim();
    }
    
    // Date filters
    if (this.dateAfter) {
      filters.dateAfter = this.dateAfter;
    }
    
    if (this.dateBefore) {
      filters.dateBefore = this.dateBefore;
    }

    console.log('Applying filters:', filters);
    this.filtersChanged.emit(filters);
  }

  clearFilters() {
    this.typeFilter = '';
    this.textFilter = '';
    this.dateAfter = '';
    this.dateBefore = '';
    
    console.log('Clearing all filters');
    this.filtersChanged.emit({});
  }
}
