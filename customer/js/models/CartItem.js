export class CartItem {
  constructor(product, quantity = 1) {
    this.product = product;
    this.quantity = Number(quantity) || 1;
  }

  tinhTien() {
    return this.product.price * this.quantity;
  }
}
