import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { CONFIG_MODULE } from './config/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TYPEORM_MODULE } from './config/typeorm';
import { AuthModule } from './features/auth/auth.module';
import { UsersModule } from './features/users/users.module';
import { CategoriesModule } from './features/categories/categories.module';
import { CountriesModule } from './features/countries/countries.module';
import { CitiesModule } from './features/cities/cities.module';
import { StatesModule } from './features/states/states.module';
import { MessagesModule } from './features/messages/messages.module';
import { JobsModule } from './features/jobs/jobs.module';
import { ReviewsModule } from './features/reviews/reviews.module';

@Module({
  imports: [
    ConfigModule.forRoot(CONFIG_MODULE),
    TypeOrmModule.forRootAsync(TYPEORM_MODULE),
    AuthModule,
    CountriesModule,
    StatesModule,
    CitiesModule,
    CategoriesModule,
    UsersModule,
    JobsModule,
    MessagesModule,
    ReviewsModule,
  ],
})
export class AppModule {}
