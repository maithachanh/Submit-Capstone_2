import { CartItem } from "./CartItem.js";

export class Cart {
  constructor(list = []) {
    this.mangGioHang = list;
  }

  timViTri(ma) {
    for (let i = 0; i < this.mangGioHang.length; i++) {
      if (String(this.mangGioHang[i].product.id) === String(ma)) {
        return i;
      }
    }
    return -1;
  }

  themGH(sp) {
    let viTri = this.timViTri(sp.id);
    if (viTri === -1) {
      let itemMoi = new CartItem(sp, 1);
      this.mangGioHang.push(itemMoi);
    } else {
      this.mangGioHang[viTri].quantity += 1;
    }
  }

  xoaGH(id) {
    let viTri = this.timViTri(id);
    if (viTri !== -1) {
      this.mangGioHang.splice(viTri, 1);
    }
  }

  capNhatSoLuong(id, sl) {
    let viTri = this.timViTri(id);
    if (viTri === -1) return;

    if (sl <= 0) {
      this.mangGioHang.splice(viTri, 1);
    } else {
      this.mangGioHang[viTri].quantity = sl;
    }
  }
}
