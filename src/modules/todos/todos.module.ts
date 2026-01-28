/**
 * TODOS MODULE
 * ============
 * Imports:
 *  - @Module: NestJS decorator to define a module
 *  - @nestjs/mongoose: Mongoose integration for NestJS
 *  - Todo, TodoSchema: Database schema definition
 *  - TodosController: Handles HTTP requests/responses
 *  - TodosService: Business logic layer
 *  - TodosRepository: Database operations layer
 *
 * Methods & Use Cases:
 *  1. MongooseModule.forFeature()
 *     - Registers local feature schemas
 *     - Makes Todo schema available for injection in this module
 *     - Use: To connect Mongoose models to NestJS providers
 *
 *  2. @Module() Decorator
 *     - Defines the module structure
 *     - imports: Register external modules/schemas
 *     - controllers: Register HTTP controllers
 *     - providers: Register services for dependency injection
 *     - Use: To organize and structure a feature module
 */

import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Todo, TodoSchema } from './schemas/todo.schema';
import { TodosController } from './controllers/todos.controller';
import { TodosService } from './services/todos.service';
import { TodosRepository } from './repositories/todos.repository';

@Module({ 
    imports: [
        // Register Todo schema for this module
        MongooseModule.forFeature([{ name: Todo.name, schema: TodoSchema }])
    ],
    controllers: [TodosController],
    providers: [TodosService, TodosRepository],
})
export class TodosModule {}

