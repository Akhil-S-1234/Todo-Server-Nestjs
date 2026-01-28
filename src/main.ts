/**
 * MAIN APPLICATION ENTRY POINT
 * ============================
 * Imports:
 *  - NestFactory: Core factory to create NestJS application instances
 *  - AppModule: Root module containing all imports, controllers, and providers
 *  - ValidationPipe: Global middleware for DTO validation
 *
 * Methods & Use Cases:
 *  1. async function bootstrap()
 *     - Main application initialization function
 *     - Async: Uses async/await for asynchronous operations
 *     - Use: Set up and start the entire NestJS application
 *
 *  2. NestFactory.create(AppModule)
 *     - Creates NestJS application instance
 *     - Parameter: AppModule - Root module to bootstrap
 *     - Returns: Promise<NestApplication> - Fully initialized app instance
 *     - Use: Instantiate the core NestJS application with all modules
 *     - Called first: Must be before any app configuration
 *
 *  3. app.useGlobalPipes(new ValidationPipe({ whitelist: true }))
 *     - Registers global middleware/pipes
 *     - ValidationPipe: Validates incoming request data
 *       - Validates all @Body() data against DTOs
 *       - Throws 400 Bad Request on validation failure
 *     - { whitelist: true }: Options for ValidationPipe
 *       - Removes any extra properties not in DTO
 *       - Ensures only expected fields are processed
 *     - Use: Apply validation to all incoming requests across app
 *     - Called after app creation
 *
 *  4. process.env.PORT ?? 3000
 *     - Ternary operator: Fallback value
 *     - process.env.PORT: Read PORT from environment variables
 *     - ?? 3000: If PORT not set, use default 3000
 *     - Use: Allow port configuration via environment or default
 *
 *  5. await app.listen(port)
 *     - Starts HTTP server on specified port
 *     - Parameter: port number (default 3000)
 *     - Listens for incoming HTTP requests
 *     - Use: Start the application and accept requests
 *     - Called last: After all configuration complete
 *
 *  6. bootstrap()
 *     - Invokes the bootstrap function
 *     - Starts the entire application
 *     - Runs at server startup (when you run: npm run start:dev)
 *
 * Application Startup Flow:
 *  1. NestFactory.create(AppModule) - Load all modules, services, controllers
 *  2. app.useGlobalPipes() - Register validation middleware
 *  3. app.listen(port) - Start HTTP server
 *  4. Server ready to accept requests on http://localhost:3000
 *
 * Environment Variables:
 *  - PORT: Set via environment variable (optional)
 *    Example: set PORT=5000 (PowerShell on Windows)
 *    Then app listens on port 5000 instead of 3000
 */

import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  // Create NestJS application instance with AppModule
  const app = await NestFactory.create(AppModule);
  
  // Register global validation pipe for all routes
  app.useGlobalPipes(new ValidationPipe({ whitelist: true }));
  
  // Start HTTP server on PORT (default 3000)
  await app.listen(process.env.PORT ?? 3000);
}

// Start the application
bootstrap();
