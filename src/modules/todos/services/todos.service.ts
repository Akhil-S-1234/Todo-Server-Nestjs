/**
 * TODOS SERVICE
 * =============
 * Imports:
 *  - @Injectable: Marks class as a provider for dependency injection
 *  - NotFoundException: Built-in exception for 404 errors
 *  - TodosRepository: Data access layer
 *  - CreateTodoDto: Data validation object
 *
 * Methods & Use Cases:
 *  1. @Injectable() Decorator
 *     - Marks class as a NestJS provider
 *     - Makes it available for dependency injection
 *     - Use: To make service available to controllers and other services
 *
 *  2. constructor(private readonly _todosRepo: TodosRepository)
 *     - Dependency Injection: NestJS injects TodosRepository
 *     - _todosRepo: Private readonly property to access repository methods
 *     - Use: To access database operations
 *
 *  3. create(dto: CreateTodoDto)
 *     - Business Logic: Accepts DTO and passes to repository
 *     - Returns: Newly created todo document
 *     - Use: Create a new todo in database
 *     - Calls: repository.create()
 *
 *  4. getTodos()
 *     - Business Logic: Calls repository to fetch all todos
 *     - Returns: Array of all todos
 *     - Use: Retrieve all todos from database
 *     - Calls: repository.findAll()
 *
 *  5. async updateTodo(id: string)
 *     - Business Logic: Updates todo and handles errors
 *     - async/await: Waits for database operation to complete
 *     - Error Handling: Throws NotFoundException if todo not found
 *     - Returns: Updated todo document
 *     - Use: Partially update a todo (marks completed: true)
 *     - Calls: repository.update()
 *
 *  6. async deleteTodo(id: string)
 *     - Business Logic: Deletes todo and handles errors
 *     - async/await: Waits for database operation to complete
 *     - Error Handling: Throws NotFoundException if todo not found
 *     - Returns: Success message object
 *     - Use: Delete a todo from database
 *     - Calls: repository.delete()
 *
 *  7. throw new NotFoundException()
 *     - Exception Handling: Throws HTTP 404 error
 *     - Sends: Error message to client
 *     - Use: When todo ID doesn't exist
 */

import { Injectable, NotFoundException } from "@nestjs/common"; 
import { TodosRepository } from "../repositories/todos.repository";
import { CreateTodoDto } from "../dto/create-todo.dto";

@Injectable()
export class TodosService {
    constructor(private readonly _todosRepo: TodosRepository) {}

    create(dto: CreateTodoDto) {
        return this._todosRepo.create(dto);
    }

    getTodos() {
        return this._todosRepo.findAll();
    }

    async updateTodo(id: string) {
        const updatedTodo = await this._todosRepo.update(id);
        if (!updatedTodo) {
            throw new NotFoundException(`Todo with ID ${id} not found`);
        }
        return updatedTodo;
    }

    async deleteTodo(id: string) {
        const deletedTodo = await this._todosRepo.delete(id);
        if (!deletedTodo) {
            throw new NotFoundException(`Todo with ID ${id} not found`);
        }
        return { message : 'Todo deleted successfully'};
    }
}