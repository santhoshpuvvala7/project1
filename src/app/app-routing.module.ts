import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { WelcomeComponent } from './welcome/welcome.component';

import { PagenotfoundComponent } from './pagenotfound/pagenotfound.component';
import { IphoneComponent } from './navigatingcomponents/iphone/iphone.component';
import { AndroidComponent } from './navigatingcomponents/android/android.component';
import { HelpComponent } from './navigatingcomponents/help/help.component';
import { CompanyComponent } from './navigatingcomponents/company/company.component';
//multiple routing 
const routes: Routes = [
  {path:'',component:WelcomeComponent},//default roiunting 
  {path:"iphone",component:IphoneComponent},
  {path:"android",component:AndroidComponent},
  {path:"help",component:HelpComponent},
  {path:"company",component:CompanyComponent},
  {path:'**',component:PagenotfoundComponent}//wildcard routing
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],//root of the project
  exports: [RouterModule]
})
export class AppRoutingModule { }
