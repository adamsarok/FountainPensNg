import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { InkedUpSuggestionDTO } from '../../dtos/InkedUpSuggestionDTO';

@Injectable({
  providedIn: 'root'
})
export class RandomsService {
  private http = inject(HttpClient);


  getRandoms(count: number): Observable<InkedUpSuggestionDTO[]> {
    return this.http.get<InkedUpSuggestionDTO[]>(`/api/randoms/${count}`);
  }
}
