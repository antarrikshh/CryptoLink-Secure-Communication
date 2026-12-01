# CryptoLink – Secure Communication Simulator

CryptoLink is a frontend-only React + Vite educational simulator for Activity 2 of a Cryptography and Network Security PBL: simulating secure communication between Alice and Bob.

## Features

- Premium responsive dark cybersecurity dashboard.
- Real AES-256-GCM encryption and decryption using the browser Web Crypto API.
- Fresh random 256-bit keys and 96-bit IVs generated in memory.
- Correct-key decryption, wrong-key rejection, and ciphertext tampering rejection.
- Secure Communication, Encryption Lab, Attack Simulation, Security Analysis, How It Works, and Project Information modules.
- Session activity history, timestamps, notifications, validation, and TXT export.
- No backend, database, external API, or persistence of keys/plaintext.

## Run locally

Requires Node.js 18+.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. Build for production with `npm run build` and preview it with `npm run preview`.

## Educational scope

This is a local browser simulation, not a production messaging system. Actual network transmission, identity verification, independent key exchange, and secure persistent key management are intentionally outside the project scope.
