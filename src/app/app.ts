import { Component, signal, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { UserService } from './services/user.service';

@Component({
  selector: 'app-root',
  imports: [FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('user-management-ui');
  protected userService = inject(UserService);
  protected currentUser: { id?: number; name: string; email: string; note: string } = this.resetUser();

  constructor() {
    this.loadUsers();
  }

  loadUsers() {
    this.userService.getUsers().subscribe({
      next: (users) => this.userService.users.set(users),
      error: (err) => console.error('Failed to load users', err)
    });
  }

  resetUser() {
    return { name: '', email: '', note: '' };
  }

  editUser(user: { id?: number; name: string; email: string; note: string }) {
    this.currentUser = { ...user };
  }

  deleteUser(id: number) {
    this.userService.deleteUser(id).subscribe({
      next: () => this.loadUsers(),
      error: (err) => console.error('Failed to delete user', err)
    });
  }

  submit() {
    this.userService.saveUser(this.currentUser).subscribe({
      next: () => {
        this.loadUsers();
        this.currentUser = this.resetUser();
      },
      error: (err) => console.error('Failed to save user', err)
    });
  }
}
