import { Component, Input, OnChanges, Output, EventEmitter, SimpleChanges } from '@angular/core';

import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { UserService } from '../../services/user.service';
import { User } from '../../models/user.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-user-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './user-form.component.html',
  styleUrl: './user-form.component.css'
})
export class UserFormComponent implements OnChanges {

  @Input() editUser: User | null = null;
  @Output() formSubmitted = new EventEmitter<void>();

  form: FormGroup;

  constructor(private fb: FormBuilder, private service: UserService) {
    this.form = this.fb.group({
      id: [null],
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      note: ['']
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['editUser'] && this.editUser) {
      this.form.patchValue(this.editUser);
    } else if (changes['editUser'] && this.editUser === null) {
      this.form.reset({ id: null, name: '', email: '', note: '' });
    }
  }

  submit() {
    if (this.form.invalid) return;

    const user: User = this.form.value;
    this.service.saveUser(user).subscribe(() => {
      alert(`User ${user.id ? 'updated' : 'created'} successfully`);
      this.reset();
      this.formSubmitted.emit();
    });
  }

  reset() {
    this.form.reset({ id: null, name: '', email: '', note: '' });
  }
}