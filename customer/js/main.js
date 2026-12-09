import { Product } from "./models/Product.js";
import { CartItem } from "./models/CartItem.js";
import { Cart } from "./models/Cart.js";
import { ProductService } from "./services/ProductService.js";

const CART_KEY = "CAPSTONE_PHONE_PC_CART";
const DEFAULT_IMG = "https://placehold.co/400x300?text=No+Image";

const productService = new ProductService();
let products = [];
let cart = [];
const gioHang = new Cart(cart);

const productListEl = document.getElementById("productList");
const cartBodyEl = document.getElementById("cartBody");
const filterTypeEl = document.getElementById("filterType");
const totalQtyEl = document.getElementById("totalQty");
const totalPriceEl = document.getElementById("totalPrice");
const headerCartCountEl = document.getElementById("headerCartCount");
const mobileQtyEl = document.getElementById("mobileQty");
const mobileTotalEl = document.getElementById("mobileTotal");

const cartBoxEl = document.getElementById("cartBox");
const btnCloseCartEl = document.getElementById("btnCloseCart");
const btnHeaderCartEl = document.getElementById("btnHeaderCart");
const btnOpenMobileCartEl = document.getElementById("btnOpenMobileCart");
const btnMenuEl = document.getElementById("btnMenu");
const navbarMenuEl = document.getElementById("navbarMenu");
const checkoutModalEl = document.getElementById("checkoutModal");
const notifyBoxEl = document.getElementById("notifyBox");

let isCartMobileOpen = false;
let isMenuOpen = false;

function formatTien(so) {
  return Number(so || 0).toLocaleString("vi-VN") + " đ";
}

function showNotify(text) {
  notifyBoxEl.textContent = text;
  notifyBoxEl.classList.remove("hidden");
  setTimeout(() => {
    notifyBoxEl.classList.add("hidden");
  }, 2200);
}

// Lưu và lấy giỏ hàng từ localStorage
function setLocalStorage() {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

function getLocalStorage() {
  let data = localStorage.getItem(CART_KEY);
  if (!data) return;

  try {
    let arr = JSON.parse(data);
    cart = arr.map((item) => {
      let sp = new Product(
        item.product.id,
        item.product.name,
        item.product.price,
        item.product.screen,
        item.product.blackCamera,
        item.product.frontCamera,
        item.product.img,
        item.product.desc,
        item.product.type
      );
      return new CartItem(sp, item.quantity);
    });
    gioHang.mangGioHang = cart;
  } catch (err) {
    cart = [];
    gioHang.mangGioHang = cart;
  }
}

// Xử lý responsive bằng JavaScript
function handleResponsive() {
  let width = window.innerWidth;

  // Thay đổi số cột danh sách sản phẩm theo chiều rộng màn hình
  if (width < 640) {
    productListEl.className = "grid grid-cols-1 gap-4";
  } else {
    productListEl.className = "grid grid-cols-2 gap-4";
  }

  if (width >= 1024) {
    // Màn hình lớn: hiển thị giỏ hàng bên phải, hiện menu
    isCartMobileOpen = false;
    cartBoxEl.className = "lg:col-span-5";
    btnCloseCartEl.classList.add("hidden");
    navbarMenuEl.classList.remove("hidden");
    document.body.classList.remove("pb-16");
  } else {
    // Màn hình nhỏ: thu gọn menu và chuyển giỏ hàng thành popup khi bấm mở
    document.body.classList.add("pb-16");
    if (isMenuOpen) {
      navbarMenuEl.classList.remove("hidden");
    } else {
      navbarMenuEl.classList.add("hidden");
    }

    if (isCartMobileOpen) {
      cartBoxEl.className =
        "fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4 overflow-y-auto";
      btnCloseCartEl.classList.remove("hidden");
    } else {
      cartBoxEl.className = "hidden";
      btnCloseCartEl.classList.add("hidden");
    }
  }
}

// Hiển thị danh sách sản phẩm bằng thẻ div
function renderProducts(list) {
  if (!list || list.length === 0) {
    productListEl.innerHTML = `
      <div class="col-span-full bg-white border border-gray-200 rounded-lg p-6 text-center text-gray-500">
        Không tìm thấy sản phẩm nào.
      </div>
    `;
    return;
  }

  let html = "";
  for (let i = 0; i < list.length; i++) {
    let sp = list[i];
    html += `
      <div class="bg-white border border-gray-200 rounded-lg shadow-sm p-4 flex flex-col justify-between">
        <div>
          <img
            src="${sp.img}"
            alt="${sp.name}"
            onerror="this.src='${DEFAULT_IMG}'"
            class="w-full h-44 object-contain mb-3 rounded bg-gray-50 p-2"
          />
          <span class="inline-block bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded mb-2 uppercase">
            ${sp.type}
          </span>
          <h3 class="text-base font-bold text-gray-900 mb-1">${sp.name}</h3>
          <p class="text-lg font-bold text-red-600 mb-2">${formatTien(sp.price)}</p>
          <p class="text-xs text-gray-600 mb-3">${sp.desc}</p>
          <ul class="text-xs text-gray-700 space-y-1 border-t pt-2 mb-4">
            <li><strong>Màn hình:</strong> ${sp.screen}</li>
            <li><strong>Camera sau / GPU:</strong> ${sp.blackCamera}</li>
            <li><strong>Camera trước / CPU:</strong> ${sp.frontCamera}</li>
          </ul>
        </div>
        <button
          type="button"
          data-id="${sp.id}"
          class="btn-add-cart w-full text-white bg-blue-600 hover:bg-blue-700 font-medium rounded-lg text-sm px-4 py-2 cursor-pointer"
        >
          Thêm vào giỏ
        </button>
      </div>
    `;
  }
  productListEl.innerHTML = html;
}

// Render giỏ hàng với thẻ tr
function renderCart() {
  if (cart.length === 0) {
    cartBodyEl.innerHTML = `
      <tr>
        <td colspan="4" class="px-3 py-6 text-center text-gray-500">
          Giỏ hàng đang trống.
        </td>
      </tr>
    `;
    totalQtyEl.textContent = "0";
    totalPriceEl.textContent = formatTien(0);
    headerCartCountEl.textContent = "0";
    mobileQtyEl.textContent = "0";
    mobileTotalEl.textContent = formatTien(0);
    return;
  }

  let html = "";
  let tongSoLuong = 0;
  let tongTien = 0;

  for (let i = 0; i < cart.length; i++) {
    let item = cart[i];
    let sp = item.product;
    let thanhTien = item.tinhTien();
    tongSoLuong += item.quantity;
    tongTien += thanhTien;

    html += `
      <tr class="bg-white hover:bg-gray-50">
        <td class="px-3 py-2.5">
          <div class="flex items-center gap-2">
            <img
              src="${sp.img}"
              alt="${sp.name}"
              onerror="this.src='${DEFAULT_IMG}'"
              class="w-9 h-9 object-contain rounded border p-0.5 shrink-0"
            />
            <div>
              <p class="font-medium text-gray-900">${sp.name}</p>
              <p class="text-gray-500">${formatTien(sp.price)}</p>
            </div>
          </div>
        </td>
        <td class="px-2 py-2.5 text-center">
          <div class="inline-flex items-center gap-1">
            <button
              type="button"
              data-id="${sp.id}"
              class="btn-dec px-2 py-0.5 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded font-bold cursor-pointer"
            >-</button>
            <span class="px-1.5 font-semibold text-gray-900">${item.quantity}</span>
            <button
              type="button"
              data-id="${sp.id}"
              class="btn-inc px-2 py-0.5 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded font-bold cursor-pointer"
            >+</button>
          </div>
        </td>
        <td class="px-3 py-2.5 text-right font-semibold text-gray-900 whitespace-nowrap">
          ${formatTien(thanhTien)}
        </td>
        <td class="px-2 py-2.5 text-center">
          <button
            type="button"
            data-id="${sp.id}"
            class="btn-remove text-white bg-red-500 hover:bg-red-600 text-xs px-2 py-1 rounded cursor-pointer"
          >
            Xóa
          </button>
        </td>
      </tr>
    `;
  }

  cartBodyEl.innerHTML = html;
  totalQtyEl.textContent = tongSoLuong;
  totalPriceEl.textContent = formatTien(tongTien);
  headerCartCountEl.textContent = tongSoLuong;
  mobileQtyEl.textContent = tongSoLuong;
  mobileTotalEl.textContent = formatTien(tongTien);
}

// Thêm sản phẩm vào giỏ hàng
function themVaoGio(id) {
  let spTimThay = products.find((p) => String(p.id) === String(id));
  if (!spTimThay) return;

  gioHang.themGH(spTimThay);
  setLocalStorage();
  renderCart();
  showNotify("Đã thêm " + spTimThay.name + " vào giỏ!");
}

// Tăng giảm số lượng sản phẩm
function thayDoiSoLuong(id, delta) {
  let viTri = gioHang.timViTri(id);
  if (viTri === -1) return;

  let slMoi = cart[viTri].quantity + delta;
  gioHang.capNhatSoLuong(id, slMoi);
  setLocalStorage();
  renderCart();
}

// Xóa sản phẩm khỏi giỏ hàng
function xoaSanPhamGio(id) {
  gioHang.xoaGH(id);
  setLocalStorage();
  renderCart();
}

// Lọc sản phẩm theo loại (onchange)
function locSanPham() {
  let loai = filterTypeEl.value.toLowerCase();
  if (loai === "all") {
    renderProducts(products);
    return;
  }

  let ketQua = [];
  for (let i = 0; i < products.length; i++) {
    if (String(products[i].type).toLowerCase() === loai) {
      ketQua.push(products[i]);
    }
  }
  renderProducts(ketQua);
}

// Sự kiện
filterTypeEl.addEventListener("change", locSanPham);

productListEl.addEventListener("click", (e) => {
  let btn = e.target.closest(".btn-add-cart");
  if (btn) {
    themVaoGio(btn.dataset.id);
  }
});

cartBodyEl.addEventListener("click", (e) => {
  let btnInc = e.target.closest(".btn-inc");
  let btnDec = e.target.closest(".btn-dec");
  let btnRemove = e.target.closest(".btn-remove");

  if (btnInc) thayDoiSoLuong(btnInc.dataset.id, 1);
  if (btnDec) thayDoiSoLuong(btnDec.dataset.id, -1);
  if (btnRemove) xoaSanPhamGio(btnRemove.dataset.id);
});

document.getElementById("btnClearCart").addEventListener("click", () => {
  cart.length = 0;
  setLocalStorage();
  renderCart();
  showNotify("Đã xóa toàn bộ giỏ hàng!");
});

document.getElementById("btnCheckout").addEventListener("click", () => {
  if (cart.length === 0) {
    showNotify("Giỏ hàng đang trống!");
    return;
  }
  let tongTienText = totalPriceEl.textContent;
  cart.length = 0;
  setLocalStorage();
  renderCart();
  isCartMobileOpen = false;
  handleResponsive();

  document.getElementById("checkoutMsg").textContent =
    "Cảm ơn bạn đã mua hàng! Tổng tiền đã thanh toán: " + tongTienText;
  checkoutModalEl.classList.remove("hidden");
});

document.getElementById("btnCloseCheckout").addEventListener("click", () => {
  checkoutModalEl.classList.add("hidden");
});

btnHeaderCartEl.addEventListener("click", () => {
  if (window.innerWidth < 1024) {
    isCartMobileOpen = true;
    handleResponsive();
  } else {
    cartBoxEl.scrollIntoView({ behavior: "smooth" });
  }
});

btnOpenMobileCartEl.addEventListener("click", () => {
  isCartMobileOpen = true;
  handleResponsive();
});

btnCloseCartEl.addEventListener("click", () => {
  isCartMobileOpen = false;
  handleResponsive();
});

btnMenuEl.addEventListener("click", () => {
  isMenuOpen = !isMenuOpen;
  handleResponsive();
});

window.addEventListener("resize", handleResponsive);

// Khởi chạy trang
async function init() {
  getLocalStorage();
  renderCart();
  handleResponsive();

  try {
    let res = await productService.getListProduct();
    products = res.data.map(
      (item) =>
        new Product(
          item.id,
          item.name,
          item.price,
          item.screen,
          item.blackCamera,
          item.frontCamera,
          item.img,
          item.desc,
          item.type
        )
    );
    renderProducts(products);
  } catch (err) {
    console.log("Lỗi gọi API:", err);
    productListEl.innerHTML = `
      <p class="text-red-500 col-span-full">Không tải được danh sách sản phẩm từ API.</p>
    `;
  }
}

init();
