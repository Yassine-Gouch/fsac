import {
  Component,
  OnInit
} from '@angular/core';
import { Sidebar } from '../../layout/sidebar/sidebar';

import { CommonModule } from '@angular/common';

import { FormsModule } from '@angular/forms';

import { ChangeDetectorRef } from '@angular/core';

import { ModulesService }
from '../../services/modules';

@Component({
  selector: 'app-modules',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    Sidebar
  ],
  templateUrl: './modules.html',
  styleUrl: './modules.scss'
})
export class Modules
implements OnInit {

  modules: any[] = [];

  name = '';

  selectedModuleId: number | null = null;

  constructor(
    private modulesService: ModulesService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {

    this.loadModules();

  }

  loadModules() {

    this.modulesService
      .getModules()
      .subscribe({

        next: (res: any) => {

          this.modules = [...res];

          this.cdr.detectChanges();

        },

        error: (err: any) => {

          console.log(err);

        }

      });

  }

  addModule() {

    this.modulesService
      .addModule({
        name: this.name
      })
      .subscribe({

        next: () => {

          this.loadModules();

          this.name = '';

        },

        error: (err) => {

          console.log(err);

        }

      });

  }

  selectModule(module: any) {

    this.selectedModuleId =
      module.id;

    this.name =
      module.name;

  }

  updateModule() {

    if (!this.selectedModuleId) {
      return;
    }

    this.modulesService
      .updateModule(
        this.selectedModuleId,
        {
          name: this.name
        }
      )
      .subscribe({

        next: () => {

          this.loadModules();

          this.selectedModuleId =
            null;

          this.name = '';

        },

        error: (err) => {

          console.log(err);

        }

      });

  }

  deleteModule(id: number) {

    this.modulesService
      .deleteModule(id)
      .subscribe({

        next: () => {

          this.loadModules();

        },

        error: (err) => {

          console.log(err);

        }

      });

  }

  cancelEdit() {

    this.selectedModuleId =
      null;

    this.name = '';

  }

}