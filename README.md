# OpenTPE

OpenTPE is a small, dependency-free business management dashboard for independent professionals, small shops and other microbusinesses.

## Démarrage / Quick start

Ouvrir `dist/index.html` dans un navigateur moderne, ou servir le dossier `dist` avec un serveur HTTP statique.
Open `dist/index.html` in a recent browser, or serve the `dist` folder with a static HTTP server:

```sh
python3 -m http.server 8000 --directory dist
```

Then visit http://localhost:8000. No installation, build, account, API key, or backend is required.

## Fonctionnalités / Features

- Tableau de bord mensuel et historique des sept derniers jours / Monthly dashboard and seven-day sales history.
- Ventes, coûts directs, marge et export CSV / Sales, direct costs, margin and CSV export.
- Simulateur de rentabilité et prix cible / Profitability and target-price calculator.
- Inventaire, seuils et alertes automatiques / Inventory, reorder thresholds and automatic alerts.
- Clients, prospects et relances / Contacts, leads and follow-up reminders.
- Interface français/anglais, stockage local, sauvegarde JSON / French/English UI, local storage and JSON backup.

The demonstration data is fictional. Start fresh to enter your own records.
Les exemples sont fictifs. Démarrez à zéro pour saisir vos données.

## Privacy and limitations / Confidentialité et limites

Data is stored in the browser using localStorage. There is no backend, account or synchronization. Export backups regularly; clearing browser storage can erase your records. Do not rely on this prototype for regulated invoicing, payroll, tax declarations, certified accounting, or sensitive customer data. All calculations use only the assumptions and amounts entered by the user. The configurable revenue reserve is not a legal social-contribution rate. Inventory movements are manually managed; recording sales does not automatically decrement inventory.

Les données sont stockées dans le navigateur. Exportez régulièrement une sauvegarde JSON. Le projet est un prototype, non un logiciel de comptabilité ou de facturation certifié. La provision sur chiffre d'affaires est une hypothèse ajustable. Les ventes ne décrémentent pas automatiquement les stocks.

## Development

- `dist/index.html` — application shell
- `dist/style.css` — responsive UI
- `dist/app.js` — translations, state, calculations and interface
- `tests/core.test.cjs` — dependency-free tests of calculations and data checks

Run tests using Node.js 18+:

```sh
node --test tests/core.test.cjs
```

## Contributing

Issues and contributions are welcome. Explain the problem, expected behavior, and steps to reproduce it; do not attach personal or customer data. For code changes, include a test whenever possible. Please keep accessibility, French/English translations and local-first behavior in mind.

## Roadmap

The current release is v0.1.0, an initial prototype. Future ideas: unit and integration test coverage, recurring tasks, inventory movements, more reports and optional separate business profiles. No adoption, download or contribution metrics are currently claimed.

## License

MIT. See LICENSE.
