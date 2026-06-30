import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { CartComponent } from './cart/cart.component';
import { DetailsComponent } from './details/details.component';
import { RegisterPageComponent } from './register-page/register-page.component';
import { LoginPageComponent } from './login-page/login-page.component';
import { authGuardGuard } from './auth-guard.guard';

export const routes: Routes = [
    {path: "", component: HomeComponent},
    {path: "cart", component: CartComponent, canActivate:[authGuardGuard]},
    {path: "details", component: DetailsComponent},
    {path: "reg", component: RegisterPageComponent},
    {path: "log", component: LoginPageComponent},
];
