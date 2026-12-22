import { Component, OnInit } from '@angular/core';
import { PassengerService } from '../../services/passenger.service';
import { Ipassenger } from '../../models/passengerinterface';
import { SnackBarService } from '../../services/snack-bar.service';

@Component({
  selector: 'app-passdashboard',
  templateUrl: './passdashboard.component.html',
  styleUrls: ['./passdashboard.component.scss']
})
export class PassdashboardComponent implements OnInit {

  passengerArr: Ipassenger[] = []
  checkInArr: Ipassenger[] = []
  constructor(private _passengerService: PassengerService) { }

  ngOnInit(): void {
    this.passArr()
    this.getcheckInArr()
  }

  passArr() {
    this.passengerArr = this._passengerService.getPassengers()
  }
  getcheckInArr() {
    this.checkInArr = this.passengerArr.filter(p => p.checkedIn)
  }


  onRemove(id: number) {
    let getIndex = this.passengerArr.findIndex(p => p.id === id)
    if (getIndex !== -1) {
      this.passengerArr.splice(getIndex, 1)
    }
    this.getcheckInArr()
  }
}
