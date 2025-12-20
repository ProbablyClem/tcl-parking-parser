# Opening Hours Parser

## Context

When calling the **public APIs of the Lyon Metropolis and TCL**, opening hours are returned as **unstructured free-text in French**, not as normalized data.

Examples:

- `Ouvert de 4h30 à 1h00, du lundi au dimanche`
- `Ouvert de 4h30 à 1h00 du dimanche au jeudi, et de 4h30 à 3h00 les vendredis et samedis`
- `Fermé les dimanches et jours fériés`

These textual formats cannot be reliably consumed by applications without additional processing.

## Problem

The APIs do not provide structured opening hours.  
A **parser is required** to transform these human-readable descriptions into consistent, machine-readable data.

## Goal

This project provides a small parser that converts raw opening-hours text into a normalized weekly structure, indicating open and closed days in a predictable format.

## Inputs

```
Ouvert de 4h30 à 1h00, du lundi au vendredi - Fermé les samedis, dimanches et jours fériés
Ouvert de 4h30 à 1h00, du lundi au dimanche
Ouvert de 4h30 à 1h00 du dimanche au jeudi, et de 4h30 à 3h00 les vendredis et samedis - Réservé aux abonnés TCL en période d'ouverture du P+R Vaise 2
Ouvert de 4h30 à 1h00 du dimanche au jeudi, et de 4h30 à 3h00 les vendredis et samedis
Ouvert de 4h30 à 1h du lundi au jeudi, de 4h30 à 3h le vendredi, de 12h à 3h le samedi - Fermé les dimanches et jours fériés
Ouvert de 4h30 à 1h00 du dimanche au jeudi, et de 4h30 à 3h00 les vendredis et samedis - Réservé aux abonnés TCL
Ouvert de 4h30 à 1h00, du lundi au dimanche
Ouvert de 4h30 à 1h00 du lundi au jeudi, et de 4h30 à 3h00 les vendredis et samedis - Fermé les dimanches et jours fériés
Ouvert de 4h30 à 1h00, du lundi au dimanche
Ouvert de 4h30 à 1h00 du lundi au jeudi, et de 4h30 à 3h00 les vendredis et samedis - Fermé les dimanches et jours fériés
Ouvert de 4h30 à 1h00, du lundi au dimanche
Ouvert de 5h00 à 17h30, du lundi au dimanche - Accès libre en dehors de ces horaires
Ouvert de 4h30 à 1h00 du dimanche au jeudi, et de 4h30 à 3h00 les vendredis et samedis - Niveau 3 réservé aux abonnés PREMIUM : 100 places dont 3 places handicapés
Ouvert de 4h30 à 1h00 du lundi au dimanche
Ouvert de 4h30 à 1h00 du dimanche au jeudi, et de 4h30 à 3h00 les vendredis et samedis
Ouvert de 4h30 à 1h00, du lundi au dimanche
```

## Expected Output

The parser returns a structured object with the following format:

```js
{
  LUNDI: { ouverture: "4h30", fermeture: "1h00" },
  MARDI: { ouverture: "4h30", fermeture: "1h00" },
  MERCREDI: { ouverture: "4h30", fermeture: "1h00" },
  JEUDI: { ouverture: "4h30", fermeture: "1h00" },
  VENDREDI: { ouverture: "4h30", fermeture: "3h00" },
  SAMEDI: { ouverture: "12h00", fermeture: "3h00" },
  DIMANCHE: null,
  FERIE: false
}
```

### Format Rules

- **Day keys**: `LUNDI`, `MARDI`, `MERCREDI`, `JEUDI`, `VENDREDI`, `SAMEDI`, `DIMANCHE`
- **Open days**: Object with `ouverture` (opening time) and `fermeture` (closing time)
- **Closed days**: `null`
- **Public holidays**: Boolean flag `FERIE` (true if closed on public holidays)
- **Hour normalization**: Hours are automatically normalized (e.g., `"1h"` → `"1h00"`)

## Usage

```js
const { parseOpeningHours } = require("./parseOpeningHours");

const text = "Ouvert de 4h30 à 1h00, du lundi au dimanche";
const result = parseOpeningHours(text);

console.log(result);
// Output:
// {
//   LUNDI: { ouverture: "4h30", fermeture: "1h00" },
//   MARDI: { ouverture: "4h30", fermeture: "1h00" },
//   MERCREDI: { ouverture: "4h30", fermeture: "1h00" },
//   JEUDI: { ouverture: "4h30", fermeture: "1h00" },
//   VENDREDI: { ouverture: "4h30", fermeture: "1h00" },
//   SAMEDI: { ouverture: "4h30", fermeture: "1h00" },
//   DIMANCHE: { ouverture: "4h30", fermeture: "1h00" },
//   FERIE: false
// }
```

## Architecture

The parser is composed of three main components:

1. **Tokenizer** (`tokenizer.js`): Converts raw text into tokens (HOUR, day names, keywords)
2. **Parser** (`parser.js`): Transforms tokens into structured nodes (RANGE, DAY, FERIE)
3. **parseOpeningHours** (`parseOpeningHours.js`): Applies nodes to generate the final weekly schedule

### Pipeline

```
Raw text → Tokenizer → Tokens → Parser → Nodes → parseOpeningHours → Weekly schedule
```

## Testing

Run the test suite with Jest:

```bash
npm test
```

The test suite covers:

- Simple day ranges (lundi au dimanche)
- Complex schedules (different hours per day)
- Closed days and public holidays
- Hour normalization
- Week wrapping (e.g., dimanche au jeudi)
