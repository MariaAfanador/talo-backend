"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RequestUser = exports.Auth = void 0;
const jwt_guard_1 = require("../guards/jwt.guard");
const common_1 = require("@nestjs/common");
const Auth = () => {
    return (0, common_1.applyDecorators)((0, common_1.UseGuards)(jwt_guard_1.JwtGuard));
};
exports.Auth = Auth;
exports.RequestUser = (0, common_1.createParamDecorator)((data, ctx) => {
    const request = ctx
        .switchToHttp()
        .getRequest();
    const user = request.user;
    if (data)
        return user?.[data];
    return user;
});
//# sourceMappingURL=auth.decorator.js.map