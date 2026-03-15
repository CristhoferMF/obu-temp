// z.ts o validation.ts
import { z } from 'zod';

// Configura Zod usando z.config() y la propiedad 'errorMap'
z.config({ ...z.locales.es() });

export { z };
