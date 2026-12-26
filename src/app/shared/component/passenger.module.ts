import { NgModule } from "@angular/core";
import { PassCardComponent } from "./pass-card/pass-card.component";
import { PassCountComponent } from "./pass-count/pass-count.component";
import { PassdashboardComponent } from "./passdashboard/passdashboard.component";
import { CommonModule } from "@angular/common";
import { MatButtonModule } from "@angular/material/button";
import { MatCardModule } from "@angular/material/card";
import { GetconfirmComponent } from './getconfirm/getconfirm.component';
import { TemplatedrivenformComponent } from './templatedrivenform/templatedrivenform.component';
import { FormsModule } from "@angular/forms";

@NgModule({
    declarations: [
        PassdashboardComponent,
        PassCardComponent,
        PassCountComponent,
        GetconfirmComponent,
        TemplatedrivenformComponent
    ],
    imports: [
        CommonModule,
        MatButtonModule,
        MatCardModule,
        FormsModule

    ],
    exports: [
        PassdashboardComponent,
        TemplatedrivenformComponent
    ]
})
export class PassengerModule { }