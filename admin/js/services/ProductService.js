const BASE_URL = "https://6b17dea0130972d84bdcabdb.mockapi.io/products";

export class ProductService {
  getListProduct() {
    return axios({
      url: BASE_URL,
      method: "GET",
    });
  }

  addProduct(product) {
    return axios({
      url: BASE_URL,
      method: "POST",
      data: product,
    });
  }

  updateProduct(id, product) {
    return axios({
      url: `${BASE_URL}/${id}`,
      method: "PUT",
      data: product,
    });
  }

  deleteProduct(id) {
    return axios({
      url: `${BASE_URL}/${id}`,
      method: "DELETE",
    });
  }
}
