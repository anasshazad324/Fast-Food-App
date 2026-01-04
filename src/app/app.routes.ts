import { Routes } from '@angular/router';
import { Home } from './components/page/home/home';
import { Menu } from './components/page/menu/menu';
import { Orderdetail } from './components/page/orderdetail/orderdetail';

export const routes: Routes = [
    { path: '',component: Home},
    { path: 'menu', component: Menu},
    { path: 'orderdetail', component: Orderdetail}
];
