import { Component } from '@angular/core';
import { Header } from '../../header/header';
import { Footer } from '../../footer/footer';

@Component({
  selector: 'app-bbq',
  imports: [ Header , Footer],
  templateUrl: './bbq.html',
  styleUrl: './bbq.css',
})
export class Bbq {

}
