import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UsersService } from '../../services/users';
import {
  ChangeDetectorRef
} from '@angular/core';
import { Sidebar }
from '../../layout/sidebar/sidebar';
import { FormsModule } from '@angular/forms';

import { FilieresService }
from '../../services/filieres';
@Component({
  selector: 'app-users',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    Sidebar
  ],
  templateUrl: './users.html',
  styleUrl: './users.scss'
})
export class UsersComponent implements OnInit {
filieres: any[] = [];

filiere_id = '';
  users: any[] = [];
  first_name = '';
last_name = '';
email = '';
password = '';
role = 'STUDENT';
selectedUserId: number | null = null;


constructor(
  private usersService:
    UsersService,

  private filieresService:
    FilieresService,

  private cdr:
    ChangeDetectorRef
) {}

  ngOnInit(): void {
if (typeof window !== 'undefined') {
  console.log(
    'TOKEN = ',
    localStorage.getItem('token')
  );

}
this.loadFilieres();

  this.loadUsers();
}
loadFilieres() {

  this.filieresService
    .getFilieres()
    .subscribe({

      next: (res: any) => {

        console.log(
          'FILIERES',
          res
        );

        this.filieres = res;

      },

      error: (err) => {

        console.log(err);

      }

    });

}
  loadUsers() {

  this.usersService.getUsers().subscribe({
    next: (res: any) => {

      this.users = [...res];

      this.cdr.detectChanges();

    },

    error: (err: any) => {
      console.log(err);
    }
  });
}
 addUser() {

  if (
    this.role === 'STUDENT'
    &&
    !this.filiere_id
  ) {

    alert(
      'Please select a Filière'
    );

    return;

  }

  this.usersService
    .addUser({

      first_name:
        this.first_name,

      last_name:
        this.last_name,

      email:
        this.email,

      password:
        this.password,

      role:
        this.role,

     filiere_id:
      this.filiere_id

    })
    .subscribe({

      next: () => {

        this.loadUsers();

        this.first_name = '';

        this.last_name = '';

        this.email = '';

        this.password = '';

        this.role = 'STUDENT';


      },

      error: (err) => {

        console.log(err);

      }

    });

}
deleteUser(id: number) {

  this.usersService
    .deleteUser(id)
    .subscribe({

      next: () => {

        this.loadUsers();

      },

      error: (err) => {
        console.log(err);
      }

    });
}
selectUser(user: any) {

  this.selectedUserId = user.id;

  this.first_name = user.first_name;
  this.last_name = user.last_name;
  this.email = user.email;
  this.role = user.role;


}
cancelEdit() {

  this.selectedUserId = null;

  this.first_name = '';
  this.last_name = '';
  this.email = '';
  this.password = '';
  this.role = 'STUDENT';

}
updateUser() {

  if (!this.selectedUserId) {
    return;
  }

  this.usersService
    .updateUser(
      this.selectedUserId,
      {
        first_name: this.first_name,
        last_name: this.last_name,
        email: this.email,
        role: this.role
      }
    )
    .subscribe({

      next: () => {

        this.loadUsers();

        this.selectedUserId = null;

        this.first_name = '';
        this.last_name = '';
        this.email = '';
        this.password = '';
        this.role = 'STUDENT';

      },

      error: (err) => {
        console.log(err);
      }

    });
}
}