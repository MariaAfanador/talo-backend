"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UsersStatus = exports.Intentions = exports.Gender = exports.SignupSource = void 0;
var SignupSource;
(function (SignupSource) {
    SignupSource["LOCAL"] = "local";
    SignupSource["GOOGLE"] = "google";
})(SignupSource || (exports.SignupSource = SignupSource = {}));
var Gender;
(function (Gender) {
    Gender["MALE"] = "male";
    Gender["FEMALE"] = "female";
    Gender["OTHER"] = "other";
})(Gender || (exports.Gender = Gender = {}));
var Intentions;
(function (Intentions) {
    Intentions["OFFERER"] = "offerer";
    Intentions["REQUESTER"] = "requester";
})(Intentions || (exports.Intentions = Intentions = {}));
var UsersStatus;
(function (UsersStatus) {
    UsersStatus["ENABLED"] = "enabled";
    UsersStatus["DISABLED"] = "disabled";
    UsersStatus["BLOCKED"] = "blocked";
    UsersStatus["DELETED"] = "deleted";
})(UsersStatus || (exports.UsersStatus = UsersStatus = {}));
//# sourceMappingURL=users.enum.js.map