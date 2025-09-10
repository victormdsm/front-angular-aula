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

  form: FormGroup;

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      nome: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      dataNascimento: ['', Validators.required],
      cpf: ['', [Validators.required, this.cpfValidator]]
    });
  }

  cpfValidator(control: AbstractControl): ValidationErrors | null {
    const cpf = control.value?.replace(/\D/g, '');
    if (!cpf || cpf.length !== 11) return { cpfInvalido: true };
    if (/^(\d)\1+$/.test(cpf)) return { cpfInvalido: true };

    let soma = 0;
    for (let i = 0; i < 9; i++) soma += parseInt(cpf.charAt(i)) * (10 - i);
    let resto = (soma * 10) % 11;
    if (resto === 10 || resto === 11) resto = 0;
    if (resto !== parseInt(cpf.charAt(9))) return { cpfInvalido: true };

    soma = 0;
    for (let i = 0; i < 10; i++) soma += parseInt(cpf.charAt(i)) * (11 - i);
    resto = (soma * 10) % 11;
    if (resto === 10 || resto === 11) resto = 0;
    if (resto !== parseInt(cpf.charAt(10))) return { cpfInvalido: true };

    return null;
  }

  salvar() {
    if (this.form.valid) {
      const dados = { ...this.form.value };
      dados.dataNascimento = new Date(dados.dataNascimento);
      const yyyy = dados.dataNascimento.getFullYear();
      const mm = String(dados.dataNascimento.getMonth() + 1).padStart(2, '0');
      const dd = String(dados.dataNascimento.getDate()).padStart(2, '0');
      dados.dataNascimento = `${yyyy}-${mm}-${dd}`;


      console.log('Dados salvos:', dados);
    }
  }
}
