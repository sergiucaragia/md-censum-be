import 'reflect-metadata';
import * as fs from 'fs';
import * as path from 'path';
import * as yaml from 'js-yaml';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors();

  const config = new DocumentBuilder()
    .setTitle('Census RPL 2024 — Moldova API')
    .setVersion('1.0.0')
    .setDescription(
      'API REST pentru datele Recensământului Populației și Locuințelor 2024 din Republica Moldova.\n\n' +
      '**CUATM-uri utile:**\n' +
      '- `0000000` — Republica Moldova (național)\n' +
      '- `0100000` — Mun. Chișinău\n' +
      '- `0200000` — Mun. Bălți\n\n' +
      'Folosiți `GET /api/locations` pentru lista completă de CUATM-uri.',
    )
    .addServer('http://localhost:3000', 'Local dev')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  const yamlPath = path.resolve(process.cwd(), 'openapi.yaml');
  fs.writeFileSync(yamlPath, yaml.dump(document, { lineWidth: -1 }), 'utf8');
  console.log(`openapi.yaml updated at ${yamlPath}`);

  const port = process.env.PORT || 3000;
  await app.listen(port, () => {
    console.log(`Server listening on port ${port}`);
  });

  // Run seed after DB is ready (DatabaseService already waited for connection)
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const { seedIfEmpty } = require('../scripts/seed-db');
  await seedIfEmpty();
}

bootstrap();
