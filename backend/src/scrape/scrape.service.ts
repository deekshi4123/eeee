import { PlaywrightCrawler } from 'crawlee';

export interface ScrapedProduct {
  title: string;
  price: string;
  imageUrl: string | null;
  sourceId: string;
}

export async function scrapeWorldOfBooks(url: string): Promise<ScrapedProduct[]> {
  const results: ScrapedProduct[] = [];

  const crawler = new PlaywrightCrawler({
    launchContext: {
      launchOptions: {
        headless: false, // Opens browser so you can verify it sees the books
      },
    },
    requestHandler: async ({ page }) => {
      console.log(`Navigating to: ${url}`);
      
      // Wait for the specific product grid to load
      await page.waitForLoadState('networkidle');
      
      // This broad selector finds containers that look like product cards
      const selector = 'div[class*="product-card"], .product-card, [data-testid*="product"]';
      
      await page.waitForSelector(selector, { timeout: 20000 }).catch(() => {
        console.log("Could not find product cards. The site might be blocking the automated browser.");
      });

      const products = await page.$$eval(selector, (items) =>
        items.map((item) => {
          // Look for title in headings or specific title classes
          const titleEl = item.querySelector('h2, h3, [class*="title"], [data-testid*="title"]');
          // Look for price in bold text or price classes
          const priceEl = item.querySelector('[class*="price"], .amount, b, strong');
          // Look for the main product image
          const imgEl = item.querySelector('img') as HTMLImageElement;

          return {
            title: titleEl?.textContent?.trim() || 'Book Title',
            price: priceEl?.textContent?.trim() || 'N/A',
            imageUrl: imgEl?.src && imgEl.src.startsWith('http') ? imgEl.src : null,
            sourceId: Math.random().toString(36).substring(2, 9),
          };
        })
      );
      
      // Filter out empty results
      const validProducts = products.filter(p => p.title !== 'Book Title');
      console.log(`✅ Scraper successfully found ${validProducts.length} books.`);
      results.push(...(validProducts as ScrapedProduct[]));
    },
    maxRequestsPerCrawl: 1,
  });

  await crawler.run([url]);
  return results;
}