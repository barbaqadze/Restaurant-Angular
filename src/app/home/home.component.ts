import { Component } from '@angular/core';
import { ToolsService } from '../tools.service';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-home',
  imports: [FormsModule, RouterModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {

  product: any = {
    quantity: 0,
    price: 0,
    productId: 0,
  }
  router: any;


  constructor(public service: ToolsService, router: Router) {
    this.showAllCards()
    this.allCategories()
    
  }


  public productList: any[] = []
  public categories: any[] = []

  public activeCategory: number = 0

  showAllCards() {
    this.activeCategory = 0
    this.service.getAll().subscribe( {
      next: (data:any) => this.productList = data ,
      error: () => {},
      complete: () => {}
    } )
  }

  allCategories() {
    this.service.getAllCategories().subscribe( (data:any) => this.categories = data)
  }

  getByCategory(id: number) {
    this.activeCategory = id
    this.service.filterByCategory(id).subscribe( (data:any) => this.productList = data.products)
    
  }



  public spiciness: string = "-1"
  public nuts: string = ""
  public vegetarian: string = ""



  filter() {
    let spc;

    if(this.spiciness == "-1") {
      spc = ""
    } 
    else {
      spc = this.spiciness
    }

    console.log(spc);
    


    this.service.filterRestrourantFoods(spc, this.nuts, this.vegetarian).subscribe( (data:any) => {
      console.log(data);
      this.productList = data
    } )
  }

  addToBasket(id: number) {
    console.log(id);
    
    const quantity = parseInt(prompt("შეიყვანეთ რაოდენობა") || "1", 10);
    const price = 0;
    
    this.service.addToBasketCustom({ productId: id, quantity, price }).subscribe({
      next: () => alert("დაემატა კალათაში"),
      error: () => alert("შეცდომა მოხდა"),
    });
  }

  goToDetails(id: number) {
    console.log(id);
    this.service.detailId = id - 1
  }

}
