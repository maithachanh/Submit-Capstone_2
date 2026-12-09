export class Product {
  constructor(id, name, price, screen, blackCamera, frontCamera, img, desc, type) {
    this.id = id;
    this.name = name;
    this.price = Number(price) || 0;
    this.screen = screen;
    this.blackCamera = blackCamera;
    this.frontCamera = frontCamera;
    this.img = img;
    this.desc = desc;
    this.type = type;
  }
}
