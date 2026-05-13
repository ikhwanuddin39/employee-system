import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '@env/environment';

type QueryParams = Record<string, string | number | boolean | null | undefined>;

@Injectable({
   providedIn: 'root',
})
export class ApiService {
   private baseUrl = environment.apiUrl;

   constructor(private http: HttpClient) { }

   private buildParams(params?: QueryParams): HttpParams {
      let httpParams = new HttpParams();

      if (!params) return httpParams;

      Object.entries(params).forEach(([key, value]) => {
         if (value !== null && value !== undefined && value !== '') {
            httpParams = httpParams.set(key, String(value));
         }
      });

      return httpParams;
   }

   get<T>(endpoint: string, params?: QueryParams): Observable<T> {
      return this.http.get<T>(`${this.baseUrl}${endpoint}`, {
         params: this.buildParams(params),
      });
   }

   post<T>(endpoint: string, body: unknown, params?: QueryParams): Observable<T> {
      return this.http.post<T>(`${this.baseUrl}${endpoint}`, body, {
         params: this.buildParams(params),
      });
   }

   put<T>(endpoint: string, body: unknown, params?: QueryParams): Observable<T> {
      return this.http.put<T>(`${this.baseUrl}${endpoint}`, body, {
         params: this.buildParams(params),
      });
   }

   delete<T>(endpoint: string, params?: QueryParams): Observable<T> {
      return this.http.delete<T>(`${this.baseUrl}${endpoint}`, {
         params: this.buildParams(params),
      });
   }
}