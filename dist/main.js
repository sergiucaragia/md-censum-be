"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
require("reflect-metadata");
const fs = require("fs");
const path = require("path");
const yaml = require("js-yaml");
const core_1 = require("@nestjs/core");
const swagger_1 = require("@nestjs/swagger");
const app_module_1 = require("./app.module");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    app.enableCors();
    const config = new swagger_1.DocumentBuilder()
        .setTitle('Census RPL 2024 — Moldova API')
        .setVersion('1.0.0')
        .setDescription('API REST pentru datele Recensământului Populației și Locuințelor 2024 din Republica Moldova.\n\n' +
        '**CUATM-uri utile:**\n' +
        '- `0000000` — Republica Moldova (național)\n' +
        '- `0100000` — Mun. Chișinău\n' +
        '- `0200000` — Mun. Bălți\n\n' +
        'Folosiți `GET /api/locations` pentru lista completă de CUATM-uri.')
        .addServer('http://localhost:3000', 'Local dev')
        .build();
    const document = swagger_1.SwaggerModule.createDocument(app, config);
    const yamlPath = path.resolve(process.cwd(), 'openapi.yaml');
    fs.writeFileSync(yamlPath, yaml.dump(document, { lineWidth: -1 }), 'utf8');
    console.log(`openapi.yaml updated at ${yamlPath}`);
    const port = process.env.PORT || 3000;
    await app.listen(port, () => {
        console.log(`Server listening on port ${port}`);
    });
    const { seedIfEmpty } = require('../scripts/seed-db');
    await seedIfEmpty();
}
bootstrap();
//# sourceMappingURL=main.js.map