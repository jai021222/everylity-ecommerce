import { getDB } from '../config/mongodb';
import CustomError from '../helpers/customError';

export default class Product {
  static getCollection() {
    const db = getDB();
    const collection = db.collection('products');

    return collection;
  }

  static async getProducts(page: number = 1) {
    if (page < 1) {
      throw new CustomError('Page limit exceeded', 400);
    }
    const collection = this.getCollection();
    const allProducts = await collection.find().toArray();

    const limit: number = 8;
    const skip: number = (page - 1) * limit;
    const totalData: number = allProducts.length;
    const lastPage: number = Math.ceil(totalData / limit);

    if (page > lastPage) {
      throw new CustomError('Page limit exceeded', 400);
    }

    const datas = await collection
      .aggregate([
        {
          $skip: skip
        },
        {
          $limit: limit
        }
      ])
      .toArray();

    const currentData: number = datas.length;

    return { metadata: { page, lastPage, currentData, totalData }, datas };
  }
  static async searchProducts(search: string) {
    const collection = this.getCollection();
    const products = await collection.find({ name: { $regex: `${search}` } }).toArray();

    return { datas: products.length > 1 ? products : [] };
  }
  static async getProductBySlug(slug: string) {
    const collection = this.getCollection();
    const product = await collection.findOne({ slug });

    return product;
  }
}
