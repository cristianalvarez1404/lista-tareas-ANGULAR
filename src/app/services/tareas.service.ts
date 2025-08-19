import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class TareasService {
  
  private localStorageKey = 'listaTareas';
  public tareas:string[] = [];

  constructor(){}

  public getTareas(): string[] {
    const data = localStorage.getItem(this.localStorageKey);
    return data ? JSON.parse(data) : [];
  }

  public agregarTareas(tarea:string):void{
    const tareas = this.getTareas();
    tareas.push(tarea);
    localStorage.setItem(this.localStorageKey,JSON.stringify(tareas));
  }

  public eliminarTarea(index:number):void{
    const tareas = this.getTareas();
    tareas.slice(index,1);
    localStorage.setItem(this.localStorageKey,JSON.stringify(tareas));
  }

}
