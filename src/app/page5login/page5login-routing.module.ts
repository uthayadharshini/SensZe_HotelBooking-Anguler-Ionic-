import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { Page5loginPage } from './page5login.page';

const routes: Routes = [
  {
    path: '',
    component: Page5loginPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class Page5loginPageRoutingModule {}
