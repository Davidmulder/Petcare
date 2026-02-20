import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ServicosService, Servico } from '../../core/services/servicos.service';
import { AgendamentosService, TipoPet } from '../../core/services/agendamentos.service';

@Component({
  selector: 'app-agendar',
  templateUrl: './agendar.component.html',
  styleUrls: ['./agendar.component.css']
})
export class AgendarComponent implements OnInit {
 servicos: Servico[] = [];
  enviado = false;

  form = this.fb.group({
    tipoPet: this.fb.control<TipoPet>('cao', { nonNullable: true, validators: [Validators.required] }),
    servicoId: this.fb.control<number | null>(null, { validators: [Validators.required] }),
    petNome: this.fb.control('', { nonNullable: true, validators: [Validators.required, Validators.minLength(2)] }),
    tutorNome: this.fb.control('', { nonNullable: true, validators: [Validators.required, Validators.minLength(2)] }),
    telefone: this.fb.control('', { nonNullable: true, validators: [Validators.required, Validators.minLength(8)] }),
    data: this.fb.control('', { nonNullable: true, validators: [Validators.required] }),   // yyyy-mm-dd
    hora: this.fb.control('', { nonNullable: true, validators: [Validators.required] }),   // HH:mm
    observacoes: this.fb.control('')
  });

  constructor(
    private fb: FormBuilder,
    private servicosService: ServicosService,
    private agendamentosService: AgendamentosService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.servicosService.listar().subscribe(data => {
      this.servicos = data;
      // opcional: selecionar o 1º serviço automaticamente
      if (this.servicos.length && !this.form.value.servicoId) {
        this.form.patchValue({ servicoId: this.servicos[0].id });
      }
    });
  }

  get servicosFiltrados(): Servico[] {
    const tipoPet = this.form.value.tipoPet;
    if (!tipoPet) return this.servicos;
    return this.servicos.filter(s => s.tipoPet.includes(tipoPet));
  }

  get servicoSelecionado(): Servico | undefined {
    const id = this.form.value.servicoId ?? undefined;
    return this.servicos.find(s => s.id === id);
  }

  agendar(): void {
    this.enviado = true;
    if (this.form.invalid) return;

    const v = this.form.getRawValue();
    const dataHoraISO = new Date(`${v.data}T${v.hora}:00`).toISOString();

    const servico = this.servicoSelecionado;
    if (!servico) return;

    this.agendamentosService.salvar({
      servicoId: servico.id,
      servicoNome: servico.nome,
      petNome: v.petNome,
      tipoPet: v.tipoPet,
      tutorNome: v.tutorNome,
      telefone: v.telefone,
      dataHora: dataHoraISO,
      observacoes: v.observacoes || ''
    });

    this.router.navigate(['/consultas']);  // navega para consultas agendadas
  }
}
