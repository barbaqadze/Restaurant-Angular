import { Component } from '@angular/core';
import { ToolsService } from '../tools.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-cart',
  imports: [],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css'
})
export class CartComponent {

  products: any[] = [];
  product: any = {
    quantity: 0,
    price: 0,
    productId: 0,
  }

  constructor(public service: ToolsService, public router: Router) {
    this.showAllBasket()
  }

  public basket: any
  public enigma: any = 1
  public ENIGMA: any

  showAllBasket() {
    this.service.getAllBasket().subscribe((data:any) => {
      console.log(data);
      this.basket = data
    })
  }

  delateProductFromBasket(id: number) {
    this.service.delateProduct(id).subscribe((data:any) => {
      console.log(data);
      this.router.navigate(['/'])
    })
  }

  updateBasket(item: any, quantity: number) {
    this.product.price = item.price;
    this.product.quantity = quantity;
    this.product.productId = item.product.id;
    this.enigma = this.enigma +1 

    console.log(this.product);

    this.service.updateBasket(this.product).subscribe({
      next: (data: any) => {
        console.log(data);
      },
      error: (err) => {
        console.error(err);
      },
      complete: () => {
        this.showAllBasket()
      },
    })
}   
removeAll() {
  for (let i = 0; i < this.basket.length; i++) {
    this.delateProductFromBasket(this.basket[i].product.id);
  }
}

updateBasketLow(item: any, enigma: any) {
  if(this.enigma >= 1) {this.enigma = this.enigma -1}

    this.product.price = item.price;
    this.product.quantity = enigma;
    this.product.productId = item.product.id;

  this.service.updateBasket(this.product).subscribe({
    next: (data: any) => {
      console.log(data);
    },
    error: (err) => {
      console.error(err);
    },
    complete: () => {
      this.showAllBasket()
    },
  })
}


}
