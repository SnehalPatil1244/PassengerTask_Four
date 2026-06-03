import { Component, ElementRef, Input, OnInit, ViewChild } from '@angular/core';
import { IPassenger } from '../../models/pass';
import { PassengerService } from '../../services/passenger.service';
import { SnackbarService } from '../../services/snackbar.service';

@Component({
  selector: 'app-passenger-card',
  templateUrl: './passenger-card.component.html',
  styleUrls: ['./passenger-card.component.scss']
})
export class PassengerCardComponent implements OnInit {
@Input() Passobj !: IPassenger
isInEditMode : boolean = false
@ViewChild('fullname') fullname !: ElementRef
  constructor(private passengerservice : PassengerService,
              private snackbar : SnackbarService
  ) { }

  ngOnInit(): void {
  }

  onUpdate(){
    this.Passobj.fullname = this.fullname.nativeElement.value
    this.passengerservice.onupdatepassenger(this.Passobj)
    .subscribe({
      next : data =>{
        this.snackbar.opensnackbar(data.msg)
        this.isInEditMode = false
      },
      error : err => {
        this.snackbar.opensnackbar(err.msg)
      }
    })
  }

  onRemove(){
    this.passengerservice.onRemovepassenger(this.Passobj.id)
    .subscribe({
      next : data => {
        this.snackbar.opensnackbar(data.msg)
        this.isInEditMode = false
      },
      error : err => {
        this.snackbar.opensnackbar(err.msg)
      }

    })
  }

}
