import { ObjectId } from 'mongodb';

export interface IPropUserLogin {
  username?: string;
  email?: string;
  password: string;
}

export interface IPropUserRegister {
  name: string;
  username: string;
  email: string;
  password: string;
}

export interface IPropWishlistToggle {
  productId: ObjectId;
}
