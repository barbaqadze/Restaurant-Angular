import { Component } from '@angular/core';
import { ToolsService } from '../tools.service';

@Component({
  selector: 'app-details',
  imports: [],
  templateUrl: './details.component.html',
  styleUrl: './details.component.css'
})
export class DetailsComponent {
[x: string]: any;
  constructor(public service: ToolsService) {
    this.jakosXisnergi = this.service.detailId
    this.deepwoken()
  }

  jakosXisnergi: any
  info: any

  deepwoken() {
    this.service.getAll().subscribe((data:any) => {
       {
        if(data[this.jakosXisnergi - 1].id == this.jakosXisnergi) {
        this.info = data[this.jakosXisnergi]
        console.log(this.info);
      };  
    }
    })
  }


  addToBasket(id: number) {
    console.log(id);
    
    const quantity = 1 // parseInt(prompt("შეიყვანეთ რაოდენობა") || "1", 100);
    const price = 0;
    
    this.service.addToBasketCustom({ productId: id, quantity, price }).subscribe({
      next: () => alert("დაემატა კალათაში"),
      error: () => alert("შეცდომა მოხდა"),
    });
  }
}
