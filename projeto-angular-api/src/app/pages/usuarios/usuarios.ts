import { Component, inject, signal } from '@angular/core';
import { UsuarioService } from '../../service/usuario.service';
import { Usuario } from '../../models/usuario';

@Component({
  selector: 'app-usuarios',
  imports: [],
  templateUrl: './usuarios.html',
  styleUrl: './usuarios.css',
})
export class Usuarios {
  private clienteService = inject(UsuarioService);

  clientes = signal<Usuario[]>([]);
  
  ngOnInit(): void { this.clienteService.listar().subscribe({
    next: (dados) => this.clientes.set(dados),
    error: (error) => console.error('Erro ao listar usuários:', error)
  });
  }
}
