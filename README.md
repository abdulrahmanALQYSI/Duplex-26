# Duplex26

A double-layer encryption cipher combining Caesar and Vigenère ciphers for educational purposes.

**Live Demo:** [https://duplex-26.vercel.app](https://duplex-26.vercel.app)

## About

Duplex26 is a web application that demonstrates cryptographic concepts by combining two classical ciphers:

- **Caesar Cipher**: Shifts each letter by a fixed amount (0-25)
- **Vigenère Cipher**: Uses a keyword to shift each letter differently

The encryption formula: `Ciphertext = Vigenère(Caesar(Plaintext, shift), key)`

The decryption formula: `Plaintext = Caesar⁻¹(Vigenère⁻¹(Ciphertext, key), shift)`

## Features

- Encrypt and decrypt messages using the Duplex26 cipher
- User authentication with Supabase
- Save encryption/decryption history (authenticated users)
- Save favorite ciphertexts (authenticated users)
- Guest access for quick encryption/decryption
- Responsive design with dark theme

## Tech Stack

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS
- shadcn/ui components
- Supabase (Authentication & Database)
- C++ compiled to WebAssembly

## Why WebAssembly?

The core cipher algorithm is implemented in C++ and compiled to WebAssembly (WASM) using Emscripten. This architectural decision was made for several reasons:

1. **Performance**: C++ provides near-native execution speed for cryptographic operations, which is significantly faster than pure JavaScript implementations
2. **Educational Value**: Demonstrates how to integrate low-level languages with modern web applications
3. **Portability**: WebAssembly runs in all modern browsers without plugins, making the cipher accessible everywhere
4. **Code Reusability**: The same C++ implementation can be used in native applications or other platforms

The TypeScript fallback implementation (`src/lib/cipher/duplex26.ts`) ensures the application works even if WASM fails to load.

## Getting Started

First, install dependencies:

```bash
npm install
```

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Environment Variables

Create a `.env.local` file with:

```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

## Keeping Supabase Active

Supabase pauses free-tier projects after 7 days of inactivity. This project includes a GitHub Actions workflow that automatically pings the database every 5 days to prevent pausing.

### Setup GitHub Secrets

After pushing to GitHub, add these secrets in your repository settings (Settings > Secrets and variables > Actions):

1. `SUPABASE_URL` - Your Supabase project URL
2. `SUPABASE_ANON_KEY` - Your Supabase anon/public key

The workflow will run automatically on schedule, or you can trigger it manually from the Actions tab.

## Authors

- **Mira Nizar Mohammad Saleh**
- **Abdulrahman Hisham Alqaysi** - [GitHub](https://github.com/abdulrahmanALQYSI)

## License

This project is for educational purposes.
