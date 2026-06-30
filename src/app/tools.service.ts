import { formatCurrency } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ToolsService {

  constructor(public http: HttpClient) { }

  getAll() {
    return  this.http.get("https://restaurant.stepprojects.ge/api/Products/GetAll")
    }
  
    getAllCategories() {
      return this.http.get("https://restaurant.stepprojects.ge/api/Categories/GetAll")
    }
  
    filterByCategory(id:number) {
      return this.http.get(`https://restaurant.stepprojects.ge/api/Categories/GetCategory/${id}`)
    }

    getRestourantFoods() {
      return this.http.get("https://restaurant.stepprojects.ge/api/Products/GetAll")
    }

    filterRestrourantFoods(sicxare: any, nuts: any, vegan: any) {
      return this.http.get(`https://restaurant.stepprojects.ge/api/Products/GetFiltered?vegeterian=${vegan}&nuts=${nuts}&spiciness=${sicxare}`)
    }

  getAllBasket() {
    return this.http.get("https://restaurant.stepprojects.ge/api/Baskets/GetAll")
  }

  delateProduct(id: number) {
    return this.http.delete(`https://restaurant.stepprojects.ge/api/Baskets/DeleteProduct/${id}`)
  }

  updateBasket(product: any) {
    return this.http.put("https://restaurant.stepprojects.ge/api/Baskets/UpdateBasket", product)
  }

  removeFromBasket(id: number) {
    return this.http.delete(`https://restaurant.stepprojects.ge/api/Baskets/DeleteProduct/${id}`);
  }

  addToBasketCustom(product: { productId: number, quantity: number, price: number }) {
    return this.http.post("https://restaurant.stepprojects.ge/api/Baskets/AddToBasket", product);
  }

  detailId: number = 0

  register(form:any) {
    return this.http.post("https://rentcar.stepprojects.ge/api/Users/register", form)
  }

  login(form: any) {
    return this.http.post("https://rentcar.stepprojects.ge/api/Users/login", form)
  }

  enigmaV2: boolean = false

  enigmaV3: any
}
