
import app from './app.js';
import { env } from './Config/env.js';

app.listen(env.PORT, () => {
  console.log(`API running on http://localhost:${env.PORT}`);
});