import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { MovieFilter } from './pages/movie-filter/movie-filter';
import { PasswordGenerator } from './pages/password-generator/password-generator';
import { Billing } from './pages/billing/billing';

export const routes: Routes = [
    {
        path:"",
        component:Home
    },
    {
        path:"movies-series-filter",
        component:MovieFilter
    },
    {
        path:"password-generator",
        component:PasswordGenerator
    },
    {
        path:"bill-invoice",
        component:Billing
    }
];
