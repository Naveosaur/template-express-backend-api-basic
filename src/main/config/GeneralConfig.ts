const data = {
  NODE_ENV: process.env.NODE_ENV,
  SERVER_PORT: process.env.SERVER_PORT,
  API_TOKEN: process.env.API_TOKEN,
  SSO_URI: process.env.SSO_URI
};

export default {
  ...data,
};
