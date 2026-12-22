import { Injectable } from '@angular/core';
import { Ipassenger } from '../models/passengerinterface';

@Injectable({
  providedIn: 'root'
})
export class PassengerService {

  constructor() { }

  passengers: Ipassenger[] = [
    {
      id: 1,
      fullname: 'Stephen',
      checkedIn: true,
      checkInDate: 1490745600000,
      children: null
    },
    {
      id: 2,
      fullname: 'Rose',
      checkedIn: false,
      checkInDate: null,
      children: [
        { name: 'Child 1', age: 5 },
        { name: 'Child 2', age: 3 }
      ]
    }
  ];

  getPassengers() {
    return this.passengers;
  }
  onDeletePass(id: number) {
    let getIndex = this.passengers.findIndex(p => p.id === id);
    this.passengers.splice(getIndex, 1)
  }


  updatePassenger(updatedObj: Ipassenger) {
    let getIndex = this.passengers.findIndex(p => p.id === updatedObj.id);
    if (getIndex !== -1) {
      this.passengers[getIndex] = updatedObj;
    }
  }
}


