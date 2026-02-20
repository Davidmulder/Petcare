import { Component, OnInit } from '@angular/core';
import { ServicosService, Servico } from '../../core/services/servicos.service';  // pega serviço da api

@Component({
  selector: 'app-servicos',
  templateUrl: './servicos.component.html',
  styleUrls: ['./servicos.component.css']
})
export class ServicosComponent implements OnInit {
  servicos: Servico[] = [];
  filtroPet: 'todos' | 'cao' | 'gato' = 'todos';
  busca = '';


  constructor(private servicosService: ServicosService) { }

  ngOnInit(): void {
    this.servicosService.listar().subscribe(data => this.servicos = data);
  }

  get servicosFiltrados(): Servico[] {  // lista os servico da json
    return this.servicos
      .filter(s => this.filtroPet === 'todos' ? true : s.tipoPet.includes(this.filtroPet))
      .filter(s => (s.nome + ' ' + s.descricao).toLowerCase().includes(this.busca.toLowerCase()));
  }

}
