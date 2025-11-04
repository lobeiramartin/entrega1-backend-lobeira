import ProductModel from '../models/Product.model.js';

export default class ProductDAO {
  async getAll({ limit = 10, page = 1, sort, query }) {
    const filter = {};

    if (query) {
      if (query === 'true' || query === 'false') {
        filter.status = query === 'true';
      } else {
        filter.category = query;
      }
    }

    const options = {
      limit,
      page,
      sort: sort ? { price: sort === 'asc' ? 1 : -1 } : {},
      lean: true
    };

    return await ProductModel.paginate(filter, options);
  }

  async getById(id) {
    return await ProductModel.findById(id).lean();
  }

  async addProduct(data) {
    return await ProductModel.create(data);
  }

  async updateProduct(id, updates) {
    return await ProductModel.findByIdAndUpdate(id, updates, { new: true }).lean();
  }

  async deleteProduct(id) {
    await ProductModel.findByIdAndDelete(id);
    return { deleted: id };
  }
}