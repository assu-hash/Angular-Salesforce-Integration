import { NgClass, NgStyle } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [NgClass,FormsModule,NgStyle],
  selector: 'app-dynamic-css-class',
  styleUrl: './dynamic-css-class.css',
  templateUrl: './dynamic-css-class.html',
})
export class DynamicCssClass {
  className: string = "bg-warning"; 
  IsActive: boolean = true;

  myStyle = {
    'color': 'blue',
    'font-size': '20px',
    'font-weight': 'bold'
  };
}
