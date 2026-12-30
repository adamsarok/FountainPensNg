import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { FountainPen } from '../../dtos/FountainPen';

@Injectable({
  providedIn: 'root'
})
export class PenService {
  private http = inject(HttpClient);


  getPens() {
    return this.http.get<FountainPen[]>('/api/fountain-pens/');
  }
  getPen(id: number) {
    return this.http.get<FountainPen>(`/api/fountain-pens/${id}`);
  }
  createPen(pen: FountainPen) {
    return this.http.post<FountainPen>('/api/fountain-pens/', pen);
  }
  updatePen(pen: FountainPen) {
    return this.http.put<FountainPen>(`/api/fountain-pens/${pen.id}`, pen);
  }
  deletePen(id: number) {
    return this.http.delete(`/api/fountain-pens/${id}`);
  }
  emptyPen(id: number) {
    return this.http.put<FountainPen>(`/api/fountain-pens/empty/${id}`, null);
  }
}
