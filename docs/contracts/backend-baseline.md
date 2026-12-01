# Contratti backend da confermare

Stato iniziale per tutte le righe: **CONTRACT PENDING**. Usare la specifica OpenAPI e il catalogo degli eventi del backend quando disponibili.

| Flusso                 | Dettagli da concordare                                                                                                          |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| Identità               | Registrazione, accesso, ripristino sessione, profilo e logout. Credenziali, scadenza, eventuale rinnovo e formato degli errori. |
| Conversazioni          | Lista, dettaglio, creazione e partecipanti. ID, tipo, anteprima, non letti e paginazione.                                       |
| Storico                | Cursore, ordinamento stabile, timestamp e payload dei messaggi.                                                                 |
| Invio                  | Trasporto, correlazione con il messaggio locale, significato dell'ack e idempotenza necessaria per il retry.                    |
| Realtime               | WebSocket nativo o Socket.IO, autenticazione, eventi, duplicati e recupero dopo la riconnessione.                               |
| Ricevute e digitazione | Semantica di consegna e lettura, granularità nei gruppi e scadenza degli eventi di digitazione.                                 |

Prossima vertical slice: lista → conversazione → storico testuale. Definire i port applicativi a partire dalle esigenze della schermata, usare DTO provvisori dichiarati con MSW e sostituirli appena il contratto viene confermato. Verificare il flusso con il backend reale prima di classificarlo come integrato.
