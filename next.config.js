module.exports = {
  reactStrictMode: true,
  images: {
    domains: ['example.com'], // Replace with your image domain
  },
  env: {
    CUSTOM_API_URL: process.env.CUSTOM_API_URL || 'http://localhost:3000/api', // Example environment variable
  },
};