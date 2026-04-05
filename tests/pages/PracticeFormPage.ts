import { Page, Locator } from '@playwright/test';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

// Magia de Node.js para rutas en ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export class PracticeFormPage {
  // 1. Definición de tipos de los Locators (Esto es lo que te faltaba)
  readonly page: Page;
  readonly firstNameInput: Locator;
  readonly uploadInput: Locator;
  readonly submitButton: Locator;

  // 2. El Constructor que inicializa los elementos
  constructor(page: Page) {
    this.page = page;
    this.firstNameInput = page.getByPlaceholder('First Name');
    this.uploadInput = page.locator('#uploadPicture');
    this.submitButton = page.locator('#submit');
  }


async fillForm(user: any) {
    // 1. Llenamos el nombre para validar que la página respondió
    await this.firstNameInput.fill(user.firstName);

    /**
     * SOLUCIÓN MAESTRA: 
     * 'process.cwd()' apunta siempre a la carpeta donde abres la terminal (la raíz).
     * Como tu ruta es 'examplo4-pom/datos/foto_perfil.png', 
     * al estar parado en 'examplo4-pom', solo necesitamos entrar a 'datos'.
     */
    const filePath = path.join(process.cwd(), 'datos', 'foto_perfil.png');

    console.log('--- VALIDACIÓN DE RUTA ---');
    console.log('Buscando en:', filePath);

    // 2. Verificación física con 'fs'
    if (fs.existsSync(filePath)) {
      console.log('✅ ¡ARCHIVO ENCONTRADO!');
      await this.uploadInput.setInputFiles(filePath);
    } else {
      // Si falla, listamos qué ve Node para corregir el tiro
      const contenidoRaiz = fs.readdirSync(process.cwd());
      throw new Error(`❌ ERROR: No veo la carpeta 'datos' en la raíz. En la raíz veo: [${contenidoRaiz.join(', ')}]`);
    }
  }

}