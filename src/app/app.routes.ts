import { Routes } from '@angular/router';
import { APIGetComponent } from './component/apiget-component/apiget-component';
import { WelcomeComponent } from './component/welcome-component/welcome-component';
import { GetByID } from './component/get-by-id/get-by-id';
import { DeleteAccountRecord } from './component/delete-account-record/delete-account-record';
import { CreateAccountrecord } from './component/create-accountrecord/create-accountrecord';
import { Component } from '@angular/core';

// we are routing the different pages by decalring  the path and component and also mention in html when user cilcks the button there we have mention instead of href we get to use it like rounterlink="pathname" which we menioned here 

export const routes: Routes = [
    {
        // here we use path:'' when user enter login these page should visible and also when user refresh the pages these pages should visible then we use  something like  these 
                                        //   path: '',
                                        // redirectTo: 'databinding',
                                        // pathMatch: 'full'

       path : '',
       component : WelcomeComponent
    },
    {
       path : 'getallcontacts',
       component : APIGetComponent
    },
    {
        path : 'getById',
        component : GetByID
    },
    {
        path : 'deleteAccountRecord',
        component : DeleteAccountRecord
    },
    {
        path : 'createAccountRecord',
        component : CreateAccountrecord
    }

//     and when the user enter with different url apart fro here we use 
// path:'**'
// Component:component name
// here it should be last only when you enter these in middle then you got the issue like these will work below will component pages will not work

];
