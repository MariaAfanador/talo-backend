import { Test, TestingModule } from '@nestjs/testing';
import { JwtService } from '@nestjs/jwt';
import { AuthController } from '../controllers/auth.controller';
import { AuthService } from '../services/auth.service';
import {
  mockSignInResponse,
  mockEmail,
  mockRequestUser,
  mockAccessToken,
  mockRefreshToken,
} from '@/shared/mocks/mocks';

describe('AuthController', () => {
  let controller: AuthController;
  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AuthController],
      providers: [
        {
          provide: AuthService,
          useValue: {
            signIn: jest.fn().mockReturnValue(mockSignInResponse),
            me: jest.fn().mockReturnValue({
              email: mockEmail,
            }),
          },
        },
        {
          provide: JwtService,
          useValue: {
            refreshToken: jest.fn().mockReturnValue(mockSignInResponse),
          },
        },
      ],
    }).compile();

    controller = module.get<AuthController>(AuthController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should call signIn local method of AuthService', () => {
    const result = controller.local(mockRequestUser);
    expect(result).toEqual({
      email: mockEmail,
      accessToken: mockAccessToken,
      refreshToken: mockRefreshToken,
    });
  });

  it('should call signIn google method of AuthService', () => {
    const result = controller.google(mockRequestUser);
    expect(result).toEqual(mockSignInResponse);
  });

  it('should call me method of AuthService', () => {
    const result = controller.me(mockRequestUser);
    expect(result).toEqual({
      email: mockEmail,
    });
  });

  it('should call refreshToken method of JwtService', async () => {
    const result = await controller.refreshToken(mockRefreshToken);
    expect(result).toEqual(mockSignInResponse);
  });
});
