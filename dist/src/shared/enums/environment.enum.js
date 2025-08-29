"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NodeEnv = exports.Environment = void 0;
var Environment;
(function (Environment) {
    Environment["DB_HOST"] = "DB_HOST";
    Environment["DB_USER"] = "DB_USER";
    Environment["DB_PASSWORD"] = "DB_PASSWORD";
    Environment["DB_PORT"] = "DB_PORT";
    Environment["DB_NAME"] = "DB_NAME";
    Environment["TOKEN_SECRET"] = "TOKEN_SECRET";
    Environment["TOKEN_SECRET_EXPIRATION_TIME"] = "TOKEN_SECRET_EXPIRATION_TIME";
    Environment["TOKEN_REFRESH_SECRET"] = "TOKEN_REFRESH_SECRET";
    Environment["TOKEN_REFRESH_SECRET_EXPIRATION_TIME"] = "TOKEN_REFRESH_SECRET_EXPIRATION_TIME";
    Environment["GOOGLE_CLIENT_ID"] = "GOOGLE_CLIENT_ID";
    Environment["GOOGLE_CLIENT_SECRET"] = "GOOGLE_CLIENT_SECRET";
})(Environment || (exports.Environment = Environment = {}));
var NodeEnv;
(function (NodeEnv) {
    NodeEnv["DEVELOPMENT"] = "development";
    NodeEnv["QA"] = "qa";
    NodeEnv["PREPRODUCTION"] = "preproduction";
    NodeEnv["PRODUCTION"] = "production";
})(NodeEnv || (exports.NodeEnv = NodeEnv = {}));
//# sourceMappingURL=environment.enum.js.map