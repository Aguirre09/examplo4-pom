import { test, expect } from '@playwright/test';
import { LoginPage } from './pages/LoginPage';

test.describe('Pruebas de Autenticación - SauceDemo', () => {

  test('Debe permitir el ingreso con el usuario estándar', async ({ page }) => {
    const loginPage = new LoginPage(page);
    // 1. Extraemos las credenciales del sistema (GitHub Secrets o archivo .env)
    // El 'standard_user' es un respaldo (fallback) por si la variable está vacía
    const usuario = process.env.USER_NAME || 'standard_user';
    const clave = process.env.PASSWORD || 'secret_sauce';
    await loginPage.navigate();
// 3. Ejecutamos el login con las variables seguras
    await loginPage.login(usuario, clave);

    // Validación de Arquitecto: ¿Llegamos a la página correcta?
    await expect(page).toHaveURL(/inventory.html/);
  });

  test('Debe mostrar un error con credenciales inválidas', async ({ page }) => {
    const loginPage = new LoginPage(page);
    
    await loginPage.navigate();
    await loginPage.login('usuario_falso', 'clave123');

    // Validación de mensaje de error
    await expect(loginPage.errorMessage).toContainText('Username and password do not match');
  });

});