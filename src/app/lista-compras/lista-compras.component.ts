import { NgClass } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ItemDeCompra } from './itemlista';



@Component({
  selector: 'app-lista-compras',
  imports: [FormsModule, NgClass],
  templateUrl: './lista-compras.component.html',
  styleUrl: './lista-compras.component.scss'
})
export class ListaComprasComponent {

  item = new ItemDeCompra;
  listaItens: ItemDeCompra[] = [];

  adicionarItem() {

    let itemAdicionado = new ItemDeCompra();
    itemAdicionado.nome = this.item.nome;
    itemAdicionado.comprado = this.item.comprado
    itemAdicionado.id = this.listaItens.length + 1;

    this.listaItens.push(itemAdicionado);

    this.item = new ItemDeCompra;
  }
}

