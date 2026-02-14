import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserModule } from './infrastructure/modules/user.module';
import { RoleModule } from './infrastructure/modules/role.module';
import { AuthModule } from './infrastructure/modules/auth.module';
import { ProfileModule } from './infrastructure/modules/profile.module';
import { CourierModule } from './infrastructure/modules/courier.module';
import { MerchantModule } from './infrastructure/modules/merchant.module';
import { ProductModule } from './infrastructure/modules/product.module';
import { ProductCategoryModule } from './infrastructure/modules/product-category.module';
import { OrderModule } from './infrastructure/modules/order.module';

@Module({
  imports: [
    UserModule,
    RoleModule,
    AuthModule,
    ProfileModule,
    CourierModule,
    MerchantModule,
    ProductModule,
    ProductCategoryModule,
    OrderModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
