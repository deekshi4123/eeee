import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema()
export class Product extends Document {
  @Prop() title: string;
  @Prop() price: string;
  @Prop() imageUrl: string;
  @Prop() sourceId: string;
}

export const ProductSchema = SchemaFactory.createForClass(Product);