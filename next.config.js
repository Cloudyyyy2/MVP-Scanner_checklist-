/** @type {import('next').NextConfig} */
const withPWA = require('next-pwa')({
    dest: 'public',
    register: true,
    skipWaiting: true,
    disable: process.env.NODE_ENV === 'development'
});

const nextConfig = {
    reactStrictMode: false, // Strict mode can cause double-invocations in dev which confuses Tesseract worker init
};

module.exports = withPWA(nextConfig);
