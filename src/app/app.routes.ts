import { Routes } from '@angular/router';
import { Home } from './components/page/home/home';
import { Menu } from './components/page/menu/menu';
import { Orderdetail } from './components/page/orderdetail/orderdetail';
import { Fastfood } from './components/page/fastfood/fastfood';
import { Bbq } from './components/page/bbq/bbq';

export const routes: Routes = [
    { path: '',component: Home},
    { path: 'menu', component: Menu},
    { path: 'orderdetail', component: Orderdetail},
    { path: 'fastfood' , component: Fastfood},
    { path: 'bbq' , component: Bbq}
];
