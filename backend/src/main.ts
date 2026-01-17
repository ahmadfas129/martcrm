import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';
import { UsersService } from './modules/users/users.service';
import { UserRole } from './database/entities/user.entity';
import * as bcrypt from 'bcrypt';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    rawBody: true, // Required for Stripe webhooks
  });

  // Enable CORS for frontend
  app.enableCors({
    origin: [
      process.env.FRONTEND_URL || 'http://localhost:3000',
      'http://127.0.0.1:3000',
    ],
    credentials: true,
  });

  // Global validation pipe
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
    }),
  );

  // Seed admin user
  const usersService = app.get(UsersService);
  const adminEmail = 'admin@martcrm.com';
  const adminPassword = '@Abc123456';
  const adminUser = await usersService.findByEmail(adminEmail);

  if (!adminUser) {
    const user = await usersService.create(
      adminEmail,
      adminPassword,
      'Admin',
      'User',
    );
    await usersService.update(user.id, { role: UserRole.ADMIN });
    console.log('🌱 Admin user created successfully');
  } else {
    // Ensure admin role and reset password
    const hashedPassword = await bcrypt.hash(adminPassword, 10);
    await usersService.update(adminUser.id, {
      role: UserRole.ADMIN,
      password: hashedPassword,
      isActive: true,
    });
    console.log('🌱 Admin user updated successfully');
  }

  const port = process.env.BACKEND_PORT || 3001;
  await app.listen(port);
  console.log(`🚀 MartCRM Backend is running on: http://localhost:${port}`);
}
bootstrap();
