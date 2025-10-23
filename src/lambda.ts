// ===================================
// IMPORTANTE: Cargar polyfills PRIMERO
// ===================================
import './init';

import { NestFactory } from '@nestjs/core';
import { ExpressAdapter } from '@nestjs/platform-express';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';
import { Context, APIGatewayProxyEvent, APIGatewayProxyResult } from 'aws-lambda';

// Importar con require
const express = require('express');
const serverlessExpress = require('@vendia/serverless-express');

let cachedServer: any;

// ===================================
// BOOTSTRAP NEST APP
// ===================================
async function bootstrap() {
  if (!cachedServer) {
    console.log('🚀 Inicializando NestJS para Lambda...');

    const expressApp = express();
    const adapter = new ExpressAdapter(expressApp);

    const app = await NestFactory.create(AppModule, adapter, {
      logger: ['error', 'warn', 'log'],
    });

    app.enableCors({
      origin: '*',
      methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
      allowedHeaders: ['Content-Type', 'Authorization', 'x-api-key'],
      credentials: true,
    });

    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
      }),
    );

    app.setGlobalPrefix('api');

    await app.init();

    console.log('✅ NestJS inicializado correctamente');

    // Crear handler de serverless-express
    cachedServer = serverlessExpress({ app: expressApp });
  }

  return cachedServer;
}

// ===================================
// PROCESAR EVENTO PARA REMOVER STAGE
// ===================================
function processEvent(event: any): any {
  // API Gateway v2 usa rawPath, v1 usa path
  const originalPath = event.rawPath || event.path || '/';
  const stage = event.requestContext?.stage;

  console.log('🔍 Debug - originalPath:', originalPath);
  console.log('🔍 Debug - stage:', stage);

  let newPath = originalPath;

  if (stage && originalPath.startsWith(`/${stage}`)) {
    // Remover el stage del path
    newPath = originalPath.substring(`/${stage}`.length) || '/';
    console.log(`🔄 Transformando path: ${originalPath} → ${newPath}`);
  }

  // Crear un nuevo evento con el path modificado
  // Necesitamos tanto path como rawPath para compatibilidad
  return {
    ...event,
    path: newPath,
    rawPath: newPath,
  };
}

// ===================================
// HANDLER PARA AWS LAMBDA
// ===================================
export const handler = async (
  event: any,
  context: Context,
): Promise<APIGatewayProxyResult> => {
  console.log('📨 Lambda Handler invocada');
  console.log('Path:', event.path);
  console.log('RawPath:', event.rawPath);
  console.log('Method:', event.httpMethod || event.requestContext?.http?.method);
  console.log('Stage:', event.requestContext?.stage);

  context.callbackWaitsForEmptyEventLoop = false;

  try {
    // Procesar el evento para remover el stage
    const processedEvent = processEvent(event);

    const server = await bootstrap();
    return server(processedEvent, context);
  } catch (error) {
    console.error('❌ Error en Lambda:', error);
    return {
      statusCode: 500,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        message: 'Error interno del servidor',
        error: error.message || String(error),
      }),
    };
  }
};
