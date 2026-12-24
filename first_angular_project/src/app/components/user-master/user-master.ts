import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-user-master',
  styleUrl: './user-master.css',
  templateUrl: './user-master.html',
})
export class UserMaster {

  UserObj ={
    id:0,
    name:'',
    username:'',
    email:'',
    password:'',
    city:'',
    State:'',

  }
}
