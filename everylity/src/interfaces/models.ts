import { ObjectId } from 'mongodb';

export interface IModelUser {
  _id: ObjectId;
  name: string;
  username: string;
  email: string;
}

export interface IModelProduct {
  _id: ObjectId;
  name: string;
  slug: string;
  description: string;
  excerpt: string;
  price: number;
  tags: string[];
  thumbnail: string;
  images: string[];
  author: string;
  createdAt: string;
  updatedAt: string;
}

export interface IModelWishlist {
  _id: ObjectId;
  userId: ObjectId;
  productId: ObjectId;
  createdAt: string;
  updatedAt: string;
  product: IModelProduct;
}
