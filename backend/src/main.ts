async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors();
  // Listen on the port provided by the host or 3001 locally
  await app.listen(process.env.PORT || 3001, '0.0.0.0'); 
}