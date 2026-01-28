/**
 * TODOS REPOSITORY
 * ================
 * Imports:
 *  - @InjectModel: Injects Mongoose model for database operations
 *  - Model: Mongoose Model type from mongoose
 *  - Todo: Schema class definition
 *  - @Injectable: Marks class as provider
 *
 * Methods & Use Cases:
 *  1. @Injectable() Decorator
 *     - Marks class as a NestJS provider
 *     - Use: To make repository available for injection
 *
 *  2. @InjectModel(Todo.name) Decorator
 *     - Injects Mongoose Todo model into constructor
 *     - Todo.name: Gets model name dynamically
 *     - todoModel: Private property to access Mongoose methods
 *     - Use: To access MongoDB operations through Mongoose
 *
 *  3. create(data: Partial<Todo>)
 *     - Mongoose Method: this.todoModel.create()
 *     - Partial<Todo>: Accepts partial todo data
 *     - Returns: Newly created todo document
 *     - Use: Insert new todo into MongoDB collection
 *
 *  4. findAll(): Promise<Todo[]>
 *     - Mongoose Method: this.todoModel.find()
 *     - No parameters: Finds all documents
 *     - Returns: Promise resolving to array of todos
 *     - Use: Retrieve all todos from database
 *
 *  5. findById(id: string): Promise<Todo | null>
 *     - Mongoose Method: this.todoModel.findById()
 *     - id parameter: MongoDB document ID
 *     - Returns: Promise resolving to Todo or null
 *     - Use: Find a specific todo by ID
 *
 *  6. update(id: string): Promise<Todo | null>
 *     - Mongoose Method: this.todoModel.findByIdAndUpdate()
 *     - id parameter: MongoDB document ID
 *     - {completed: true}: Updates this field
 *     - Returns: Promise resolving to updated Todo or null
 *     - Use: Find and update todo, sets completed to true
 *
 *  7. delete(id: string): Promise<Todo | null>
 *     - Mongoose Method: this.todoModel.findByIdAndDelete()
 *     - id parameter: MongoDB document ID
 *     - Returns: Promise resolving to deleted Todo or null
 *     - Use: Find and delete a todo from database
 *
 * Mongoose Methods Explained:
 *  - create(): Inserts new document and returns it
 *  - find(): Retrieves all matching documents ([] if none)
 *  - findById(): Retrieves document by MongoDB _id (null if not found)
 *  - findByIdAndUpdate(): Finds, updates, and returns updated document
 *  - findByIdAndDelete(): Finds, deletes, and returns deleted document
 */

import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Todo } from '../schemas/todo.schema';
import { Injectable } from '@nestjs/common';

@Injectable()
export class TodosRepository {
    constructor(@InjectModel(Todo.name) private todoModel: Model<Todo>) {}

    create(data: Partial<Todo>) {
        return this.todoModel.create(data);
    }

    findAll(): Promise<Todo[]> {
        return this.todoModel.find();
    }

    findById(id: string): Promise<Todo | null> {
        return this.todoModel.findById(id);
    }
;
    update(id: string): Promise<Todo | null> {
         return this.todoModel.findByIdAndUpdate(id, {completed: true}, { new: true });
    }

    delete(id: string): Promise<Todo | null> {
        return this.todoModel.findByIdAndDelete(id);
    }
}