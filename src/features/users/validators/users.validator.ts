import { UsersStatus } from '../../../shared/enums/users.enum';
import {
  UserBlockedException,
  UserDeletedException,
} from '../exceptions/users.exception';

export const validateUsersStatus = (status: UsersStatus) => {
  if (status === UsersStatus.BLOCKED) {
    throw new UserBlockedException();
  }
  if (status === UsersStatus.DELETED) {
    throw new UserDeletedException();
  }
};
