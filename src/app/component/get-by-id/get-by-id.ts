import { Component } from '@angular/core';
import { SalesforceService } from '../../Salesforce.service';
import { HttpClient } from '@angular/common/http';

@Component({
  imports: [],
  selector: 'app-get-by-id',
  styleUrl: './get-by-id.css',
  templateUrl: './get-by-id.html',
})
export class GetByID {
  account:any;

  constructor(
    private http: HttpClient,
    private salesforceService: SalesforceService,
  ) {}

  getAccount(id:string){
    const headers = {
      Authorization: this.salesforceService.accessToken,
    };
    this.http.get(`${this.salesforceService.baseUrl}/services/apexrest/Account/${id}`, 
      { headers }
    ).subscribe({
      next: (res) => {
        console.log('Success:', res);
        this.account = res;
      },
      error: (err) => {
        console.log('Error Body:', err.error);
        console.log('Full Error:', err);
      },
    })
  }

  

}
