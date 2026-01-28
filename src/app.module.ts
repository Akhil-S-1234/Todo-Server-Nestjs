/**
 * APP MODULE - Root Module
 * ========================
 * Imports:
 *  - @Module: NestJS decorator to define the root module
 *  - @nestjs/mongoose: Mongoose integration for MongoDB
 *  - TodosModule: Feature module for todos functionality
 *
 * Methods & Use Cases:
 *  1. MongooseModule.forRoot()
 *     - Initializes Mongoose connection globally
 *     - Parameter: MongoDB connection string (mongodb://host:port/database)
 *     - Connection: mongodb://127.0.0.1:27017/todo
 *     - Use: Establishes connection to MongoDB at application startup
 *     - Called once in root module
 *
 *  2. @Module() Decorator
 *     - Defines the root module structure
 *     - imports: [MongooseModule.forRoot(), TodosModule]
 *       - MongooseModule.forRoot(): Global MongoDB connection
 *       - TodosModule: Import feature modules
 *     - Use: Bootstrap the entire application with all modules and connections
 *
 * Module Structure:
 *  AppModule (Root)
 *    ├── MongooseModule.forRoot() - Global Database Connection
 *    └── TodosModule (Feature Module)
 *        ├── TodosController
 *        ├── TodosService
 *        └── TodosRepository
 *
 * Note:
 *  - AppModule is imported in main.ts via NestFactory.create(AppModule)
 *  - All other modules inherit the database connection from forRoot()
 *  - Feature modules use forFeature() to register their schemas
 */

import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { TodosModule } from './modules/todos/todos.module';

@Module({
  imports: [
    // Load environment variables from .env file
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env'
    }),
    // Global MongoDB connection - initialized once at app startup
    MongooseModule.forRoot(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/todo'),
    // Feature modules
    TodosModule
  ]
})
export class AppModule {}