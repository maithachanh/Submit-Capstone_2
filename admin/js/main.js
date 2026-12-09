import { Product } from "./models/Product.js";
import { ProductService } from "./services/ProductService.js";
import { Validator } from "./models/Validator.js";

const DEFAULT_IMG = "https://placehold.co/200x200?text=No+Image";

const productService = new ProductService();
const validator = new Validator();

let listProduct = [];
let idXoa = null;
let isMenuOpen = false;

const tbodyProductEl = document.getElementById("tbodyProduct");
const tableWrapEl = document.getElementById("tableWrap");
const mobileWrapEl = document.getElementById("mobileWrap");
const searchNameEl = document.getElementById("searchName");
const filterTypeEl = document.getElementById("filterType");
const sortPriceEl = document.getElementById("sortPrice");
const alertBoxEl = document.getElementById("alertBox");

const productModalEl = document.getElementById("productModal");
const deleteModalEl = document.getElementById("deleteModal");
const productFormEl = document.getElementById("productForm");
const modalTitleEl = document.getElementById("modalTitle");
const btnSubmitEl = document.getElementById("btnSubmit");
const btnMenuEl = document.getElementById("btnMenu");
const navbarMenuEl = document.getElementById("navbarMenu");

const productIdEl = document.getElementById("productId");
const nameEl = document.getElementById("name");
const priceEl = document.getElementById("price");
const typeEl = document.getElementById("type");
const screenEl = document.getElementById("screen");
const blackCameraEl = document.getElementById("blackCamera");
const frontCameraEl = document.getElementById("frontCamera");
const imgEl = document.getElementById("img");
const descEl = document.getElementById("desc");

function formatTien(so) {
  return Number(so || 0).toLocaleString("vi-VN") + " đ";
}

function showAlert(mess, isError = false) {
  alertBoxEl.textContent = mess;
  alertBoxEl.classList.remove("hidden");
  if (isError) {
    alertBoxEl.className =
      "p-4 mb-4 text-sm text-red-800 rounded-lg bg-red-100 border border-red-300";
  } else {
    alertBoxEl.className =
      "p-4 mb-4 text-sm text-green-800 rounded-lg bg-green-100 border border-green-300";
  }

  setTimeout(() => {
    alertBoxEl.classList.add("hidden");
  }, 3000);
}

// Xử lý responsive bằng JavaScript
function handleResponsive() {
  if (window.innerWidth < 768) {
    tableWrapEl.classList.add("hidden");
    mobileWrapEl.classList.remove("hidden");
    if (isMenuOpen) {
      navbarMenuEl.classList.remove("hidden");
    } else {
      navbarMenuEl.classList.add("hidden");
    }
  } else {
    tableWrapEl.classList.remove("hidden");
    mobileWrapEl.classList.add("hidden");
    navbarMenuEl.classList.remove("hidden");
  }
}

// Lọc theo tên, loại và sắp xếp theo giá
function getFilteredAndSorted() {
  let keyword = searchNameEl.value.trim().toLowerCase();
  let loai = filterTypeEl.value.toLowerCase();
  let kieuSapXep = sortPriceEl.value;

  let ketQua = listProduct.filter((sp) => {
    let khopTen = sp.name.toLowerCase().includes(keyword);
    let khopLoai = loai === "all" || String(sp.type).toLowerCase() === loai;
    return khopTen && khopLoai;
  });

  if (kieuSapXep === "desc") {
    ketQua.sort((a, b) => b.price - a.price);
  } else if (kieuSapXep === "asc") {
    ketQua.sort((a, b) => a.price - b.price);
  }

  return ketQua;
}

// Render bảng và thẻ mobile
function renderTable() {
  let arr = getFilteredAndSorted();

  if (arr.length === 0) {
    tbodyProductEl.innerHTML = `
      <tr>
        <td colspan="7" class="px-4 py-8 text-center text-gray-500">
          Không tìm thấy sản phẩm nào.
        </td>
      </tr>
    `;
    mobileWrapEl.innerHTML = `
      <div class="bg-white border rounded-lg p-5 text-center text-gray-500 text-sm">
        Không tìm thấy sản phẩm nào.
      </div>
    `;
    return;
  }

  let htmlTable = "";
  let htmlMobile = "";

  for (let i = 0; i < arr.length; i++) {
    let sp = arr[i];

    htmlTable += `
      <tr class="bg-white hover:bg-gray-50">
        <td class="px-4 py-3 font-medium text-gray-900">${sp.id}</td>
        <td class="px-4 py-3">
          <img
            src="${sp.img}"
            alt="${sp.name}"
            onerror="this.src='${DEFAULT_IMG}'"
            class="w-14 h-14 object-contain rounded border p-1"
          />
        </td>
        <td class="px-4 py-3 font-semibold text-gray-900">${sp.name}</td>
        <td class="px-4 py-3 font-bold text-red-600 whitespace-nowrap">${formatTien(
          sp.price
        )}</td>
        <td class="px-4 py-3">
          <span class="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded uppercase">
            ${sp.type}
          </span>
        </td>
        <td class="px-4 py-3 text-xs text-gray-600 space-y-1 max-w-xs">
          <p><strong>Màn hình:</strong> ${sp.screen}</p>
          <p><strong>Cam sau / GPU:</strong> ${sp.blackCamera}</p>
          <p><strong>Cam trước / CPU:</strong> ${sp.frontCamera}</p>
          <p class="text-gray-500">${sp.desc}</p>
        </td>
        <td class="px-4 py-3 text-center whitespace-nowrap">
          <button
            type="button"
            data-id="${sp.id}"
            class="btn-edit text-white bg-yellow-500 hover:bg-yellow-600 text-xs font-medium px-3 py-1.5 rounded mr-1 cursor-pointer"
          >
            Sửa
          </button>
          <button
            type="button"
            data-id="${sp.id}"
            class="btn-delete text-white bg-red-600 hover:bg-red-700 text-xs font-medium px-3 py-1.5 rounded cursor-pointer"
          >
            Xóa
          </button>
        </td>
      </tr>
    `;

    htmlMobile += `
      <div class="bg-white border border-gray-200 rounded-lg p-4 shadow-sm space-y-2">
        <div class="flex items-center gap-3">
          <img
            src="${sp.img}"
            alt="${sp.name}"
            onerror="this.src='${DEFAULT_IMG}'"
            class="w-16 h-16 object-contain rounded border p-1"
          />
          <div>
            <span class="text-xs text-gray-400">ID: ${sp.id}</span>
            <h3 class="font-bold text-gray-900">${sp.name}</h3>
            <p class="font-bold text-red-600">${formatTien(sp.price)}</p>
          </div>
        </div>
        <div class="text-xs text-gray-600 space-y-1 border-t pt-2">
          <p><strong>Loại:</strong> ${sp.type}</p>
          <p><strong>Màn hình:</strong> ${sp.screen}</p>
          <p><strong>Cam sau / GPU:</strong> ${sp.blackCamera}</p>
          <p><strong>Cam trước / CPU:</strong> ${sp.frontCamera}</p>
          <p><strong>Mô tả:</strong> ${sp.desc}</p>
        </div>
        <div class="flex gap-2 pt-2">
          <button
            type="button"
            data-id="${sp.id}"
            class="btn-edit flex-1 text-white bg-yellow-500 hover:bg-yellow-600 text-xs font-medium py-2 rounded cursor-pointer"
          >
            Sửa
          </button>
          <button
            type="button"
            data-id="${sp.id}"
            class="btn-delete flex-1 text-white bg-red-600 hover:bg-red-700 text-xs font-medium py-2 rounded cursor-pointer"
          >
            Xóa
          </button>
        </div>
      </div>
    `;
  }

  tbodyProductEl.innerHTML = htmlTable;
  mobileWrapEl.innerHTML = htmlMobile;
}

// Lấy danh sách sản phẩm từ MockAPI
async function layDanhSachSanPham() {
  try {
    let res = await productService.getListProduct();
    listProduct = res.data.map(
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
    renderTable();
  } catch (err) {
    console.log("Lỗi lấy dữ liệu:", err);
    showAlert("Không thể tải danh sách sản phẩm từ API!", true);
  }
}

function kiemTraDuLieuForm() {
  let valid = true;
  valid &= validator.kiemTraRong(
    nameEl.value,
    "err-name",
    "Tên sản phẩm không được để trống!"
  );
  valid &= validator.kiemTraGia(priceEl.value, "err-price");
  valid &= validator.kiemTraRong(
    typeEl.value,
    "err-type",
    "Vui lòng chọn loại sản phẩm!"
  );
  valid &= validator.kiemTraRong(
    screenEl.value,
    "err-screen",
    "Thông số màn hình không được để trống!"
  );
  valid &= validator.kiemTraRong(
    blackCameraEl.value,
    "err-blackCamera",
    "Camera sau / GPU không được để trống!"
  );
  valid &= validator.kiemTraRong(
    frontCameraEl.value,
    "err-frontCamera",
    "Camera trước / CPU không được để trống!"
  );
  valid &= validator.kiemTraLinkAnh(imgEl.value, "err-img");
  valid &= validator.kiemTraRong(
    descEl.value,
    "err-desc",
    "Mô tả không được để trống!"
  );

  return Boolean(valid);
}

function openAddModal() {
  productFormEl.reset();
  productIdEl.value = "";
  validator.clearErrors();
  modalTitleEl.textContent = "Thêm sản phẩm mới";
  btnSubmitEl.textContent = "Thêm sản phẩm";
  productModalEl.classList.remove("hidden");
}

function openEditModal(id) {
  let sp = listProduct.find((item) => String(item.id) === String(id));
  if (!sp) return;

  validator.clearErrors();
  productIdEl.value = sp.id;
  nameEl.value = sp.name;
  priceEl.value = sp.price;
  typeEl.value = String(sp.type).toLowerCase();
  screenEl.value = sp.screen;
  blackCameraEl.value = sp.blackCamera;
  frontCameraEl.value = sp.frontCamera;
  imgEl.value = sp.img;
  descEl.value = sp.desc;

  modalTitleEl.textContent = "Cập nhật sản phẩm";
  btnSubmitEl.textContent = "Cập nhật";
  productModalEl.classList.remove("hidden");
}

function closeProductModal() {
  productModalEl.classList.add("hidden");
}

// Submit Thêm / Sửa sản phẩm
productFormEl.addEventListener("submit", async (e) => {
  e.preventDefault();

  if (!kiemTraDuLieuForm()) return;

  let id = productIdEl.value;
  let dataSP = {
    name: nameEl.value.trim(),
    price: Number(priceEl.value),
    screen: screenEl.value.trim(),
    blackCamera: blackCameraEl.value.trim(),
    frontCamera: frontCameraEl.value.trim(),
    img: imgEl.value.trim(),
    desc: descEl.value.trim(),
    type: typeEl.value.trim().toLowerCase(),
  };

  try {
    if (id === "") {
      await productService.addProduct(dataSP);
      showAlert("Thêm sản phẩm thành công!");
    } else {
      await productService.updateProduct(id, dataSP);
      showAlert("Cập nhật sản phẩm thành công!");
    }
    closeProductModal();
    await layDanhSachSanPham();
  } catch (err) {
    console.log("Lỗi lưu sản phẩm:", err);
    showAlert("Có lỗi xảy ra khi lưu sản phẩm!", true);
  }
});

// Xử lý nút Sửa / Xóa trên bảng và thẻ mobile
function handleTableClick(e) {
  let btnEdit = e.target.closest(".btn-edit");
  if (btnEdit) {
    openEditModal(btnEdit.dataset.id);
    return;
  }

  let btnDelete = e.target.closest(".btn-delete");
  if (btnDelete) {
    let sp = listProduct.find(
      (item) => String(item.id) === String(btnDelete.dataset.id)
    );
    if (!sp) return;
    idXoa = sp.id;
    document.getElementById("deleteName").textContent = sp.name;
    deleteModalEl.classList.remove("hidden");
  }
}

tbodyProductEl.addEventListener("click", handleTableClick);
mobileWrapEl.addEventListener("click", handleTableClick);

document
  .getElementById("btnConfirmDelete")
  .addEventListener("click", async () => {
    if (!idXoa) return;
    try {
      await productService.deleteProduct(idXoa);
      deleteModalEl.classList.add("hidden");
      idXoa = null;
      showAlert("Xóa sản phẩm thành công!");
      await layDanhSachSanPham();
    } catch (err) {
      console.log("Lỗi xóa sản phẩm:", err);
      showAlert("Xóa sản phẩm thất bại!", true);
    }
  });

document.getElementById("btnCancelDelete").addEventListener("click", () => {
  idXoa = null;
  deleteModalEl.classList.add("hidden");
});

document.getElementById("btnOpenAdd").addEventListener("click", openAddModal);
document
  .getElementById("btnCloseModal")
  .addEventListener("click", closeProductModal);
document
  .getElementById("btnCancelModal")
  .addEventListener("click", closeProductModal);

searchNameEl.addEventListener("input", renderTable);
filterTypeEl.addEventListener("change", renderTable);
sortPriceEl.addEventListener("change", renderTable);

btnMenuEl.addEventListener("click", () => {
  isMenuOpen = !isMenuOpen;
  handleResponsive();
});

window.addEventListener("resize", handleResponsive);

// Chạy khi mở trang
handleResponsive();
layDanhSachSanPham();
