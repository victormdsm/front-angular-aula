import { Component, inject } from '@angular/core';
import { MdbFormsModule } from 'mdb-angular-ui-kit/forms';
import { Pessoa } from '../../../models/pessoa';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators, AbstractControl, ValidationErrors } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { PessoasService } from '../../../services/pessoas.service';

@Component({
  selector: 'app-pessoasdetails',
  standalone: true,
  imports: [MdbFormsModule, FormsModule, ReactiveFormsModule, CommonModule,],
  templateUrl: './pessoasdetails.component.html',
  styleUrl: './pessoasdetails.component.scss'
})
export class PessoasdetailsComponent {

  pessoaId!: number;
  route = inject(ActivatedRoute);
  pessoa: Pessoa = new Pessoa();
  pessoasService = inject(PessoasService);

  constructor() {
  }

  ngOnInit(): void {
    this.pessoaId = Number(this.route.snapshot.paramMap.get('id'));
    
    if (this.pessoaId) {
      this.pessoasService.findByID(this.pessoaId).subscribe({
          next: pessoa => {
            if (pessoa.dataNascimento) {
              pessoa.dataNascimento = new Date(pessoa.dataNascimento).toISOString().substring(0, 10); 
            }
            this.pessoa = pessoa;
          }
      });
    }
  }

  

  salvar() {
    
      if (this.pessoa.id > 0) {
        this.pessoasService.update(this.pessoa).subscribe({
          next: updatedPessoa => {
            alert('Pessoa atualizada com sucesso!');
            this.pessoa = updatedPessoa;
          }, error: err => {
            alert('Erro ao atualizar pessoa: ' + err.message);
          }
        });
      }
      else {
        this.pessoasService.create(this.pessoa).subscribe({
          next: createdPessoa => {
            alert('Pessoa criada com sucesso!');
            this.pessoa = createdPessoa;
          }, error: err => {
            alert('Erro ao criar pessoa: ' + err.message);
          }
        });
      }
  }
}
