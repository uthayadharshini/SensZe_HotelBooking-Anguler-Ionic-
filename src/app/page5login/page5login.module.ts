import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { Page5loginPageRoutingModule } from './page5login-routing.module';

import { Page5loginPage } from './page5login.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    Page5loginPageRoutingModule
  ],
  declarations: [Page5loginPage]
})
export class Page5loginPageModule {}
