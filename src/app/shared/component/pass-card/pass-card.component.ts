import { Component, ElementRef, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { Ipassenger } from '../../models/passengerinterface';
import { PassengerService } from '../../services/passenger.service';
import { MatDialog, MatDialogConfig, MatDialogRef } from '@angular/material/dialog';
import { GetconfirmComponent } from '../getconfirm/getconfirm.component';
import { SnackBarService } from '../../services/snack-bar.service';

@Component({
  selector: 'app-pass-card',
  templateUrl: './pass-card.component.html',
  styleUrls: ['./pass-card.component.scss']
})
export class PassCardComponent implements OnInit {
  @Input() passObj !: Ipassenger
  @ViewChild('fullname') fullname!: ElementRef
  @Output() emitRemovePass: EventEmitter<number> = new EventEmitter<number>()

  isInEditMode: boolean = false
  constructor(private _passService: PassengerService,
    private _matdialog: MatDialog,
    private _snackBar: SnackBarService
  ) { }

  ngOnInit(): void {
  }


  onRemovepass(id: number) {
    let config = new MatDialogConfig()
    config.width = "300px";
    config.disableClose = true
    let matRef = this._matdialog.open(GetconfirmComponent, config)
    matRef.afterClosed().subscribe((res) => {
      if (res) {
        this.emitRemovePass.emit(id)
        this._snackBar.showSuccessMsg(`The passenger with id ${this.passObj.id} is removed Successfully`)

      }
    })
  }

  onUpdatePass() {
    let updatedObj: Ipassenger = {
      ...this.passObj,
      fullname: this.fullname.nativeElement.value
    }
    console.log(updatedObj)
    this._passService.updatePassenger(updatedObj)
    this.isInEditMode = false;
    this._snackBar.showSuccessMsg(`The passenger with id ${this.passObj.id} is updated Successfully`)
  }
}
