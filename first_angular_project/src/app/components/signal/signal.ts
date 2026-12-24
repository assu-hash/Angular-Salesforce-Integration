import { Component, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-signal',
  styleUrl: './signal.css',
  templateUrl: './signal.html',
})
export class Signal {

  // couserName: string = "Angular 17";

  /* if we use signal then we can change the value of couserName without using any function or method.
   thats mean we can see the value in UI   normal we can see that in console but we want to see in the UI then we have to again in html to call method to show the latest name of the varabile but with signal its easy */

  couserName = signal("Angular 17");

  rollNo = signal(101);

  Student = signal({
    name: "Aslam Basha",
    age: 25,
    rollNo: 101
  });
  
  cityList = signal(["Hyderabad", "Bangalore", "Chennai"]);

  constructor(){

    /* Here couserName is singal we access by one  by the method  and by seeting the value we use set method  couserName.set("Angular 18") and to get the value we use couserName() method */

    console.log('before '+this.couserName());
    setTimeout(() => {
      
      this.couserName.set("Angular 18");
      console.log('after '+this.couserName());
    }, 3000);

  }

  ChangeCouser(){
    this.couserName.set("Salesforce");
  }

}
