import { IRequestUser } from '@/features/auth/interfaces/auth.interface';
import { Intentions, SignupSource } from '../enums/users.enum';

export const mockId = '24sd4f3a-2c4b-4e5b-b8f1-0a2c3d4f5e6g';
export const mockEmail = 'ws@mail.com';
export const mockTokenVersion = 0;
export const mockAccessToken = 'mockAccessToken';
export const mockRefreshToken = 'mockRefreshToken';
export const mockIntentions = [Intentions.OFFERER, Intentions.REQUESTER];
export const mockSignupSource = SignupSource.LOCAL;
export const mockRequestUser: Partial<IRequestUser> = {
  id: mockId,
  email: mockEmail,
  intentions: mockIntentions,
  tokenVersion: mockTokenVersion,
  signupSource: mockSignupSource,
};
export const mockSignInResponse = {
  email: mockEmail,
  accessToken: mockAccessToken,
  refreshToken: mockRefreshToken,
  signupSource: mockSignupSource,
};
