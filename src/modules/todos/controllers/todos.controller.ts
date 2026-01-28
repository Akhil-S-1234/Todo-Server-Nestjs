/**
 * TODOS CONTROLLER
 * ================
 * Imports:
 *  - @Controller, @Get, @Post, @Patch, @Delete: HTTP route decorators
 *  - @Body: Extracts and validates request body using DTO
 *  - @Param: Extracts URL parameters
 *  - TodosService: Business logic provider
 *  - CreateTodoDto: Data Transfer Object for validation
 *
 * Methods & Use Cases:
 *  1. @Controller('todos')
 *     - Creates base route path /todos
 *     - All methods inherit this prefix
 *     - Use: To define the controller and its base route
 *
 *  2. @Post() - createTodo()
 *     - Route: POST /todos
 *     - @Body(): Extracts request body and validates with CreateTodoDto
 *     - Returns: Created todo document
 *     - Use: Create a new todo item
 *
 *  3. @Get() - getTodos()
 *     - Route: GET /todos
 *     - Returns: Array of all todos from database
 *     - Use: Retrieve all todo items
 *
 *  4. @Patch(':id') - updateTodo()
 *     - Route: PATCH /todos/:id
 *     - @Param('id'): Extracts :id from URL
 *     - Returns: Updated todo document
 *     - Use: Partially update a specific todo (mark as completed)
 *
 *  5. @Delete(':id') - deleteTodo()
 *     - Route: DELETE /todos/:id
 *     - @Param('id'): Extracts :id from URL
 *     - Returns: Success message
 *     - Use: Delete a specific todo
 *
 *  6. constructor(private readonly service: TodosService)\n *     - Dependency Injection: NestJS injects TodosService automatically
 *     - Use: To access service methods in all controller methods
 */

import { Controller, Get, Post, Patch, Delete, Body, Param } from '@nestjs/common';
import { TodosService } from '../services/todos.service';
import { CreateTodoDto } from '../dto/create-todo.dto';

@Controller('todos') 
export class TodosController {
    constructor(private readonly service: TodosService) {}

    @Post()
    createTodo(@Body() dto: CreateTodoDto) {
        return this.service.create(dto);
    }

    @Get()
    getTodos() {
        return this.service.getTodos();
    }

    @Patch(':id')
    updateTodo(@Param('id') id: string) {
        return this.service.updateTodo(id);
    }

    @Delete(':id')
    deleteTodo(@Param('id') id: string) {
        return this.service.deleteTodo(id);
    }
}