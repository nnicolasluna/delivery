"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.User = void 0;
class User {
    id;
    email;
    password;
    isActive;
    createdAt;
    constructor(id, email, isActive, createdAt, password) {
        this.id = id;
        this.email = email;
        this.isActive = isActive;
        this.createdAt = createdAt;
        this.password = password;
    }
}
exports.User = User;
//# sourceMappingURL=user.entity.js.map