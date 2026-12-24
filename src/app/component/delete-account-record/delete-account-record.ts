import { Component } from '@angular/core';
import { SalesforceService } from '../../Salesforce.service';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Component({
  imports: [],
  selector: 'app-delete-account-record',
  styleUrl: './delete-account-record.css',
  templateUrl: './delete-account-record.html',
})
export class DeleteAccountRecord {
  

  constructor(
    private http: HttpClient,
    private salesforceService: SalesforceService,
  ) {}

  deleteAccount(accid:string){
    const headers = new HttpHeaders({
      Authorization: this.salesforceService.accessToken,
    });
    // here we are passing the account id to that particular id  to bee deleted 
    this.http.delete(`${this.salesforceService.baseUrl}/services/apexrest/AccountRecordDelete/${accid}`,
      { headers }
     ).subscribe({
      next: () => {
        // and we are showing them the alert message whether its successfull or not
        alert(`Account with ID ${accid} has been deleted successfully.`);
      },
      error: () => {
        console.log(`Failed to delete account with ID ${accid}.`);
      },
    });
  }


  
}
