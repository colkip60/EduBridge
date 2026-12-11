# EduBridge updated project

## What changed
- React now points to Django at `http://127.0.0.1:8001/api`, matching the backend port used during setup.
- Registration validates password confirmation, displays backend validation messages, creates the account in Django, signs the user in, and redirects by role.
- Donors land on a dashboard with M-Pesa donations, school-supply donations, donation tracking, and M-Pesa payment history.
- Beneficiaries continue to their support-application dashboard.
- Payment methods are restricted to M-Pesa.
- Django stores user profiles, item donations, payment requests, M-Pesa checkout references, provider receipts, and statuses.
- M-Pesa status is only changed to Successful after a matching callback and a server-side Daraja STK query confirms the result.
- Admin pages now expose user profiles, support applications, and payment records.
- Added education-related photography and responsive styling.

## Local setup

### Backend
From a terminal:
```bash
cd ~/edubridge/backend
source venv/bin/activate
python -m pip install -r requirements.txt
python manage.py migrate
python manage.py runserver 8001
```

### Frontend
Open a second terminal:
```bash
cd ~/edubridge/frontend
npm install
npm run dev
```
Open the Vite URL printed in the terminal, normally `http://localhost:5173`.

The frontend `.env` is configured for the backend on port `8001`. If you later run Django on port `8000`, change `VITE_API_URL` in `frontend/.env` to `http://127.0.0.1:8000/api` and restart Vite.

## M-Pesa configuration
The M-Pesa page is integrated with Safaricom Daraja STK Push, but it cannot send a real or sandbox prompt until you obtain Daraja credentials and configure the backend.

1. Copy `backend/.env.example` to `backend/.env`.
2. Enter your Daraja sandbox `MPESA_CONSUMER_KEY`, `MPESA_CONSUMER_SECRET`, `MPESA_SHORTCODE`, and `MPESA_PASSKEY`.
3. Set `MPESA_ENV=sandbox`.
4. Set `MPESA_CALLBACK_URL` to a public HTTPS URL ending in `/api/payments/webhook/mpesa/`. A localhost URL cannot receive Safaricom callbacks.
5. Keep all Daraja secrets in `backend/.env`; never put them in the React frontend or commit them to GitHub.
6. Restart Django after changing `.env`.

For local callback testing, use a secure HTTPS tunnel to your local backend and put that public HTTPS callback URL in `.env`. For production, deploy the backend with HTTPS and use its public callback URL.

**Payment safety:** selecting Pay with M-Pesa does not itself mean the donation was paid. The record remains Pending until the backend receives the provider callback and confirms the transaction with Daraja. Test with sandbox credentials before considering live payments.
