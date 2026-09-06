"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.genOtp = void 0;
const genOtp = () => {
    return Math.floor(100000 + Math.random() * 900000).toString();
};
exports.genOtp = genOtp;
