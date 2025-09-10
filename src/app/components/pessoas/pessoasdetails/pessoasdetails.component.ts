import { Component } from '@angular/core';
import { MdbFormsModule } from 'mdb-angular-ui-kit/forms';
import { Pessoa } from '../../../models/pessoa';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators, AbstractControl, ValidationErrors } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-pessoasdetails',
  standalone: true,
  imports: [MdbFormsModule, FormsModule, ReactiveFormsModule, CommonModule],
  templateUrl: './pessoasdetails.component.html',
  styleUrl: './pessoasdetails.component.scss'
})
export class PessoasdetailsComponent {

  pessoa: Pessoa = new Pessoa();

  constructor() {
  }

  salvar(){

  }

}
