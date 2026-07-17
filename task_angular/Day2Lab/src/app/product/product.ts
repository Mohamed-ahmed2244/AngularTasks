import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { Store } from '../models/store';
import { IProduct } from '../models/iproduct';
import { ICategory } from '../models/icategory';

@Component({
  selector: 'app-product',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product {

  store!: Store;

  clientName: string = '';

  isPurchased: boolean = false;

  productList: IProduct[] = [];

  categoryList: ICategory[] = [
    { id: 0, name: 'All' },
    { id: 1, name: 'Electronics' },
    { id: 2, name: 'Accessories' }
  ];

  selectedCategory: number = 0;

  constructor() {

    this.store = new Store(
      'ITI Store',
      ['Cairo', 'Alex', 'Assiut'],
      'assets/logo.png'
    );

    this.productList = [
      {
        id: 1,
        name: 'Laptop',
        quantity: 5,
        price: 25000,
        img: 'lap.webp',
        categoryID: 1
      },
      {
        id: 2,
        name: 'Mouse',
        quantity: 10,
        price: 500,
        img: 'mouse.webp',
        categoryID: 2
      },
      {
        id: 3,
        name: 'Keyboard',
        quantity: 0,
        price: 1000,
        img: 'keyboard.webp',
        categoryID: 2
      }
    ];

  }

  buy(product: IProduct) {
    if (product.quantity > 0) {
      product.quantity--;
    }
  }

  togglePurchase() {
    this.isPurchased = !this.isPurchased;
  }

  get filteredProducts(): IProduct[] {

    const categoryId = Number(this.selectedCategory);

    if (categoryId === 0) {
      return this.productList;
    }

    return this.productList.filter(
      product => product.categoryID === categoryId
    );
  }

}