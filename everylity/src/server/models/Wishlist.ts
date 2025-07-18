import { ObjectId } from 'mongodb';
import { getDB } from '../config/mongodb';
import CustomError from '../helpers/customError';

export default class Wishlist {
  static getCollection() {
    const db = getDB();
    const collection = db.collection('wishlists');

    return collection;
  }

  static async getWishlists(userId: string) {
    const collection = this.getCollection();
    const wishlists = await collection
      .aggregate([
        {
          $match: {
            userId: new ObjectId(userId)
          }
        },
        {
          $lookup: {
            from: 'products',
            localField: 'productId',
            foreignField: '_id',
            as: 'product'
          }
        },
        {
          $unwind: {
            path: '$product'
          }
        }
      ])
      .toArray();

    return wishlists;
  }
  static async addWishlist(userId: string, productId: string) {
    if (!userId || !productId) {
      throw new CustomError('Invalid input', 400);
    }

    const collection = this.getCollection();
    const wishlist = await collection.findOne({ userId: new ObjectId(userId), productId: new ObjectId(productId) });
    if (wishlist) {
      throw new CustomError('Product has already added to your wishlist', 400);
    }

    await collection.insertOne({
      userId: new ObjectId(userId),
      productId: new ObjectId(productId),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    });

    return 'Product successfully added to wishlist';
  }
  static async deleteWishlist(userId: string, productId: string) {
    if (!userId || !productId) {
      throw new CustomError('Invalid input', 400);
    }

    const collection = this.getCollection();
    const wishlist = await collection.findOne({ userId: new ObjectId(userId), productId: new ObjectId(productId) });
    if (!wishlist) {
      throw new CustomError('Wishlist not found', 400);
    }
    if (String(wishlist.userId) !== userId) {
      throw new CustomError('Wishlist access forbidden', 403);
    }

    await collection.deleteOne({ userId: new ObjectId(userId), productId: new ObjectId(productId) });

    return 'Wishlist successfully deleted';
  }
}
