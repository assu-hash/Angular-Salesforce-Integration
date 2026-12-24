import {Injectable} from '@angular/core';

@Injectable({
  providedIn: 'root'
})

export class SalesforceService {

    // here these is constant thats why we are here to declare in separeate file  we use to everytime to integrate the salesforce 
    // these is the orgname these will get you in set up inside domain name there we can get these
    readonly baseUrl: string = 'https://playful-goat-dsu6us-dev-ed.trailblaze.my.salesforce.com';

    //  these the access token if you know the integration between salesforce then you know access token  we are getting these access token by the postman we are integrate with postman  then the postman give you accesstoken to communincate from there it gone work the same accesstoken we are using to interate from angular to postman 

    // while we try to integrate from angular but thats not working we useing postman token 

    // remeber the access token will expires with in 24hrs please before make sure the postman instegration working fine  check there by your restapex code url then only come here and do refresh it 

    // once the token is expires then again you have to go to postman generate new access token and use it then check in postman and then come here paste the access token here , the bearer is common here so just copy the access token enough make sure there  while paste it there should be
    // sample Bearer eygrhioo-----  there should be space there 
    readonly accessToken : string = 'Bearer eyJ0bmsiOiJjb3JlL3Byb2QvMDBETlMwMDAwMTZrVjFnMkFFIiwidmVyIjoiMS4wIiwia2lkIjoiQ09SRV9BVEpXVC4wMEROUzAwMDAxNmtWMWcuMTc5NjM4MzE2MDAxMSIsInR0eSI6InNmZGMtY29yZS10b2tlbiIsInR5cCI6IkpXVCIsImFsZyI6IlJTMjU2In0.eyJzY3AiOiJhcGkiLCJhdWQiOlsiaHR0cHM6Ly9wbGF5ZnVsLWdvYXQtZHN1NnVzLWRldi1lZC50cmFpbGJsYXplLm15LnNhbGVzZm9yY2UuY29tIl0sInN1YiI6InVpZDowMDVOUzAwMDAxOU5qcHhZQUMiLCJuYmYiOjE3OTczMjQ2NjQsIm10eSI6Im9hdXRoIiwic2ZpIjoiMDY1NDJmM2JjMzY1OWM5YTJmMTUyNGM2MTYxYWU0OWZjNzBlNzRiOWJiODQ4MDk4Nzc4MWEyMzg5ODdiNDE2ZCIsInJvbGVzIjpbXSwiaXNzIjoiaHR0cHM6Ly9wbGF5ZnVsLWdvYXQtZHN1NnVzLWRldi1lZC50cmFpbGJsYXplLm15LnNhbGVzZm9yY2UuY29tIiwiaHNjIjpmYWxzZSwiZXhwIjoxNzk3MzMxODc5LCJpYXQiOjE3OTczMjQ2NzksImNsaWVudF9pZCI6IjNNVkc5Vk1CWkNzVEw5aGxLQ0Q5dUFyNURkYWVaZ25VNWI1NHFGb0pOZTE2NTdPYzZBeEdRX2tWMWRienp0MkRWdHc5b0U3dXhKTTI2MFpYN0pZZXYifQ.OQpeO8SNTRHWd3AXf2aGjbWTe0ao2hjFiq21eedwDaQt2daGRgDBSohGpapLjOtq-f6vanjMEw3YzaMkxvdA0gwf1bUhdK--h2C4FztgxUZslkGz5oKNrsySoWLjC1NxIUi4Vr_aCDGLQ49aFWihE6HNRbJiIjvjf4q7NCQBC58NE5GAjxgjDZYyf96XWH3Bt3seAZ9DAxT-NZ9T2yyUEmz7Z5iw26iYgLnnGxtKGi_X6ye7WpdmWKUL9ntTcufE-xm8yHtcKYijPjBa46IFFE2vgjcgaHtfTC-OECZp7d4XyodBOAOj7EJ85_OEDnnACFryXpp-gkdrgwjEyPHImQ';

}