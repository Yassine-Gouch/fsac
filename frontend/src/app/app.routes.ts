import { Routes } from '@angular/router';

import { LoginComponent } from './pages/login/login';
import { AdminDashboard } from './pages/admin-dashboard/admin-dashboard';
import { TeacherDashboard } from './pages/teacher-dashboard/teacher-dashboard';
import { StudentDashboard } from './pages/student-dashboard/student-dashboard';
import { UsersComponent } from './pages/users/users';
import { Filieres } from './pages/filieres/filieres';
import { Modules } from './pages/modules/modules';
import { authGuard } from './guards/auth-guard';
import {TeacherModules} from './pages/teacher-modules/teacher-modules' ;
import { FiliereModules }
from './pages/filiere-modules/filiere-modules';
import { Evaluations } from './pages/evaluations/evaluations';
import { QuestionEvaluations } from './pages/question-evaluations/question-evaluations';
import {  ResultsComponent } from './pages/results/results';
import { Questions } from './pages/questions/questions';
import { StudentEvaluations }
from './pages/student-evaluations/student-evaluations';
import { StudentResult }
from './pages/student-results/student-results';

import { StudentProfile }
from './pages/student-profile/student-profile';
import { StudentExam }
from './pages/student-exam/student-exam';
export const routes: Routes = [
  {
  path: 'results',
  component: ResultsComponent
},
  {
    path: '',
    component: LoginComponent,
  },
  {
    path: 'admin',
    component: AdminDashboard,
  },
  {
  path:
  'student-exam/:evaluationId/:attemptId',
  component:
  StudentExam
},
{
  path: 'student-result/:id',
  component: StudentResult
},
  {
  path: 'student-exam/:id',
  component: StudentExam
},
  {
  path: 'student',
  component: StudentDashboard
},

{
  path: 'student-evaluations',
  component: StudentEvaluations
},



{
  path: 'student-profile',
  component: StudentProfile
},
  {
    path: 'teacher',
    component: TeacherDashboard,
  },
  {
    path: 'student',
    component: StudentDashboard,
  },
{
  path: 'questions',
  component: QuestionEvaluations
},
  {
    path: 'users',
    component: UsersComponent,
  },
  {
  path: 'filieres',
  component: Filieres,
},
  {
  path: 'teacher-modules',
  component: TeacherModules
},
  {
    path: 'modules',
    component: Modules,
  },
  {
  path: 'filiere-modules',
  component: FiliereModules
},
{
  path: 'evaluations',
  component: Evaluations
},
{
  path: 'evaluations/:id/questions',
  component: Questions
}

];