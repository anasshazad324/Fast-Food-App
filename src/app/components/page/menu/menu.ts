import { Component } from '@angular/core';
import { Header } from '../../header/header';
import { Footer } from '../../footer/footer';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-menu',
  imports: [Header, Footer ,FormsModule ,CommonModule],
  templateUrl: './menu.html',
  styleUrl: './menu.css',
})
export class Menu {


  searchText : string = "";

  deals = [
    {
      id : "1",
      title: "Meal in a Deal",
      description: "Meal in a Deal is here! Get your Zingeratha, crispy fries, and drink!",
      image: "https://www.kfcpakistan.com/images/62f77b40-d18f-11f0-9baa-03a78aa0d492-Thumbnail-mealinadeal-2025-12-05040341.png",
      price: "699"
    },

    {
      id : "2",
      title: "Krunch Chicken Combo",
      description: "1 Krunch burger + 1 pc of Hot and Crispy Fried Chicken + 1 Regular drink",
      image: "https://www.kfcpakistan.com/images/440cfeb0-7322-11f0-b954-a7e4d4e58325-KrunchChickenCombocopy-2025-08-07000545.png",
      price: "750"
    },

    {
      id : "3",
      title: "Strips Chips N' Dips",
      description: "4 Boneless Strips, Regular Fries, 2 Dips (Smoke Show & Ranch) and a Drink",
      image: "https://www.kfcpakistan.com/images/356c79d0-b1d4-11f0-9b43-bded89df9d26-Deal-PNG-2025-10-25185543.png",
      price: "999"
    },

    {
      id : "4",
      title: "Family Festival 3",
      description: " An ultimate meal for the fam. It includes 4 Zinger burgers + 4 pieces Hot and Crispy Chicken + 2 Dinner rolls + 1.5 Liter drink",
      image: "https://www.kfcpakistan.com/images/ff4103d0-9789-11f0-b6e5-d9c08b0eb28c-FamilyFestival3-2025-09-22075859.png",
      price: "2600"
    },

    {
      id : "5",
      title: "Xtreme Duo Box",
      description: "The irresistible combo of 2 Signature Zingers + 2 pcs Hot & Crispy Chicken + 1 Large fries + 2 Regular drinks",
      image: "https://www.kfcpakistan.com/images/97a8fe70-7688-11f0-9442-f17609a5500f-XtremeDuoBoxcopy-2025-08-11075548.png",
      price: "1600"
    }
  ]

  get filteredDeals() {
    return this.deals.filter(product => 
      product.title.toLocaleLowerCase().includes(this.searchText.toLocaleLowerCase())
    )
  }
}
