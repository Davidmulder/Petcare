import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ServicosComponent } from './pages/servicos/servicos.component';
import { AgendarComponent } from './pages/agendar/agendar.component';
import { ConsultasComponent } from './pages/consultas/consultas.component';

const routes: Routes = [
  { path: '', redirectTo: 'servicos', pathMatch: 'full' },
  { path: 'servicos', component: ServicosComponent },
  { path: 'agendar', component: AgendarComponent },
  { path: 'consultas', component: ConsultasComponent },
  { path: '**', redirectTo: 'servicos' }  // pagina principal
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
