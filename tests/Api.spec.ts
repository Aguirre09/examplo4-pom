import { test, expect } from '@playwright/test';

test.describe('ReqRes API Tests', () => {
  const baseURL = 'https://reqres.in';

  test('GET - List Users', async ({ request }) => {
    const response = await request.get(`${baseURL}/api/users?page=2`);
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.data).toBeDefined();
    expect(body.page).toBe(2);
  });

  test('POST - Create User', async ({ request }) => {
    const response = await request.post(`${baseURL}/api/users`, {
      data: {
        name: 'morpheus',
        job: 'leader'
      }
    });
    expect(response.status()).toBe(201);
    const body = await response.json();
    expect(body.name).toBe('morpheus');
    expect(body.id).toBeDefined();
  });
});



test('GET REQUEST', async ({ request }) => {
      const response = await request.get(`https://postman-echo.com/get?foo1=bar1&foo2=bar2`);
    expect(response.status()).toBe(200);
});

test('GET REQUEST con validación de parámetros', async ({ request }) => {
    // 1. Ejecución
        const response = await request.get('https://postman-echo.com/get', {
            params: {
                foo1: 'bar1',
                foo2: 'bar2'
            }
        });
    // 2. Validación de estado
    expect(response.status()).toBe(200);

    // 3. Validación de la "lógica" (Body)
    const body = await response.json();
    
    // Verificamos que la API nos devuelva los parámetros que enviamos
    expect(body.args.foo1).toBe('bar1');
    expect(body.args.foo2).toBe('bar2');
    
    // Un Senior también valida los headers o la URL de retorno
    expect(body.url).toContain('postman-echo.com/get');
});


// En Playwright, cuando usas el método request.post, 
// la propiedad para enviar un objeto JSON no se llama body, sino data.
test('POST RAW TEST', async ({ request }) => {
const response = await request.post('https://postman-echo.com/post', {
    data: {
        foo1: 'bar1',
        foo2: 'bar2'
    }
});
    expect(response.status()).toBe(200);
});
