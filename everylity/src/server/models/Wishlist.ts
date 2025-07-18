import { ObjectId } from 'mongodb';
import { getDB } from '../config/mongodb';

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
}
