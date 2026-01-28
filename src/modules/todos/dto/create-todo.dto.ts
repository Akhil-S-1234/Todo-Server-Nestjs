// Data Validation :
// title - Must be a string (required)
// completed - Must be boolean (optional)
// Uses class-validator decorators to validate incoming request data

/**
 * CREATE TODO DTO (Data Transfer Object)
 * =====================================
 * Imports:
 *  - @IsString, @IsBoolean, @IsOptional: Validation decorators from class-validator
 *
 * Validation Methods & Use Cases:
 *  1. @IsString() Decorator
 *     - Validates property is a string type
 *     - Applied to: title field
 *     - Error: Throws validation error if not a string
 *     - Use: Ensure title is string data type
 *
 *  2. @IsBoolean() Decorator
 *     - Validates property is a boolean type (true/false)
 *     - Applied to: completed field
 *     - Error: Throws validation error if not boolean
 *     - Use: Ensure completed is boolean value
 *
 *  3. @IsOptional() Decorator
 *     - Makes field optional in request body
 *     - Applied to: completed field
 *     - Means: completed can be omitted from request
 *     - Default: undefined if not provided (schema sets default: false)
 *     - Use: Allow client to skip optional fields
 *
 * Request Validation Flow:
 *  1. Client sends POST request to /todos with JSON body
 *  2. NestJS validates body against CreateTodoDto schema
 *  3. @IsString() checks title is string
 *  4. @IsBoolean() + @IsOptional() checks completed (if provided)
 *  5. If validation fails: Returns 400 Bad Request with error details
 *  6. If validation passes: DTO object sent to controller method
 *
 * Example Valid Requests:
 *  { \"title\": \"Buy groceries\" }
 *  { \"title\": \"Buy groceries\", \"completed\": false }
 *  { \"title\": \"Buy groceries\", \"completed\": true }
 *
 * Example Invalid Requests (will be rejected):
 *  { \"title\": 123 }  // title must be string
 *  { \"completed\": \"false\" }  // completed must be boolean, not string
 *  { }  // missing required title field
 */

import { IsBoolean, IsOptional, IsString } from 'class-validator';

export class CreateTodoDto {
    @IsString()
    title: string;

    @IsBoolean()
    @IsOptional()
    completed?: boolean;
}