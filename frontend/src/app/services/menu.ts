import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { MenuItem, MenuFilters } from '../models/menu-item.model';

@Injectable({
  providedIn: 'root'
})
export class MenuService {
  private apiUrl = 'http://localhost:3001/api/menu';

  constructor(private http: HttpClient) {}

  getMenuItems(filters: MenuFilters = {}): Observable<MenuItem[]> {
    let params = new HttpParams();
    
    if (filters.type) {
      params = params.set('type', filters.type);
    }
    
    if (filters.description) {
      params = params.set('description', filters.description);
    }
    
    if (filters.dateAfter) {
      params = params.set('dateAfter', filters.dateAfter);
    }
    
    if (filters.dateBefore) {
      params = params.set('dateBefore', filters.dateBefore);
    }
    
    // Only add sortBy if it exists
    if (filters.sortBy) {
      params = params.set('sortBy', filters.sortBy);
    }

    return this.http.get<MenuItem[]>(this.apiUrl, { 
      params
    });
  }

  getMenuItem(id: string): Observable<MenuItem> {
    return this.http.get<MenuItem>(`${this.apiUrl}/${id}`);
  }

  createMenuItem(item: MenuItem): Observable<MenuItem> {
    return this.http.post<MenuItem>(this.apiUrl, item);
  }

  updateMenuItem(id: string, item: MenuItem): Observable<MenuItem> {
    return this.http.put<MenuItem>(`${this.apiUrl}/${id}`, item);
  }

  deleteMenuItem(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

  incrementOrderCount(id: string): Observable<MenuItem> {
    return this.http.post<MenuItem>(`${this.apiUrl}/${id}/order`, {});
  }
}
