import { readFileSync } from 'node:fs';
import { join } from 'node:path';

// Inlined so the social-card renderer needs no network request.
export const OG_LOGO_SRC = `data:image/png;base64,${readFileSync(
  join(process.cwd(), 'public/images/flowstacklab-logo.png'),
  'base64'
)}`;
