import { NgClass } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule,NgClass],
  selector: 'app-controlflow',
  standalone: true,
  styleUrl: './controlflow.css',
  templateUrl: './controlflow.html',
})
export class Controlflow {
  isOfferAvailable: boolean = false;

  discountdata = [
    "25% off on Electronics",
    "Buy 1 Get 1 Free on Clothing",
    "Free Shipping on Orders Over $50",
    "20% off on Home Appliances",
    "10% off on Books and Stationery",
  ]

  listdata = ['mobile', 'laptop', 'tablet', 'smartwatch', 'headphones', 'camera', 'printer', 'router', 'speaker', 'monitor'];

  tableData = [
    {name: 'John', age: 25, city: 'New York',status: 'Active'},
    {name: 'Jane', age: 30, city: 'Los Angeles',status: 'Inactive'},
    {name: 'Mike', age: 35, city: 'Chicago',status: 'Active'},
    {name: 'Emily', age: 28, city: 'Houston',status: 'Inactive'},
    {name: 'David', age: 32, city: 'Phoenix',status: 'Active'},
  ]
}
