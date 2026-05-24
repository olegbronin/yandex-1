import { Request, Response } from 'express';
import User from '../models/user';

const ERROR_CODE_BAD_REQUEST = 400;
const ERROR_CODE_NOT_FOUND = 404;
const ERROR_CODE_INTERNAL_SERVER = 500;

// GET /users 
export const getUsers = async (req: Request, res: Response) => {
  try {
    const users = await User.find();
    res.status(200).json(users);
  } catch (error) {
    res.status(ERROR_CODE_INTERNAL_SERVER).json({ message: 'Ошибка на сервере' });
  }
};

// GET /users/:userId
export const getUserById = async (req: Request, res: Response) => {
  try {
    const { userId } = req.params;
    const user = await User.findById(userId);

    if (!user) {
      return res.status(ERROR_CODE_NOT_FOUND).json({ message: 'Пользователь не найден' });
    }

    res.status(200).json(user);
  } catch (error) {
    if (error instanceof Error && error.name === 'CastError') {
      return res.status(ERROR_CODE_BAD_REQUEST).json({ message: 'Передан некорректный _id пользователя' });
    }
    res.status(ERROR_CODE_INTERNAL_SERVER).json({ message: 'Ошибка на сервере' });
  }
};

// POST /users
export const createUser = async (req: Request, res: Response) => {
  try {
    const { name, about, avatar } = req.body;

    const user = await User.create({ name, about, avatar });
    res.status(201).json(user);
  } catch (error) {
    if (error instanceof Error && error.name === 'ValidationError') {
      return res.status(ERROR_CODE_BAD_REQUEST).json({ message: 'Переданы некорректные данные при создании пользователя' });
    }
    res.status(ERROR_CODE_INTERNAL_SERVER).json({ message: 'Ошибка на сервере' });
  }
};