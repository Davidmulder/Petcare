import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http'; // pega para ler json com api
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { ServicosComponent } from './pages/servicos/servicos.component';
import { AgendarComponent } from './pages/agendar/agendar.component';
import { ConsultasComponent } from './pages/consultas/consultas.component';
import { FormsModule } from '@angular/forms';
import { HeaderComponent } from './shared/components/header/header.component';
import { FooterComponent } from './shared/components/footer/footer.component';
import { ReactiveFormsModule } from '@angular/forms'; // para grava localmente os dados da agenda

@NgModule({
  declarations: [
    AppComponent,
    ServicosComponent,
    AgendarComponent,
    ConsultasComponent,
    HeaderComponent,    
    FooterComponent
  ],
  imports: [
    BrowserModule,
    HttpClientModule,
    ReactiveFormsModule,
    FormsModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
