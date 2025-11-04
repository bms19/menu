import { Component, Input, OnInit, OnChanges, SimpleChanges, ChangeDetectorRef, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MenuService } from '../../services/menu';
import { MenuItem, MenuFilters } from '../../models/menu-item.model';

@Component({
  selector: 'app-menu-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './menu-list.html',
  styleUrls: ['./menu-list.css']
})
export class MenuListComponent implements OnInit, OnChanges {
  @Input() filters: MenuFilters = {};
  
  menuItems: MenuItem[] = [];
  
  loading = false;
  error: string | null = null;
  private cdr = inject(ChangeDetectorRef);

  constructor(private menuService: MenuService) {}

  ngOnInit() {
    this.loadMenuItems();
  }

  ngOnChanges(changes: SimpleChanges) {
    // Reload menu items when filters input changes
    if (changes['filters'] && !changes['filters'].firstChange) {
      console.log('Filters changed, reloading menu items');
      this.loadMenuItems();
    }
  }

  loadMenuItems() {
    this.loading = true;
    this.error = null;
    this.cdr.detectChanges();

    console.log('Making API call with filters:', this.filters);

    this.menuService.getMenuItems(this.filters).subscribe({
      next: (items) => {
        console.log('Successfully loaded menu items:', items.length);
        this.menuItems = items || [];
        this.loading = false;
        this.error = null;
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Error loading menu items:', error);
        this.error = 'Failed to load menu items. Please try again.';
        this.menuItems = [];
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  onFilterChange(newFilters: MenuFilters) {
    console.log('Filter change received:', newFilters);
    this.filters = newFilters;
    this.loadMenuItems();
  }
}
