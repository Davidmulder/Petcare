import { Component, OnInit } from '@angular/core';
import { AgendamentosService, Agendamento } from '../../core/services/agendamentos.service';

type FiltroStatus = 'todos' | 'agendado' | 'concluido' | 'cancelado';
@Component({
  selector: 'app-consultas',
  templateUrl: './consultas.component.html',
  styleUrls: ['./consultas.component.css']
})
export class ConsultasComponent implements OnInit {
  agendamentos: Agendamento[] = [];
  filtro: FiltroStatus = 'todos';

  constructor(private agendamentosService: AgendamentosService) {}

  ngOnInit(): void { // carrega ao inicia a pagina
    this.carregar();
  }

  carregar(): void {  // lista os agendamentos
    this.agendamentos = this.agendamentosService.listar();
  }

  get filtrados(): Agendamento[] {
    if (this.filtro === 'todos') return this.agendamentos;
    return this.agendamentos.filter(a => a.status === this.filtro);
  }

  cancelar(id: string): void {
    const ok = confirm('Deseja cancelar este agendamento?');
    if (!ok) return;

    this.agendamentosService.cancelar(id);
    this.carregar();
  }

  dataHoraLocal(iso: string): string {  // formata data
    try {
      const d = new Date(iso);
      return d.toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' });
    } catch {
      return iso;
    }
  }

}
