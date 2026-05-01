# Digital Banking System API

Backend banking system built with Node.js, Express, MongoDB and NibssByPhoenix API integration.

## Features

- Fintech onboarding
- Customer onboarding via BVN/NIN
- Account creation
- Balance check
- Name enquiry
- Fund transfer
- Transaction history
- Data privacy enforcement

## Tech Stack

- Node.js
- Express.js
- MongoDB
- Axios

## Installation

npm install

## Run

npm run dev

## API Endpoints

POST /api/fintech/onboard
POST /api/customers/onboard
POST /api/account/create
GET /api/account/balance/:accountNumber
GET /api/name-enquiry/:accountNumber
POST /api/transfer
GET /api/transactions/:kycID