import {
  Component,
  OnInit
} from '@angular/core';

import { RouterLink } from '@angular/router';

import { Sidebar } from '../../layout/sidebar/sidebar';
import { Navbar } from '../../layout/navbar/navbar';

import { DashboardService }
from '../../services/dashboard';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [
    Sidebar,
    Navbar,
    RouterLink
  ],
  templateUrl: './admin-dashboard.html',
  styleUrl: './admin-dashboard.scss'
})
export class AdminDashboard
implements OnInit {

  usersCount = 0;
  studentsCount = 0;
  teachersCount = 0;
  modulesCount = 0;
  filieresCount = 0;
  evaluationsCount = 0;

constructor(
  private dashboardService: DashboardService,
  private cdr: ChangeDetectorRef
) {}

  ngOnInit(): void {

    this.dashboardService
      .getStats()
      .subscribe({

    next: (res: any) => {

  console.log(res);

  this.usersCount = res.users;
  this.studentsCount = res.students;
  this.teachersCount = res.teachers;
  this.modulesCount = res.modules;
  this.filieresCount = res.filieres;
  this.evaluationsCount = res.evaluations;

  this.cdr.detectChanges();

},

        error: (err) => {
          console.log(err);
        }

      });

  }

}