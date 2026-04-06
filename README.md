## Installation and run

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm start
```

After that, open `http://localhost:4200/`

## Angular version

This project uses Angular `21.2.5`.

## Notes about implementation decisions

I kept the app structure simple and split it into two pages: one for the client form and one for the transactions table. The client and transaction data are loaded through a `ClientService` using `HttpClient` against local JSON files so the component layer does not reference the JSON files directly. I also used config-driven field metadata for the client form, template-driven forms with `ngModel` for validation, custom pipes for amount and date formatting, and a native Angular/CSS modal for transaction details to avoid adding extra libraries.
