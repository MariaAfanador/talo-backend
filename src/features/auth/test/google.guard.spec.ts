import { GoogleGuard } from '../guards/google.guard';

describe('GoogleGuard', () => {
  it('should be defined', () => {
    expect(new GoogleGuard()).toBeDefined();
  });
});
