import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MdbFormsModule } from 'mdb-angular-ui-kit/forms';

@Component({
  selector: 'app-login',
  imports: [MdbFormsModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {

  email!: string;
  senha!: string;

  router = inject(Router);

  logar(){
    if(this.email === "root" && this.senha === "root"){
      this.router.navigate(['principal/pessoas']);
    } else {
      alert("Email ou Senha estao incorretos");
    }
  }
}
