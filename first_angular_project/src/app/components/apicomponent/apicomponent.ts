import { HttpClient } from '@angular/common/http';
import { Component, inject, signal, WritableSignal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-apicomponent',
  styleUrl: './apicomponent.css',
  templateUrl: './apicomponent.html',
})
export class APIComponent {

  // if we want use api we need to inject the HttpClient module in our component
  // and its inject httpclicent is already by default we have it we just have to import it 
  http = inject(HttpClient);
  UserList: WritableSignal<any[]> = signal([]);

  // here we are calling the getALLUser method in constructor so that when the component is initialized it will call the api and get the data and set it to the UserList signal
  // if we want to call the api by click the button to get all user means thats also we can do it 

  // constructor() {
  //   this.getALLUser();
  // }

  newUser:any = {
    "id": 0,
    "name": "",
    "username": "",
    "email": "",

  }

  getALLUser(){
    this.http.get('https://jsonplaceholder.typicode.com/users').subscribe({
      next:(res:any)=>{
        debugger;
        this.UserList.set(res);

      },
      error:(error:any)=>{


      }
    })
  }

  postTheUser(){
    this.http.post('https://jsonplaceholder.typicode.com/users',this.newUser).subscribe({
      next:(res:any)=>{
        if(res){
          alert("User added Successfully");
         console.log(res);
        }
        else{
          alert("User not added Successfully");
        }
      }
      



    })
  }


  
}
