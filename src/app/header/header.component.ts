import { Component } from '@angular/core';
import { UserdataService } from '../services/userdata.service';


@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent {
   usserData:any[]=[];
  
    constructor(private userService:UserdataService){
        this.usserData=this.userService.getUserData();
    }
  
}
