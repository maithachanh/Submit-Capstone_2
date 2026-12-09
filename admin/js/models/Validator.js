export class Validator {
  kiemTraRong(value, idErr, mess) {
    let errEl = document.getElementById(idErr);
    if (value.trim() === "") {
      errEl.textContent = mess;
      errEl.classList.remove("hidden");
      return false;
    }
    errEl.textContent = "";
    errEl.classList.add("hidden");
    return true;
  }

  kiemTraGia(value, idErr) {
    let errEl = document.getElementById(idErr);
    if (value.trim() === "") {
      errEl.textContent = "Vui lòng nhập giá sản phẩm!";
      errEl.classList.remove("hidden");
      return false;
    }
    let gia = Number(value);
    if (isNaN(gia) || gia <= 0) {
      errEl.textContent = "Giá sản phẩm phải là số lớn hơn 0!";
      errEl.classList.remove("hidden");
      return false;
    }
    errEl.textContent = "";
    errEl.classList.add("hidden");
    return true;
  }

  kiemTraLinkAnh(value, idErr) {
    let errEl = document.getElementById(idErr);
    if (value.trim() === "") {
      errEl.textContent = "Vui lòng nhập link hình ảnh!";
      errEl.classList.remove("hidden");
      return false;
    }
    if (!value.startsWith("http://") && !value.startsWith("https://")) {
      errEl.textContent = "Link ảnh phải bắt đầu bằng http:// hoặc https://";
      errEl.classList.remove("hidden");
      return false;
    }
    errEl.textContent = "";
    errEl.classList.add("hidden");
    return true;
  }

  clearErrors() {
    let ids = [
      "err-name",
      "err-price",
      "err-type",
      "err-screen",
      "err-blackCamera",
      "err-frontCamera",
      "err-img",
      "err-desc",
    ];
    for (let i = 0; i < ids.length; i++) {
      let el = document.getElementById(ids[i]);
      if (el) {
        el.textContent = "";
        el.classList.add("hidden");
      }
    }
  }
}
