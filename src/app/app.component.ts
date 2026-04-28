import { Component, ViewChild } from '@angular/core';
import { UserListComponent } from './components/user-list/user-list.component';
import { UserFormComponent } from './components/user-form/user-form.component';
import { User } from './models/user.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [UserListComponent, UserFormComponent],
  template: `
    <h1>User Management</h1>
    <app-user-form [editUser]="selectedUser" (formSubmitted)="onFormSubmitted()"></app-user-form>
    <app-user-list #userList (edit)="onEditUser($event)"></app-user-list>
  `
})
export class AppComponent {
  @ViewChild('userList') userList!: UserListComponent;
  
  selectedUser: User | null = null;

  onEditUser(user: User) {
    this.selectedUser = user;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  onFormSubmitted() {
    this.selectedUser = null;
    this.userList.loadUsers();
  }
}