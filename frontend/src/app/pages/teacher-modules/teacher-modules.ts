import {
  Component,
  OnInit
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ChangeDetectorRef } from '@angular/core';
import { Sidebar } from '../../layout/sidebar/sidebar';

import { UsersService }
from '../../services/users';

import { ModulesService }
from '../../services/modules';

import { FilieresService }
from '../../services/filieres';

import { TeacherAssignmentsService }
from '../../services/teacher-modules.ts';

@Component({
  selector: 'app-teacher-modules',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    Sidebar
  ],
  templateUrl: './teacher-modules.html',
  styleUrl: './teacher-modules.scss'
})
export class TeacherModules
implements OnInit {

  teachers: any[] = [];

  modules: any[] = [];

  filieres: any[] = [];

  assignments: any[] = [];

  teacher_id = '';

  module_id = '';

  filiere_id = '';

  constructor(
    private usersService: UsersService,
    private modulesService: ModulesService,
    private filieresService: FilieresService,
    private teacherModulesService:
      TeacherAssignmentsService,
    private cdr: ChangeDetectorRef
  ) {}

ngOnInit(): void {

  this.loadTeachers();

  this.loadFilieres();

  this.loadAssignments();

}

  loadTeachers() {

    this.usersService
      .getUsers()
      .subscribe((res: any) => {

        this.teachers =
          res.filter(
            (u: any) =>
              u.role === 'TEACHER'
          );

      });

  }

  loadModules() {

    this.modulesService
      .getModules()
      .subscribe((res: any) => {

        this.modules = res;

      });

  }

  loadFilieres() {

    this.filieresService
      .getFilieres()
      .subscribe((res: any) => {

        this.filieres = res;

      });

  }
onFiliereChange() {

  if (!this.filiere_id) {

    this.modules = [];

    return;

  }

  this.teacherModulesService
    .getModulesByFiliere(
      Number(this.filiere_id)
    )
    .subscribe({

      next: (res: any) => {

        this.modules = res;

      },

      error: (err) => {

        console.log(err);

      }

    });

}
  loadAssignments() {

    this.teacherModulesService
      .getAssignments()
      .subscribe((res: any) => {

        this.assignments = res;

        this.cdr.detectChanges();

      });

  }

  addTeacherModule() {

    this.teacherModulesService
      .addAssignment({

        teacher_id:
          this.teacher_id,

        filiere_id:
          this.filiere_id,

        module_id:
          this.module_id

      })
      .subscribe({

        next: () => {

          this.loadAssignments();

          this.teacher_id = '';
          this.filiere_id = '';
          this.module_id = '';

        },

        error: (err) => {

          console.log(err);

        }

      });

  }

  deleteTeacherModule(id: number) {

    this.teacherModulesService
      .deleteAssignment(id)
      .subscribe({

        next: () => {

          this.loadAssignments();

        },

        error: (err) => {

          console.log(err);

        }

      });

  }

}