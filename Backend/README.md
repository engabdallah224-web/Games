
# WaafiPay Node.js Backend

## Install
npm install

## Run
npm run dev

## API Endpoint
POST /api/payment/pay

Body:
{
  "amount": 10,
  "phone": "25261XXXXXXX",
  "description": "Order Payment"
}

## Supabase Table

payments table columns:

- id (uuid)
- reference_id (text)
- amount (numeric)
- phone (text)
- description (text)
- status (text)
- created_at (timestamp default now())
