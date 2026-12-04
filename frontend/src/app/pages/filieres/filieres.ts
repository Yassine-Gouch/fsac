import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FilieresService } from '../../services/filieres';
import {
  Component,
  OnInit,
  inject,
  PLATFORM_ID
} from '@angular/core';
import { ChangeDetectorRef } from '@angular/core';
import { Sidebar } from '../../layout/sidebar/sidebar';

import { isPlatformBrowser } from '@angular/common';
@Component({
  selector: 'app-filieres',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    Sidebar
  ],
  templateUrl: './filieres.html',
  styleUrl: './filieres.scss'
})
export class Filieres implements OnInit {

  filieres: any[] = [];
  name = '';

selectedFiliereId: number | null = null;
private platformId = inject(PLATFORM_ID);
  constructor(
  private filieresService: FilieresService,
  private cdr: ChangeDetectorRef
)  {}

 ngOnInit(): void {

  if (isPlatformBrowser(this.platformId)) {
    this.loadFilieres();
  }

}
loadFilieres() {
  this.filieresService.getFilieres().subscribe({
    next: (res: any) => {
      this.filieres = res;

      this.cdr.detectChanges();

      console.log(this.filieres);
    },

    error: (err: any) => {
      console.log(err);
    }
  });
}
addFiliere() {

  this.filieresService
    .addFiliere({
      name: this.name
    })
    .subscribe({

      next: () => {

        this.loadFilieres();

        this.name = '';

      }

    });
}
selectFiliere(filiere: any) {

  this.selectedFiliereId =
    filiere.id;

  this.name =
    filiere.name;

}
updateFiliere() {

  if (!this.selectedFiliereId)
    return;

  this.filieresService
    .updateFiliere(
      this.selectedFiliereId,
      {
        name: this.name
      }
    )
    .subscribe({

      next: () => {

        this.loadFilieres();

        this.selectedFiliereId =
          null;

        this.name = '';

      }

    });

}
deleteFiliere(id: number) {

  this.filieresService
    .deleteFiliere(id)
    .subscribe({

      next: () => {

        this.loadFilieres();

      }

    });

}
}