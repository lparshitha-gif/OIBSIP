# Northstar Login Authentication Demo — OIBSIP Level 2

A front-end registration, login and protected-dashboard demonstration using HTML, CSS and vanilla JavaScript.

## Features
- Registration with email validation and password rules (8+ characters and at least one number)
- Duplicate email detection
- SHA-256 password digest using the browser Web Crypto API (not plaintext storage)
- Generic incorrect-credentials message
- Protected dashboard redirect and logout
- Basic required-field validation

## Run
Because Web Crypto requires a secure context, run through localhost (for example, VS Code Live Server) or HTTPS. Open `register.html` to create an account.

## Important security limitation
This is an educational client-side demonstration, **not production authentication**. SHA-256 is a general-purpose hash, not a password-hashing algorithm designed to resist guessing; client-side localStorage can be modified and browser code cannot securely enforce access control. A real system must use a trusted server, TLS, salted password hashing such as Argon2id/bcrypt/scrypt, server-managed sessions and appropriate protections. Do not enter real or reused passwords.
