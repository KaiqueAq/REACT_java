import { Component, inject, signal } from '@angular/core';
import { Usuario } from '../../models/usuario';
import { UsuarioService } from '../../service/usuario.service';

@Component({
  selector: 'app-cadastrar',
  imports: [],
  templateUrl: './cadastrar.html',
  styleUrl: './cadastrar.css',
})
export class Cadastrar {
   private usuarioService = inject(UsuarioService);

   // campos do formulário ligados aos inputs do template
   nome = signal('');
   email = signal('');
   telefone = signal('');

   // mensagem de retorno do cadastro
   mensagem = signal('');
   erro = signal(false);

   // função para cadastrar o usuário
   cadastrar() {
      const usuario: Usuario = {
        nome: this.nome(),
        email: this.email(),
        telefone: this.telefone(),
      };

      this.usuarioService.cadastrar(usuario).subscribe({
      next: () => {
        this.nome.set('');
        this.email.set('');
        this.telefone.set('');
        this.mensagem.set('Usuário cadastrado com sucesso!');
        this.erro.set(false);
      },
      error: (error) => {
        console.error('Erro ao cadastrar usuário:', error);
        this.mensagem.set('Não foi possível cadastrar o usuário.');
        this.erro.set(true);
      }
      });
   }
}
