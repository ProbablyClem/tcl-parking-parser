const { tokenize } = require("../src/tokenizer")

describe("Should tokenize", () => {

  test("Tokenize ouvert du lundi au dimanche, horaires identiques", () => {
    const result = tokenize(
      "Ouvert de 4h30 à 1h00, du lundi au dimanche"
    );

    expect(result).toEqual([
        {
            type: 'HOUR',
            value: '4h30'
        },
        {
            type: 'HOUR',
            value: '1h00'
        },
        {
            type: 'LUNDI'
        },
        {
            type: 'DIMANCHE'
        }
    ]);
  });

  test("Tokenize ouvert du lundi au vendredi, fermé week-end et jours fériés", () => {
    const result = tokenize(
      "Ouvert de 4h30 à 1h00, du lundi au vendredi - Fermé les samedis, dimanches et jours fériés"
    );

     expect(result).toEqual([
        {
            type: 'HOUR',
            value: '4h30'
        },
        {
            type: 'HOUR',
            value: '1h00'
        },
        {
            type: 'LUNDI'
        },
        {
            type: 'VENDREDI'
        },
        {
            type: 'FERME'
        },
        {
            type: 'SAMEDI'
        },
        {
            type: 'DIMANCHE'
        },
        {
            type: 'FERIE'
        }
    ]);
  });

  test("horaires étendus vendredi et samedi", () => {
    const result = tokenize(
      "Ouvert de 4h30 à 1h00 du dimanche au jeudi, et de 4h30 à 3h00 les vendredis et samedis"
    );

   expect(result).toEqual([
        {
            type: 'HOUR',
            value: '4h30'
        },
        {
            type: 'HOUR',
            value: '1h00'
        },
        {
            type: 'DIMANCHE'
        },
        {
            type: 'JEUDI'
        },
        {
            type: 'HOUR',
            value: '4h30'
        },
        {
            type: 'HOUR',
            value: '3h00'
        },
        {
            type: 'VENDREDI'
        },
        {
            type: 'SAMEDI'
        }
    ]);
  });

  test("créneau spécifique le samedi", () => {
    const result = tokenize(
      "Ouvert de 4h30 à 1h du lundi au jeudi, de 4h30 à 3h le vendredi, de 12h à 3h le samedi - Fermé les dimanches et jours fériés"
    );

    expect(result).toEqual([
        {
            type: 'HOUR',
            value: '4h30'
        },
        {
            type: 'HOUR',
            value: '1h00'
        },
        {
            type: 'LUNDI'
        },
        {
            type: 'JEUDI'
        },
        {
            type: 'HOUR',
            value: '4h30'
        },
        {
            type: 'HOUR',
            value: '3h00'
        },
        {
            type: 'VENDREDI'
        },
        {
            type: 'HOUR',
            value: '12h00'
        },
        {
            type: 'HOUR',
            value: '3h00'
        },
        {
            type: 'SAMEDI'
        },
        {
            type: 'FERME'
        },
        {
            type: 'DIMANCHE'
        },
        {
            type: 'FERIE'
        }
    ]);
  });

  test("ouvert tous les jours sauf dimanche", () => {
    const result = tokenize(
      "Ouvert de 4h30 à 1h00 du lundi au jeudi, et de 4h30 à 3h00 les vendredis et samedis - Fermé les dimanches et jours fériés"
    );

    expect(result).toEqual([
        {
            type: 'HOUR',
            value: '4h30'
        },
        {
            type: 'HOUR',
            value: '1h00'
        },
        {
            type: 'LUNDI'
        },
        {
            type: 'JEUDI'
        },
        {
            type: 'HOUR',
            value: '4h30'
        },
        {
            type: 'HOUR',
            value: '3h00'
        },
        {
            type: 'VENDREDI'
        },
        {
            type: 'SAMEDI'
        },
        {
            type: 'FERME'
        },
        {
            type: 'DIMANCHE'
        },
        {
            type: 'FERIE'
        }
    ]);
  });

  test("horaires journée avec accès libre hors horaires (ignoré)", () => {
    const result = tokenize(
      "Ouvert de 5h00 à 17h30, du lundi au dimanche - Accès libre en dehors de ces horaires"
    );


    expect(result).toEqual([
        {
            type: 'HOUR',
            value: '5h00'
        },
        {
            type: 'HOUR',
            value: '17h30'
        },
        {
            type: 'LUNDI'
        },
        {
            type: 'DIMANCHE'
        }
    ]);

  });

});