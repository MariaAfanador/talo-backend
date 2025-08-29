import { Test, TestingModule } from '@nestjs/testing';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { JwtProvider } from '../providers/jwt-provider/jwt-provider';

describe('JwtProvider', () => {
  let provider: JwtProvider;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        JwtProvider,
        {
          provide: JwtService,
          useValue: {
            sign: jest.fn(),
            verify: jest.fn(),
          },
        },
        {
          provide: ConfigService,
          useValue: {
            get: jest.fn(),
          },
        },
      ],
    }).compile();

    provider = module.get<JwtProvider>(JwtProvider);
  });

  it('should be defined', () => {
    expect(provider).toBeDefined();
  });
});
