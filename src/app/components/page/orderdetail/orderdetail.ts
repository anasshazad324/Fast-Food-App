import { Component } from '@angular/core';
import { Header } from '../../header/header';
import { Footer } from '../../footer/footer';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-orderdetail',
  imports: [Header, Footer, CommonModule, FormsModule],
  templateUrl: './orderdetail.html',
  styleUrl: './orderdetail.css',
})
export class Orderdetail {

// Food items

  products = [
    { name: 'Zinger Burger', description: 'Crispy chicken burger', price: 450, quantity: 0, image: 'https://www.kfcpakistan.com/images/29700d60-f1a2-11ef-9e56-b384176afb2a-Krunchburger_variant_0-2025-02-23045345.png' },

    { name: 'BBQ', description: 'Grilled chicken with BBQ sauce', price: 390, quantity: 0, image: 'https://bbqtonight.com/menu/Food%20Pics/BBQSpecialities/mixedgrill.jpg' },

    { name: 'Pizza', description: 'Cheese and lettuce', price: 420, quantity: 0, image: 'https://g-cdn.blinkco.io/ordering-system/55083/dish_image/1762925010219.jpeg' }
  ];

  extras = [
    { name: 'Extra Cheese', price: 50, selected: false },
    { name: 'Fries', price: 120, selected: false },
    { name: 'Cold Drink', price: 100, selected: false }
  ];

  customer = {
    name: '',
    phone: '',
    address: ''
  };

  // Quantity functions
  increase(index: number) {
    this.products[index].quantity++;
  }

  decrease(index: number) {
    if (this.products[index].quantity > 0) this.products[index].quantity--;
  }

  // Extras total
  get extrasTotal() {
    return this.extras.filter(e => e.selected).reduce((sum, e) => sum + e.price, 0);
  }

  // Grand total
  get total() {
    const itemsTotal = this.products.reduce((sum, p) => sum + (p.price * p.quantity), 0);
    return itemsTotal + this.extrasTotal;
  }

  // Place order
  placeOrder() {
    if (!this.customer.name || !this.customer.phone || !this.customer.address) {
      alert('Please fill all customer details!');
      return;
    }
    if (this.products.every(p => p.quantity === 0)) {
      alert('Please select at least one item!');
      return;
    }
    alert(`Order Placed Successfully! Total: Rs ${this.total} 🎉`);
    location.reload();
  }

  // Submit button
  submitOrder() {
    if (!this.customer.name || !this.customer.phone || !this.customer.address) {
      alert('Please fill in all customer details!');
    } else {
      alert('Customer details submitted!');
    }
  }
}