import { test, expect } from '@playwright/test';
import { PracticeFormPage } from './pages/PracticeFormPage';
// Importamos el JSON. Asegúrate de que la ruta sea correcta relativa a este archivo
import users from '../datos/users.json' with { type: 'json' };
/**
 * Definimos la estructura de nuestro usuario para que TypeScript no se queje.
 * Esto elimina el error de 'string | undefined'.
 */
interface UserData {
  firstName: string;
  lastName: string;
  email: string;
  filePath: string;
}

// Forzamos a que 'users' se trate como una lista de nuestro modelo UserData
const testData = users as UserData[];

for (const user of testData) {
  test(`Probando formulario para: ${user.firstName}`, async ({ page }) => {
    const formPage = new PracticeFormPage(page);
    
    // 1. Navegación
    await page.goto('https://demoqa.com/automation-practice-form');
    
    // 2. Llenado del formulario (Usando el Page Object)
    await formPage.fillForm(user);
    
    /**
     * 3. Validación de Arquitecto:
     * El método .split('/').pop() extrae solo el nombre del archivo de la ruta.
     * Ejemplo: './data/cv.pdf' -> 'cv.pdf'
     */
    const fileName = user.filePath.split('/').pop() || '';
    
    // En DemoQA, el valor del archivo subido se refleja en el 'value' del input, 
    // pero a veces se muestra una ruta ficticia C:\fakepath\nombre.pdf
    await expect(formPage.uploadInput).toHaveValue(new RegExp(fileName));
    
    console.log(`Test completado exitosamente para: ${user.firstName}`);
  });
}