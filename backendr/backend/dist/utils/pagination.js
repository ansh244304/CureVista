"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getPagination = void 0;
const getPagination = (page, limit) => {
    const skip = (page - 1) * limit;
    return {
        skip,
        take: limit
    };
};
exports.getPagination = getPagination;
