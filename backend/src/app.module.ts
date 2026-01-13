import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ProductModule } from './product/product.module'; // Import your module
import { NavigationModule } from './navigation/navigation.module';

@Module({
  imports: [
    MongooseModule.forRoot('mongodb://127.0.0.1:27017/product_explorer'),
    ProductModule,    // <--- Ensure this is here
    NavigationModule, // <--- Ensure this is here
  ],
})
export class AppModule {}