import { Component,OnInit } from '@angular/core';

@Component({
  selector: 'app-cartas',
  standalone: false,
  templateUrl: './cartas.html',
  styleUrl: './cartas.css'
})

export class Cartas implements OnInit {

  fichas: string[] = ['🐩','🦓','🐸','🐨','🐯','🐭','🐰','🐘'];
  cartas: any[] = [];
  cartasSeleccionadas: any[] = [];
  intentos = 0;
  ganaste = false;

  //Inicializacion del Juego
  ngOnInit() {
    this.newGame();
  }

  newGame() {
    this.ganaste = false;
    this.intentos = 0;

    // sara aqui se duplican y revuelven las cartas
    this.cartas = [...this.fichas, ...this.fichas]
      .map(simbolo => ({ simbolo, volteada: false, emparejada: false }))
      .sort(() => Math.random() - 0.5);
  }

  clickCarta(carta: any) {
    //Si se cumple alguna de estas condiciones solo retorna
    if (carta.volteada || carta.emparejada || this.cartasSeleccionadas.length === 2) 
    return;

    carta.volteada = true;
    this.cartasSeleccionadas.push(carta);

    if (this.cartasSeleccionadas.length === 2) {
      this.intentos++;
      //Se dividen los dos objetos uno para c1 y el otro a c2
      const [c1, c2] = this.cartasSeleccionadas;

      if (c1.simbolo === c2.simbolo) {
        c1.emparejada = true;
        c2.emparejada = true;
        //Se limpia el arreglo
        this.cartasSeleccionadas = [];
        //verifica que todos los elementos del arreglo cumplen una condicion
        if (this.cartas.every(c => c.emparejada)) this.ganaste = true;
      } else {
        setTimeout(() => {
          c1.volteada = false;
          c2.volteada = false;
          this.cartasSeleccionadas = [];
        }, 800);
      }
    }
  }

}


