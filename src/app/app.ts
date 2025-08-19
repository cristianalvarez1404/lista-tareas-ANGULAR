import { Component, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';
import { TareasService } from './services/tareas.service';
import { CommonModule, NgForOf } from "@angular/common";

@Component({
  selector: 'app-root',
  standalone:true,
  imports: [CommonModule,FormsModule, NgForOf],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  // protected readonly title = signal('listaTareasApp');
  
  public listaTareas:string[] = [];
  public nuevaTarea:string = '';
  private _tareasService = inject(TareasService);

  constructor(){}

  ngOnInit(): void {
    this.listaTareas = this._tareasService.getTareas();
  }

  agregarTarea(){
    this._tareasService.agregarTareas(this.nuevaTarea);
    this.nuevaTarea = '';
    this.listaTareas = this._tareasService.getTareas();
  }

  eliminarTarea(index:number){
    this._tareasService.eliminarTarea(index);
    this.listaTareas = this._tareasService.getTareas()
  }
}
