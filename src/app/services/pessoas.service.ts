import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Pessoa } from '../models/pessoa';

@Injectable({
  providedIn: 'root'
})
export class PessoasService {

  http = inject(HttpClient);

  API = "http://localhost:8080/api/pessoas";

  constructor() { }

  findAll(): Observable<Pessoa[]> {
    return this.http.get<Pessoa[]>(this.API);
  }


  delete(id: number): Observable<String> {
    return this.http.delete<String>(`${this.API}/${id}`);
  }

  findByID(id: number): Observable<Pessoa> {
    return this.http.get<Pessoa>(`${this.API}/${id}`);
  }

  update(pessoa: Pessoa): Observable<Pessoa> {
    return this.http.put<Pessoa>(`${this.API}/${pessoa.id}`, pessoa);
  }

  create(pessoa: Pessoa): Observable<Pessoa> {
    return this.http.post<Pessoa>(this.API, pessoa);
  }
}
