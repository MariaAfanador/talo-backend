import { Test, TestingModule } from '@nestjs/testing';
import { AuthService } from '../services/auth.service';
import { JwtProvider } from '@/features/auth/providers/jwt-provider/jwt-provider';
import {
  mockAccessToken,
  mockId,
  mockRefreshToken,
  mockRequestUser,
  mockTokenVersion,
} from '@/shared/mocks/mocks';

type TSpyOnService = {
  jwtProvider: JwtProvider;
};

describe('AuthService', () => {
  let service: AuthService;
  let spyOnService: TSpyOnService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        {
          provide: JwtProvider,
          useValue: {
            generateTokens: jest.fn(),
          },
        },
      ],
    }).compile();

    service = module.get<AuthService>(AuthService);
    spyOnService = service as unknown as TSpyOnService;
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should call generateTokens with correct parameters', () => {
    const generateTokensSpy = jest
      .spyOn(spyOnService.jwtProvider, 'generateTokens')
      .mockReturnValue({
        accessToken: mockAccessToken,
        refreshToken: mockRefreshToken,
      });
    service.signIn(mockRequestUser);
    expect(generateTokensSpy).toHaveBeenCalledWith(mockId, mockTokenVersion);
  });

  it('me() should return the correct user data', () => {
    const result = service.me(mockRequestUser);
    expect(result).toEqual({ email: mockRequestUser.email });
  });
});
