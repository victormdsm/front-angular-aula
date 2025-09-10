import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Pessoa } from '../../../models/pessoa';


@Component({
  selector: 'app-pessoaslist',
  imports: [RouterLink],
  templateUrl: './pessoaslist.component.html',
  styleUrl: './pessoaslist.component.scss'
})
export class PessoaslistComponent {

  lista: Pessoa[] = [];

  constructor() {
    const p1 = new Pessoa();
    p1.nome = "Victor";
    p1.cpf = "123.456.789-00";
    p1.dataNascimento = new Date(2000, 1, 1);
    p1.email = "victor@example.com";

    const p2 = new Pessoa();
    p2.nome = "Roberto";
    p2.cpf = "123.456.789-00";
    p2.dataNascimento = new Date(2000, 2, 1);
    p2.email = "roberto@example.com";

    const p3 = new Pessoa();
    p3.nome = "Jorge";
    p3.cpf = "123.456.789-00";
    p3.dataNascimento = new Date(2000, 3, 1);
    p3.email = "jorge@example.com";

    this.lista.push(p1);
    this.lista.push(p2);
    this.lista.push(p3);
  }
}
