import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Servico {   // criar as categorias e tipo da busca no json
  id: number;
  nome: string;
  tipoPet: ('cao' | 'gato')[];
  categoria: 'higiene' | 'saude' | 'estetica';
  descricao: string;
  preco: number;
  duracaoMin: number;
  imagem: string;
}

@Injectable({ providedIn: 'root' })
export class ServicosService {
  private url = 'assets/data/servicos.json';

  constructor(private http: HttpClient) {}

  listar(): Observable<Servico[]> {
    return this.http.get<Servico[]>(this.url);
  }
}
