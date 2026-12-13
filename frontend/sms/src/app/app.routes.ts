import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'students',
        pathMatch: 'full',
    },
    {
        path: 'students',
        title: 'Students',
        loadComponent: ()=>import('./students/student-list/student-list.component').then((module)=>module.StudentList),
    },
    {
        path: 'students/create',
        title: 'Create Student',
        loadComponent: ()=>import('./students/student-create/student-create.component').then((module)=>module.StudentCreate),
    }

];
