const { parseOpeningHours } = require("../src/parseOpeningHours");

describe("parseOpeningHours", () => {
  test("ouvert du lundi au vendredi, fermé samedis/dimanches/jours fériés", () => {
    const result = parseOpeningHours(
      "Ouvert de 4h30 à 1h00, du lundi au vendredi - Fermé les samedis, dimanches et jours fériés"
    );
    expect(result).toEqual({
      LUNDI: { ouverture: "4h30", fermeture: "1h00" },
      MARDI: { ouverture: "4h30", fermeture: "1h00" },
      MERCREDI: { ouverture: "4h30", fermeture: "1h00" },
      JEUDI: { ouverture: "4h30", fermeture: "1h00" },
      VENDREDI: { ouverture: "4h30", fermeture: "1h00" },
      SAMEDI: null,
      DIMANCHE: null,
      FERIE: true,
    });
  });

  test("ouvert du lundi au dimanche, horaires identiques", () => {
    const result = parseOpeningHours(
      "Ouvert de 4h30 à 1h00, du lundi au dimanche"
    );
    expect(result).toEqual({
      LUNDI: { ouverture: "4h30", fermeture: "1h00" },
      MARDI: { ouverture: "4h30", fermeture: "1h00" },
      MERCREDI: { ouverture: "4h30", fermeture: "1h00" },
      JEUDI: { ouverture: "4h30", fermeture: "1h00" },
      VENDREDI: { ouverture: "4h30", fermeture: "1h00" },
      SAMEDI: { ouverture: "4h30", fermeture: "1h00" },
      DIMANCHE: { ouverture: "4h30", fermeture: "1h00" },
      FERIE: false,
    });
  });

  test("dimanche au jeudi 4h30-1h00, vendredi/samedi 4h30-3h00 avec condition P+R", () => {
    const result = parseOpeningHours(
      "Ouvert de 4h30 à 1h00 du dimanche au jeudi, et de 4h30 à 3h00 les vendredis et samedis - Réservé aux abonnés TCL en période d'ouverture du P+R Vaise 2"
    );
    expect(result).toEqual({
      LUNDI: { ouverture: "4h30", fermeture: "1h00" },
      MARDI: { ouverture: "4h30", fermeture: "1h00" },
      MERCREDI: { ouverture: "4h30", fermeture: "1h00" },
      JEUDI: { ouverture: "4h30", fermeture: "1h00" },
      VENDREDI: { ouverture: "4h30", fermeture: "3h00" },
      SAMEDI: { ouverture: "4h30", fermeture: "3h00" },
      DIMANCHE: { ouverture: "4h30", fermeture: "1h00" },
      FERIE: false,
    });
  });

  test("dimanche au jeudi 4h30-1h00, vendredi/samedi 4h30-3h00", () => {
    const result = parseOpeningHours(
      "Ouvert de 4h30 à 1h00 du dimanche au jeudi, et de 4h30 à 3h00 les vendredis et samedis"
    );
    expect(result).toEqual({
      LUNDI: { ouverture: "4h30", fermeture: "1h00" },
      MARDI: { ouverture: "4h30", fermeture: "1h00" },
      MERCREDI: { ouverture: "4h30", fermeture: "1h00" },
      JEUDI: { ouverture: "4h30", fermeture: "1h00" },
      VENDREDI: { ouverture: "4h30", fermeture: "3h00" },
      SAMEDI: { ouverture: "4h30", fermeture: "3h00" },
      DIMANCHE: { ouverture: "4h30", fermeture: "1h00" },
      FERIE: false,
    });
  });

  test("lundi au jeudi 4h30-1h, vendredi 4h30-3h, samedi 12h-3h, fermé dimanche/jours fériés", () => {
    const result = parseOpeningHours(
      "Ouvert de 4h30 à 1h du lundi au jeudi, de 4h30 à 3h le vendredi, de 12h à 3h le samedi - Fermé les dimanches et jours fériés"
    );
    expect(result).toEqual({
      LUNDI: { ouverture: "4h30", fermeture: "1h00" },
      MARDI: { ouverture: "4h30", fermeture: "1h00" },
      MERCREDI: { ouverture: "4h30", fermeture: "1h00" },
      JEUDI: { ouverture: "4h30", fermeture: "1h00" },
      VENDREDI: { ouverture: "4h30", fermeture: "3h00" },
      SAMEDI: { ouverture: "12h00", fermeture: "3h00" },
      DIMANCHE: null,
      FERIE: true,
    });
  });

  test("dimanche au jeudi 4h30-1h00, vendredi/samedi 4h30-3h00 avec condition abonnés TCL", () => {
    const result = parseOpeningHours(
      "Ouvert de 4h30 à 1h00 du dimanche au jeudi, et de 4h30 à 3h00 les vendredis et samedis - Réservé aux abonnés TCL"
    );
    expect(result).toEqual({
      LUNDI: { ouverture: "4h30", fermeture: "1h00" },
      MARDI: { ouverture: "4h30", fermeture: "1h00" },
      MERCREDI: { ouverture: "4h30", fermeture: "1h00" },
      JEUDI: { ouverture: "4h30", fermeture: "1h00" },
      VENDREDI: { ouverture: "4h30", fermeture: "3h00" },
      SAMEDI: { ouverture: "4h30", fermeture: "3h00" },
      DIMANCHE: { ouverture: "4h30", fermeture: "1h00" },
      FERIE: false,
    });
  });

  test("lundi au jeudi 4h30-1h00, vendredi/samedi 4h30-3h00, fermé dimanche/jours fériés", () => {
    const result = parseOpeningHours(
      "Ouvert de 4h30 à 1h00 du lundi au jeudi, et de 4h30 à 3h00 les vendredis et samedis - Fermé les dimanches et jours fériés"
    );
    expect(result).toEqual({
      LUNDI: { ouverture: "4h30", fermeture: "1h00" },
      MARDI: { ouverture: "4h30", fermeture: "1h00" },
      MERCREDI: { ouverture: "4h30", fermeture: "1h00" },
      JEUDI: { ouverture: "4h30", fermeture: "1h00" },
      VENDREDI: { ouverture: "4h30", fermeture: "3h00" },
      SAMEDI: { ouverture: "4h30", fermeture: "3h00" },
      DIMANCHE: null,
      FERIE: true,
    });
  });

  test("5h00 à 17h30 du lundi au dimanche avec accès libre après", () => {
    const result = parseOpeningHours(
      "Ouvert de 5h00 à 17h30, du lundi au dimanche - Accès libre en dehors de ces horaires"
    );
    expect(result).toEqual({
      LUNDI: { ouverture: "5h00", fermeture: "17h30" },
      MARDI: { ouverture: "5h00", fermeture: "17h30" },
      MERCREDI: { ouverture: "5h00", fermeture: "17h30" },
      JEUDI: { ouverture: "5h00", fermeture: "17h30" },
      VENDREDI: { ouverture: "5h00", fermeture: "17h30" },
      SAMEDI: { ouverture: "5h00", fermeture: "17h30" },
      DIMANCHE: { ouverture: "5h00", fermeture: "17h30" },
      FERIE: false,
    });
  });

  test("dimanche au jeudi 4h30-1h00, vendredi/samedi 4h30-3h00 avec niveau 3 premium", () => {
    const result = parseOpeningHours(
      "Ouvert de 4h30 à 1h00 du dimanche au jeudi, et de 4h30 à 3h00 les vendredis et samedis - Niveau 3 réservé aux abonnés PREMIUM : 100 places dont 3 places handicapés"
    );
    expect(result).toEqual({
      LUNDI: { ouverture: "4h30", fermeture: "1h00" },
      MARDI: { ouverture: "4h30", fermeture: "1h00" },
      MERCREDI: { ouverture: "4h30", fermeture: "1h00" },
      JEUDI: { ouverture: "4h30", fermeture: "1h00" },
      VENDREDI: { ouverture: "4h30", fermeture: "3h00" },
      SAMEDI: { ouverture: "4h30", fermeture: "3h00" },
      DIMANCHE: { ouverture: "4h30", fermeture: "1h00" },
      FERIE: false,
    });
  });

  test("4h30 à 1h00 du lundi au dimanche (variante sans virgule)", () => {
    const result = parseOpeningHours(
      "Ouvert de 4h30 à 1h00 du lundi au dimanche"
    );
    expect(result).toEqual({
      LUNDI: { ouverture: "4h30", fermeture: "1h00" },
      MARDI: { ouverture: "4h30", fermeture: "1h00" },
      MERCREDI: { ouverture: "4h30", fermeture: "1h00" },
      JEUDI: { ouverture: "4h30", fermeture: "1h00" },
      VENDREDI: { ouverture: "4h30", fermeture: "1h00" },
      SAMEDI: { ouverture: "4h30", fermeture: "1h00" },
      DIMANCHE: { ouverture: "4h30", fermeture: "1h00" },
      FERIE: false,
    });
  });
});