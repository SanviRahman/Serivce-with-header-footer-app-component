import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class UserdataService {

  getUserData(){
    return[
      { name: "Mobile", branch: "Samsung", price: "25000" },
      { name: "Laptop", branch: "Asus", price: "70000" },
      { name: "Desktop", branch: "Ryzen", price: "50000" },
    ]
  }
}
