import { Routes } from '@angular/router';
import { Inbox } from './page/inbox/inbox';
import { Login } from './page/login/login';
import { Dashboard } from './page/dashboard/dashboard';


export const routes: Routes = [
    {
        path: "dashboard",
        component:Dashboard
    },
    {
        path: "login",
        component:Login
    }
];
