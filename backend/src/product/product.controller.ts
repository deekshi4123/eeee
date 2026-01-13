import { Controller, Get } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Product } from './product.schema';
import { scrapeWorldOfBooks } from '../scrape/scrape.service';

@Controller('product')
export class ProductController {
  constructor(
    @InjectModel(Product.name) private readonly productModel: Model<Product>
  ) {}

  @Get('scrape')
  async scrape() {
    const targetUrl = 'https://www.wob.com/en-gb/category/fiction-books';
    
    console.log('--- Triggering Scrape ---');
    const scrapedData = await scrapeWorldOfBooks(targetUrl);
    
    if (scrapedData.length > 0) {
      await this.productModel.deleteMany({}); // Wipe old data
      await this.productModel.insertMany(scrapedData); // Save new data
      console.log('--- Data successfully saved to MongoDB ---');
    }

    return { 
      success: true,
      products: scrapedData 
    };
  }
}