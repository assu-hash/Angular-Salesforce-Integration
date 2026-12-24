import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Component } from '@angular/core';
import { SalesforceService } from '../../Salesforce.service';

// make sure we are using the only ts and html  pages we are not chnaging apart from it whene we create the ng g c componentname in commoand/terminal there we are geeting by defult files html,ts,css,spec.ts

@Component({
  imports: [],
  selector: 'app-apiget-component',
  styleUrl: './apiget-component.css',
  templateUrl: './apiget-component.html',
})
export class APIGetComponent {

  // here we create the variable name so that once we get the response in the api we are storing in these 
  accounts: any[] = [];

  constructor(
    //  when class loaded at the we are creating http,salesforceService(where we have the constant url) {we need to import these}
    private http: HttpClient,
    private salesforceService: SalesforceService,
  ) {}

  // these is the method when user clikc the button these method should execute 
  getAccounts() {
    // here we are declaring the header so that when we pass the url along with we send header so to confiriguation successfully 
    const headers = new HttpHeaders({
      Authorization: this.salesforceService.accessToken,
    });

    // here we want the get from the salesforce then we use get method () inside we pass the url and endpoint and headers
    // these will give use observble return that we get by subscribe  in res we will the response the response we are stroing in our variable
    this.http
      .get<any[]>(`${this.salesforceService.baseUrl}/services/apexrest/Account/`, { headers })
      .subscribe({
        next: (res) => {
          console.log('Success:', res);
          this.accounts = res;
        },
        error: (err) => {
          console.log('Error Body:', err.error);
          console.log('Full Error:', err);
        },
      });
  }
}
