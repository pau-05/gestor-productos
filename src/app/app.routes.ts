import { Routes } from '@angular/router';
import { ProductosPageComponent } from './features/productos/components/productos-page/productos-page.component';

export const routes: Routes = [
    {
        path: 'productos',
        component: ProductosPageComponent
    },
    {
        path: '',
        redirectTo: 'productos',
        pathMatch: 'full'
    }
];
