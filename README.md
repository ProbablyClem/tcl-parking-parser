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

```js
{
  monday:    { open: "04:30", close: "01:00" },
  tuesday:   { open: "04:30", close: "01:00" },
  wednesday: { open: "04:30", close: "01:00" },
  thursday:  { open: "04:30", close: "01:00" },
  friday:    { open: "04:30", close: "03:00" },
  saturday:  { open: "12:00", close: "03:00" },
  sunday:    null,
  holidays:  null
}
```
