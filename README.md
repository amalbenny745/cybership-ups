# Cybership UPS Integration (NestJS)

## Overview

This project is a simple shipping carrier integration built with NestJS and TypeScript.
It connects to the UPS Rating API (mocked in tests) and returns normalized shipping rates.

The main goal was to design something clean and extendable so that more carriers (like FedEx or DHL) can be added later without rewriting everything.

---

## What it does

* Accepts a rate request (origin, destination, package details)
* Calls the UPS API (mocked)
* Returns normalized rate quotes
* Handles authentication using OAuth (with token reuse)
* Validates input before processing
* Handles common API errors

---

## How it’s structured

The project is split into a few clear parts:

* **Controller** → handles incoming API requests
* **Service** → coordinates the flow
* **Carrier (UPS)** → implements carrier-specific logic
* **Client/Auth** → handles API calls and authentication
* **Mapper** → converts UPS data into our format

This keeps things modular and easier to extend later.

---

## Why it’s designed this way

* **Carrier interface** → so we can add more carriers without changing existing code
* **Mapper layer** → avoids mixing UPS-specific formats with our internal models
* **Separate auth logic** → keeps token handling clean and reusable
* **Validation (Zod)** → prevents invalid data from crashing the app

---

## How to run

### 1. Install dependencies

```bash
npm install
```

---

### 2. Setup environment variables

Create a `.env` file based on `.env.example`

---

### 3. Start the app

```bash
npm run start:dev
```

---

### 4. Test the API

```bash
curl -X POST http://localhost:3000/rates \
-H "Content-Type: application/json" \
-d '{
  "origin": {"countryCode":"US","postalCode":"10001","city":"NY","addressLine1":"A"},
  "destination": {"countryCode":"US","postalCode":"90001","city":"LA","addressLine1":"B"},
  "packages": [{"weight":1}]
}'
```

> Note: This will fail with real UPS since credentials are not provided. Tests use mocked responses.

---

## Running tests

```bash
npm run test
```

Tests use mocked UPS responses to verify:

* request building
* response parsing
* authentication flow
* error handling

---

## Environment variables

See `.env.example`:

```env
UPS_CLIENT_ID=
UPS_CLIENT_SECRET=
UPS_BASE_URL=https://api.ups.com
UPS_AUTH_URL=https://onlinetools.ups.com/security/v1/oauth/token
```

---

## What I would improve

If I had more time, I would:

* Add retry logic for failed API calls
* Add better logging for debugging
* Validate UPS responses (not just input)
* Use NestJS ConfigService instead of direct `process.env`
* Improve test coverage (timeouts, 5xx errors, etc.)
* Add support for more carriers

---

## Notes

* No real UPS credentials are required
* External API calls are mocked in tests
* Focus is on architecture and code structure, not live integration
