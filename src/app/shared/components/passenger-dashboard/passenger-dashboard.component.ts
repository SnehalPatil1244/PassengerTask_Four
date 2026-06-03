import { Component, OnInit } from '@angular/core';
import { PassengerService } from '../../services/passenger.service';
import { IPassenger } from '../../models/pass';

@Component({
  selector: 'app-passenger-dashboard',
  templateUrl: './passenger-dashboard.component.html',
  styleUrls: ['./passenger-dashboard.component.scss']
})
export class PassengerDashboardComponent implements OnInit {
PassArr !: IPassenger[]
CheckInArr !: IPassenger[]
  constructor(private paasengerservice : PassengerService) { }

  ngOnInit(): void {
   this.getpassenger()
   this.getCheckInPass()
  }
  getpassenger(){
    this.paasengerservice.fetchpassenger()
    .subscribe({
      next : data => {
        this.PassArr = data
      }
    })
  }

  getCheckInPass(){
    this.paasengerservice.getCheckedPassenger()
    .subscribe({
      next :data => {
        this.CheckInArr = data
      }
    })
  }

  trackByFun(index : number, passenger : IPassenger){
    return passenger.id
  }

}
