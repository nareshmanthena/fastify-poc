import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';

import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { User } from './interface/user.interface';


@Injectable()
export class UsersService {
  private users: User[] = [];
  private idCounter = 1;

  findAll(): User[] {
    return this.users;
  }

  findOne(id: number): User {
    const user = this.users.find((u) => u.id === id);
    if (!user) throw new NotFoundException(`User ${id} not found`);
    return user;
  }

  create(data: Omit<User, 'id'>): User {
     const user = this.users.find((u) => u.email === data.email);
     if(!user) {
         const newUser: User = { id: this.idCounter++, ...data };
         this.users.push(newUser);
         return newUser;
     }
     throw new ConflictException('Email already exists');
  }

  update(id: number, data: Partial<Omit<User, 'id'>>): User {
    const user = this.findOne(id);
    if(user.email === data.email) {
     throw new ConflictException('Email already exists');
    }
    Object.assign(user, data);
    return user;
  }

  remove(id: number): User {
    const index = this.users.findIndex((u) => u.id === id);
    if (index === -1) throw new NotFoundException(`User ${id} not found`);
    const removedUser = this.users[index];
    this.users.splice(index, 1);
    return removedUser;
  }
}
