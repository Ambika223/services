import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';



import { AppComponent } from './app.component';
import { PostoneComponent } from './shared/component/postone/postone.component';
import { PosttwoComponent } from './shared/component/posttwo/posttwo.component';
import { PostthreeComponent } from './shared/component/postthree/postthree.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDialogModule } from '@angular/material/dialog';

import { MatSnackBarModule } from '@angular/material/snack-bar';
import { PassengerModule } from './shared/component/passenger.module';



@NgModule({
  declarations: [
    AppComponent,
    PostoneComponent,
    PosttwoComponent,
    PostthreeComponent,
    
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    MatButtonModule,
    MatCardModule,
    MatDialogModule,
    MatSnackBarModule,
    PassengerModule
],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
