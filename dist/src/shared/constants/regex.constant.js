"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.REGEX = void 0;
exports.REGEX = {
    LETTER_AND_SPACE: /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s'-]+$/,
    PASSWORD: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^\w\s])[^\s]{8,}$/,
};
//# sourceMappingURL=regex.constant.js.map