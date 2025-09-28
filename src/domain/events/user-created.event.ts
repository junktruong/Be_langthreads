import { User } from '../entities/user';

export class UserCreatedEvent {
  constructor(public readonly user: User) {}
}
