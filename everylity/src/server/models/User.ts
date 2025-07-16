import { IPropUserRegister } from '@/interfaces/props';
import { getDB } from '../config/mongodb';
import { userSchema } from '@/schemas/userSchema';
import { hashPass } from '../helpers/bcrypt';
import CustomError from '../helpers/customError';

export default class User {
  static getCollection() {
    const db = getDB();
    const collection = db.collection('users');

    return collection;
  }

  static async register(payload: IPropUserRegister) {
    userSchema.parse(payload);
    const collection = this.getCollection();

    const userByEmail = await collection.findOne({ email: payload.email });
    if (userByEmail) {
      throw new CustomError('Email has already taken', 400);
    }

    const userByUsername = await collection.findOne({ username: payload.username });
    if (userByUsername) {
      throw new CustomError('Username has already taken', 400);
    }

    payload.password = hashPass(payload.password);
    await collection.insertOne(payload);

    return 'User has successfully registered';
  }
}
