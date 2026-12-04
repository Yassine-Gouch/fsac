import {
  Component,
  OnInit
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ChangeDetectorRef } from '@angular/core';
import { Sidebar } from '../../layout/sidebar/sidebar';

import { FilieresService }
from '../../services/filieres';

import { ModulesService }
from '../../services/modules';

import { FiliereModulesService }
from '../../services/filiere-modules.service';

@Component({
  selector: 'app-filiere-modules',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    Sidebar
  ],
  templateUrl: './filiere-modules.html',
  styleUrl: './filiere-modules.scss'
})
export class FiliereModules
implements OnInit {

  filieres: any[] = [];

  modules: any[] = [];

  assignments: any[] = [];

  filiere_id = '';

  module_id = '';

  constructor(
    private filieresService: FilieresService,
    private modulesService: ModulesService,
    private filiereModulesService:
      FiliereModulesService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {

    this.loadFilieres();

    this.loadModules();

    this.loadAssignments();

  }

  loadFilieres() {

    this.filieresService
      .getFilieres()
      .subscribe((res: any) => {

        this.filieres = [...res];

      });

  }

  loadModules() {

    this.modulesService
      .getModules()
      .subscribe((res: any) => {

        this.modules = [...res];

      });

  }

  loadAssignments() {

    this.filiereModulesService
      .getAssignments()
      .subscribe((res: any) => {

        this.assignments = [...res];

        this.cdr.detectChanges();

      });

  }

  addAssignment() {

    this.filiereModulesService
      .addAssignment({

        filiere_id:
          this.filiere_id,

        module_id:
          this.module_id

      })
      .subscribe({

        next: () => {

          this.loadAssignments();

          this.filiere_id = '';

          this.module_id = '';

        }

      });

  }

  deleteAssignment(id: number) {

    this.filiereModulesService
      .deleteAssignment(id)
      .subscribe({

        next: () => {

          this.loadAssignments();

        }

      });

  }

}