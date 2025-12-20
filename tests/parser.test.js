const { parse } = require("../src/parser")

describe("Should parse", () => {

  test("Parse ouvert du lundi au dimanche, horaires identiques", () => {
    const result = parse(
      [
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
    ]
    );

    expect(result).toEqual([
        {
            type: 'RANGE',
            hourOpen : '4h30',
            hourClose : '1h00',
            dayOpen : 'LUNDI',
            dayClose : 'DIMANCHE'
        }
    ]);
  });

  test("Parse ouvert du lundi au vendredi, fermé week-end et jours fériés", () => {
    const result = parse([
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
    ]
    );

     expect(result).toEqual([
         {
            type: 'RANGE',
            hourOpen : '4h30',
            hourClose : '1h00',
            dayOpen : 'LUNDI',
            dayClose : 'VENDREDI'
        },
        {
            type: 'FERIE'
        }
     ]
     );
  });

  test("Parse horaires étendus vendredi et samedi", () => {
    const result = parse([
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

    expect(result).toEqual([
         {
            type: 'RANGE',
            hourOpen : '4h30',
            hourClose : '1h00',
            dayOpen : 'DIMANCHE',
            dayClose : 'JEUDI'
        },
        {
            type: 'RANGE',
            hourOpen : '4h30',
            hourClose : '3h00',
            dayOpen : 'VENDREDI',
            dayClose : 'SAMEDI'
        }
    ])
  });

  test("Parse créneau spécifique le samedi", () => {
    const result = parse([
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

    expect(result).toEqual([
        {
            type: 'RANGE',
            hourOpen : '4h30',
            hourClose : '1h00',
            dayOpen : 'LUNDI',
            dayClose : 'JEUDI'
        },
        {
            type: 'DAY',
            hourOpen : '4h30',
            hourClose : '3h00',
            dayOpen : 'VENDREDI',
        },
        {
            type: 'DAY',
            hourOpen : '12h00',
            hourClose : '3h00',
            dayOpen : 'SAMEDI',
        },
        {
            type: 'FERIE'
        }
    ])
  });

  test("Parse ouvert tous les jours sauf dimanche", () => {
    const result = parse([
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

    expect(result).toEqual([
        {
            type: 'RANGE',
            hourOpen : '4h30',
            hourClose : '1h00',
            dayOpen : 'LUNDI',
            dayClose : 'JEUDI'
        },
        {
            type: 'RANGE',
            hourOpen : '4h30',
            hourClose : '3h00',
            dayOpen : 'VENDREDI',
            dayClose : 'SAMEDI'
        },
        {
            type: 'FERIE'
        }
    ])
  });

  test("Parse horaires journée avec accès libre hors horaires (ignoré)", () => {
    const result = parse([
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
        },
    ]);

    expect(result).toEqual([
        {
            type: 'RANGE',
            hourOpen : '5h00',
            hourClose : '17h30',
            dayOpen : 'LUNDI',
            dayClose : 'DIMANCHE'
        },
    ])
    });
});