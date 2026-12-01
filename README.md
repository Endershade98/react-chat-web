# React Chat Web

Frontend indipendente per il sistema di messaggistica `node-chat-service`.

## Avvio locale

Richiede Node.js 24 e npm.

```sh
npm ci
npm run dev
```

## Verifiche

```sh
npm run typecheck
npm run lint
npm test
npm run build
```

## FE00-US01

- `src/app` avvia React e compone il routing. Qui saranno collegati i provider e gli adapter quando introdotti.
- `src/modules/chat/presentation` contiene la schermata chat e usa l'URL per identificare la conversazione selezionata.
- I layer `domain`, `application` e `infrastructure` saranno introdotti nei moduli che ne hanno bisogno. Domain e application rimarranno indipendenti da React e dai DTO di trasporto.
- La schermata usa due conversazioni dimostrative locali. Il prossimo incremento collega lista e cronologia attraverso port applicativi e mock HTTP. I contratti da confermare sono descritti in [Backend baseline](docs/contracts/backend-baseline.md).

Checkpoint Git: `chore: bootstrap react chat frontend`.
