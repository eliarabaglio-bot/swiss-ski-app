# Modifiche in attesa del prossimo APK

L'APK installato è la **build 4 (versione 1.2.0)**.
Le modifiche qui sotto sono già nel codice (ramo `main`) ma **non ancora in un APK**.
Regola concordata: prima di costruire un APK si manda l'elenco completo all'utente e si aspetta il suo okay.

## Da includere nella versione 1.3.0
1. **Pericolo valanghe funzionante** (17.11.2026): grado SLF colorato con +/−, nome della zona,
   problemi principali (es. "neve ventata sopra 2600 m") e validità del bollettino.
   Prima l'app leggeva il file SLF sbagliato e mostrava sempre "nessun bollettino".
2. **Scheda più veloce**: non scarica più il bollettino SLF (2 MB) dal telefono; il grado arriva con i dati orari.
3. **Nuovo aspetto della lista stazioni** (17.11.2026, richiesto dall'utente), sempre tema chiaro:
   - schede bianche ben separate, con ombra leggera e più spazio tra una e l'altra
   - barra colorata a sinistra secondo lo stato (verde aperta, grigio-blu impianti aperti, arancione dati vecchi, blu in apertura, grigio chiusa)
   - riquadri con icone per impianti, neve in quota, neve nuova, neve in arrivo; etichette per meteo, piste e prezzo
   - riepilogo "Oggi in Svizzera" in cima (aperte, con neve fresca, neve in arrivo: toccabili)
   - barra di ricerca con icona, filtri più puliti
   - ordinamento "Impianti aperti": prima le stazioni aperte, poi solo impianti, dati vecchi, in apertura, chiuse
   - anteprima: `assets/brand/preview_lista_v1.3.png`
4. **"Aperta ieri"** (01.12.2026): la mattina presto, quando il bollettino della notte segna ancora tutto chiuso,
   le stazioni aperte il giorno prima non risultano più "Chiusa".
5. **"Dati non disponibili" invece di "Chiusa"** (01.12.2026) per le stazioni in stagione che non mandano dati
   (es. Arosa Lenzerheide, Engelberg).

6. **Cartina delle piste** (03.12.2026, richiesta dall'utente): sezione subito sotto nome e località nella scheda,
   con anteprima; toccandola si apre a schermo intero e si ingrandisce con due dita. Pulsante "Cartina interattiva
   della stazione" quando la stazione ne ha una (92 stazioni). Cartine disponibili per 160 stazioni su 162.
   Anteprima: `assets/brand/preview_cartina_v1.3.png`

## Già attivo senza nuovo APK (arriva con i dati)
- Messaggi delle stazioni ripuliti: prima 37 su 67 contenevano pezzi della pagina ("Show details", "Lifts"...) (03.12.2026)
- Doppioni già riconosciuti sempre uniti, anche se una delle due schede smette di mandare dati (01.12.2026)
- Tolte le schede generali "Davos" e "Klosters" con dati sbagliati (203 km "aperti"); la ricerca porta a Parsenn (01.12.2026)
- Km di piste chiaramente sbagliati non mostrati (es. "0,1 km" con 46 impianti) (01.12.2026)
- Gestione delle interruzioni del sito di Svizzera Turismo (16.11.2026)
- Gradi di pericolo valanghe calcolati ogni ora nel file dei dati (visibili solo con l'APK 1.3.0)
