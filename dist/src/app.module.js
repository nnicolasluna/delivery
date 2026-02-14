"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const app_controller_1 = require("./app.controller");
const app_service_1 = require("./app.service");
const user_module_1 = require("./infrastructure/modules/user.module");
const role_module_1 = require("./infrastructure/modules/role.module");
const auth_module_1 = require("./infrastructure/modules/auth.module");
const profile_module_1 = require("./infrastructure/modules/profile.module");
const courier_module_1 = require("./infrastructure/modules/courier.module");
const merchant_module_1 = require("./infrastructure/modules/merchant.module");
const product_module_1 = require("./infrastructure/modules/product.module");
const product_category_module_1 = require("./infrastructure/modules/product-category.module");
const order_module_1 = require("./infrastructure/modules/order.module");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            user_module_1.UserModule,
            role_module_1.RoleModule,
            auth_module_1.AuthModule,
            profile_module_1.ProfileModule,
            courier_module_1.CourierModule,
            merchant_module_1.MerchantModule,
            product_module_1.ProductModule,
            product_category_module_1.ProductCategoryModule,
            order_module_1.OrderModule,
        ],
        controllers: [app_controller_1.AppController],
        providers: [app_service_1.AppService],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map