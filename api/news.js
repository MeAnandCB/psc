// Vercel function. It reuses the request handling of the local server, so both behave the same.
import { createServer } from '../server.mjs';

// Only /tmp can be written to on Vercel.
const server = createServer({ cacheDir: '/tmp/psc-cache' });

export default (req, res) => server.emit('request', req, res);
