import { Component } from '@angular/core';
import { SalesforceService } from '../../Salesforce.service';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Component({
  imports: [],
  selector: 'app-create-accountrecord',
  styleUrl: './create-accountrecord.css',
  templateUrl: './create-accountrecord.html',
})
export class CreateAccountrecord {
  constructor(
    private http: HttpClient,
    private salesforceService: SalesforceService
  ) {}

  createAccount(
    // here we are getting the values from the html
    name: string,
    anumber: string,
    industryName: string,
    amount: string,
  ){
    const headers = new HttpHeaders({
      Authorization: this.salesforceService.accessToken,
    });
    const body = {
      name,
      anumber,
      industryName,
      //  here we specifically said to convert into the number becuase the dataype we are using in salesforce is number 
      amount:Number(amount)
  };
  // here we are using the domain url+endpoint,bodyand header
  this.http.post(`${this.salesforceService.baseUrl}/services/apexrest/CreateRecord/`,
     body,
     { headers }
    ).subscribe({
      next: (res) => {
        console.log('Success:', res);
        alert(`Account created successfully  `);
      },
      error: (err) => {
        console.log('Error Body:', err.error);
        console.log('Full Error:', err);
      },
    });
  }
}
