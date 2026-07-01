import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
	const app = await NestFactory.create(AppModule);
	const PORT = process.env.PORT || 3001;
	app.enableCors({
		origin: ['http://localhost:3000'],
		methods: 'GET,POST,PUT,DELETE',
		credentials: true,
	});
	await app.listen(PORT);
}
bootstrap().catch((err) => {
	console.error('Error while starting the server:', err);
	process.exit(1);
});
