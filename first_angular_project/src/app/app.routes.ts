import { Routes } from '@angular/router';
import { DataBinding } from './components/data-binding/data-binding';
import { Signal } from './components/signal/signal';
import { Variables } from './components/variables/variables';
import { Notofound } from './components/notofound/notofound';
import { Controlflow } from './components/controlflow/controlflow';
import { DynamicCssClass } from './components/dynamic-css-class/dynamic-css-class';
import { UserMaster } from './components/user-master/user-master';
import { APIComponent } from './components/apicomponent/apicomponent';


export const routes: Routes = [
    {
        path: '',
        redirectTo: 'databinding',
        pathMatch: 'full'
    },
    {
        path: 'databinding',
        component:DataBinding
    },
    {
        path: 'signal',
        component:Signal
    },
    {
        path: 'variables',
        component:Variables
    },
    {
        path:'controlflow',
        component:Controlflow
    },
    {
        path:'dynamicclass',
        component:DynamicCssClass
    },
    {
        path:'user-form',
        component:UserMaster
    },
    {
        path:'Apicomponent',
        component:APIComponent
    },
    {
        path: '**',
        component:Notofound
    },
   
    
    
   
];
