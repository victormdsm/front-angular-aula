import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Pessoa } from '../../../models/pessoa';
import { PessoasService } from '../../../services/pessoas.service';


@Component({
  selector: 'app-pessoaslist',
  imports: [RouterLink],
  templateUrl: './pessoaslist.component.html',
  styleUrl: './pessoaslist.component.scss'
})
export class PessoaslistComponent {

  lista: Pessoa[] = [];

  pessoasService = inject(PessoasService);

  constructor() {
    this.findAll();
  }

  findAll() { 
    this.pessoasService.findAll().subscribe({
      next: lista => {
        this.lista = lista;
      }, error : err =>{
        alert('Erro ao buscar pessoas: ' + err.message);
      }
    });
  }

    deletar(id: number) {
      if (confirm('Tem certeza que deseja deletar essa pessoa?')) {
        this.pessoasService.delete(id).subscribe({
          next: () => {
            alert('Pessoa deletada com sucesso!');
            this.findAll();
          } , error: err => {
            alert('Erro ao deletar pessoa: ' + err.message);
          }
        });
     }
    }
}
