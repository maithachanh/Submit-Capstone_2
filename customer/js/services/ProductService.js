const BASE_URL = "https://6b17dea0130972d84bdcabdb.mockapi.io/products";

export class ProductService {
  getListProduct() {
    return axios({
      url: BASE_URL,
      method: "GET",
    });
  }
}
