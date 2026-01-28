// Database Schema :
// Defines the Todo model structure in MongoDB
// Fields:
// title (string) - Required field
// completed (boolean) - Defaults to false
// timestamps - Auto-adds createdAt and updatedAt fields

/**
 * TODO SCHEMA
 * ===========
 * Imports:
 *  - @Prop, @Schema, SchemaFactory: Decorators and factory from @nestjs/mongoose
 *  - Document: Base class from mongoose for document types
 *
 * Methods & Use Cases:
 *  1. @Schema({ timestamps: true }) Decorator
 *     - Marks class as Mongoose schema
 *     - timestamps: true - Auto-adds createdAt and updatedAt fields
 *     - Use: To define the MongoDB document structure
 *
 *  2. extends Document
 *     - Inheritance from Mongoose Document class
 *     - Provides methods like .save(), .toJSON(), etc.
 *     - Use: To make Todo objects behave like Mongoose documents
 *
 *  3. @Prop({ required: true }) Decorator
 *     - Marks property as schema field
 *     - required: true - Field is mandatory in database
 *     - title field - Must be provided when creating todo
 *     - Use: To define required fields in schema
 *
 *  4. @Prop({ default: false }) Decorator
 *     - Marks property as schema field
 *     - default: false - Auto-sets to false if not provided
 *     - completed field - Starts as false for new todos
 *     - Use: To define optional fields with default values
 *
 *  5. SchemaFactory.createForClass(Todo)
 *     - Factory Method: Converts decorated class to Mongoose schema
 *     - Returns: Mongoose schema instance ready for database
 *     - Use: To create actual MongoDB schema from class definition
 *
 * Database Fields:
 *  - _id: MongoDB auto-generated ID (inherited)
 *  - title: string (required) - Todo text
 *  - completed: boolean (default: false) - Completion status
 *  - createdAt: Date (auto-generated) - Creation timestamp
 *  - updatedAt: Date (auto-generated) - Last update timestamp
 */

import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ timestamps: true })
export class Todo extends Document {
    @Prop({ required: true })
    title: string;

    @Prop({ default: false })
    completed: boolean;
}

export const TodoSchema = SchemaFactory.createForClass(Todo);