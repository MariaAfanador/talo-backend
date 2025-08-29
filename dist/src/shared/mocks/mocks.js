"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.mockSignInResponse = exports.mockRequestUser = exports.mockSignupSource = exports.mockIntentions = exports.mockRefreshToken = exports.mockAccessToken = exports.mockTokenVersion = exports.mockEmail = exports.mockId = void 0;
const users_enum_1 = require("../enums/users.enum");
exports.mockId = '24sd4f3a-2c4b-4e5b-b8f1-0a2c3d4f5e6g';
exports.mockEmail = 'ws@mail.com';
exports.mockTokenVersion = 0;
exports.mockAccessToken = 'mockAccessToken';
exports.mockRefreshToken = 'mockRefreshToken';
exports.mockIntentions = [users_enum_1.Intentions.OFFERER, users_enum_1.Intentions.REQUESTER];
exports.mockSignupSource = users_enum_1.SignupSource.LOCAL;
exports.mockRequestUser = {
    id: exports.mockId,
    email: exports.mockEmail,
    intentions: exports.mockIntentions,
    tokenVersion: exports.mockTokenVersion,
    signupSource: exports.mockSignupSource,
};
exports.mockSignInResponse = {
    email: exports.mockEmail,
    accessToken: exports.mockAccessToken,
    refreshToken: exports.mockRefreshToken,
    signupSource: exports.mockSignupSource,
};
//# sourceMappingURL=mocks.js.map