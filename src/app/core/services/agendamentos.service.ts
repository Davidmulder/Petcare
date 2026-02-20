import { Injectable } from '@angular/core';
export type TipoPet = 'cao' | 'gato';
export type StatusAgendamento = 'agendado' | 'concluido' | 'cancelado';

export interface Agendamento {
  id: string;
  criadoEm: string;         // ISO
  servicoId: number;
  servicoNome: string;
  petNome: string;
  tipoPet: TipoPet;
  tutorNome: string;
  telefone: string;
  dataHora: string;         // ISO
  observacoes?: string;
  status: StatusAgendamento;
}

@Injectable({ providedIn: 'root' })
export class AgendamentosService {
  private key = 'petcare_agendamentos_v1';

  listar(): Agendamento[] {
    return this.ler();
  }
 salvar(novo: Omit<Agendamento, 'id' | 'criadoEm' | 'status'>): Agendamento {
    const lista = this.ler();

    const agendamento: Agendamento = {
      ...novo,
      id: crypto?.randomUUID ? crypto.randomUUID() : String(Date.now()),
      criadoEm: new Date().toISOString(),
      status: 'agendado'
    };

    lista.unshift(agendamento);
    this.gravar(lista);
    return agendamento;
  }

  cancelar(id: string): void {
    const lista = this.ler().map(a => a.id === id ? { ...a, status: 'cancelado' as const } : a);
    this.gravar(lista);
  }

  private ler(): Agendamento[] {
    const raw = localStorage.getItem(this.key);
    try {
      return raw ? (JSON.parse(raw) as Agendamento[]) : [];
    } catch {
      return [];
    }
  }

  private gravar(lista: Agendamento[]): void {
    localStorage.setItem(this.key, JSON.stringify(lista));
  }
}
