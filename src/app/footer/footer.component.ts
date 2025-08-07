import { Component } from '@angular/core';
import { UserdataService } from '../services/userdata.service';


@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.css']
})
export class FooterComponent {

   usserData:any[]=[];

  constructor(private userService:UserdataService){
      this.usserData=this.userService.getUserData();
  }

}

