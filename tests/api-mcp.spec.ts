import { test, expect } from '@playwright/test';

// Playwright MCP-style API test using the `request` fixture.
// Configurable via environment variables:
// - TARGET_API (default: https://jsonplaceholder.typicode.com)
// - ENDPOINT (default: /posts/1)
// - METHOD (GET/POST/PUT/DELETE, default: GET)
// - PAYLOAD (JSON string for request body)
// - EXPECTED_STATUS (number, default: 200)
// - EXPECTED_BODY_CONTAINS (string, optional)
// - SCHEMA_PATH (path to a JSON schema file, optional)

const TARGET_API = process.env.TARGET_API || 'https://jsonplaceholder.typicode.com';
const ENDPOINT = process.env.ENDPOINT || '/posts/1';
const METHOD = (process.env.METHOD || 'GET').toUpperCase();
const PAYLOAD = process.env.PAYLOAD ? JSON.parse(process.env.PAYLOAD) : undefined;
const EXPECTED_STATUS = process.env.EXPECTED_STATUS ? Number(process.env.EXPECTED_STATUS) : 200;
const EXPECTED_BODY_CONTAINS = process.env.EXPECTED_BODY_CONTAINS || '';
const SCHEMA_PATH = process.env.SCHEMA_PATH || '';

// Try to require Ajv only if schema validation is requested.
let Ajv: any = null;
if (SCHEMA_PATH) {
  try {
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    Ajv = require('ajv');
  } catch (e) {
    Ajv = null;
  }
}

test.describe('Playwright MCP API test', () => {
  test('sends request, validates status and body, optionally validates schema', async ({ request }) => {
    const url = new URL(ENDPOINT, TARGET_API).toString();
    console.log(`Target URL: ${url}`);
    console.log(`Method: ${METHOD}`);
    if (PAYLOAD) console.log('Payload preview:', JSON.stringify(PAYLOAD).slice(0, 1000));

    const options: any = { method: METHOD };
    if (PAYLOAD) options.data = PAYLOAD;

    let response;
    try {
      response = await request.fetch(url, options);
    } catch (errAny) {
      const err = errAny as any;
      console.error('Network/request error:', err.message || err);
      throw err;
    }

    const status = response.status();
    console.log('Response status:', status);
    expect(status).toBe(EXPECTED_STATUS);

    const contentType = (response.headers() as any)['content-type'] || '';
    console.log('Content-Type header:', contentType);

    let body: any;
    if (contentType.includes('application/json')) {
      body = await response.json();
      console.log('Response JSON preview:', JSON.stringify(body).slice(0, 2000));
      expect(body).toBeTruthy();
    } else {
      body = await response.text();
      console.log('Response text preview:', body.slice(0, 2000));
      expect(body).toBeTruthy();
    }

    if (EXPECTED_BODY_CONTAINS) {
      const hay = typeof body === 'string' ? body : JSON.stringify(body);
      console.log(`Asserting response contains: ${EXPECTED_BODY_CONTAINS}`);
      expect(hay.includes(EXPECTED_BODY_CONTAINS)).toBe(true);
    }

    if (SCHEMA_PATH) {
      if (!Ajv) {
        console.warn('Ajv not installed or could not be required; skipping schema validation.');
      } else {
        let schema: any;
        try {
          // schema path is resolved relative to the repo root
          // eslint-disable-next-line @typescript-eslint/no-var-requires
          schema = require(SCHEMA_PATH);
        } catch (errAny) {
          const err = errAny as any;
          console.warn(`Failed to load schema at ${SCHEMA_PATH}:`, err.message || err);
          test.skip(true, `Schema not available at ${SCHEMA_PATH}`);
          return;
        }

        const ajv = new Ajv({ allErrors: true, strict: false });
        const validate = ajv.compile(schema);
        const valid = validate(body);
        if (!valid) {
          console.error('Schema validation errors:', validate.errors);
        }
        expect(valid, 'response should match JSON schema').toBe(true);
      }
    }
  });
});
