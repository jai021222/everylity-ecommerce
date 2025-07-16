import { IPropUserLogin, IPropUserRegister } from '@/interfaces/props';
import { getDB } from '../config/mongodb';
import { userSchema } from '@/schemas/userSchema';
import { comparePass, hashPass } from '../helpers/bcrypt';
import CustomError from '../helpers/customError';
import { signToken } from '../helpers/jwt';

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
  static async login(payload: IPropUserLogin) {
    if (!payload || !payload.email || !payload.password) {
      throw new CustomError('Email and password is required', 400);
    }
    const collection = this.getCollection();

    const user = await collection.findOne({ email: payload.email });
    if (!user) {
      throw new CustomError('Invalid email/pasword', 401);
    }

    const compare = comparePass(payload.password, user.password);
    if (!compare) {
      throw new CustomError('Invalid email/pasword', 401);
    }

    const access_token = signToken({ _id: user._id });
    return access_token;
  }
}
