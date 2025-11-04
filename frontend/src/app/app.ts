import { Component } from '@angular/core';
import { MenuListComponent } from './components/menu-list/menu-list';
import { MenuFiltersComponent } from './components/menu-filters/menu-filters';
import { MenuFilters } from './models/menu-item.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [MenuListComponent, MenuFiltersComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent {
  currentFilters: MenuFilters = {};

  onFiltersChanged(filters: MenuFilters) {
    console.log('App received filter change:', filters);
    this.currentFilters = filters;
  }
}
