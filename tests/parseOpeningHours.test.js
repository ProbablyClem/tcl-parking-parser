const { parseOpeningHours } = require("../src/parseOpeningHours");

describe("parseOpeningHours", () => {

  const emptyWeek = {
    monday: null,
    tuesday: null,
    wednesday: null,
    thursday: null,
    friday: null,
    saturday: null,
    sunday: null,
    holidays: null
  };

  test("ouvert du lundi au dimanche, horaires identiques", () => {
    const result = parseOpeningHours(
      "Ouvert de 4h30 à 1h00, du lundi au dimanche"
    );

    expect(result).toEqual({
      ...emptyWeek,
      monday: { open: "04:30", close: "01:00" },
      tuesday: { open: "04:30", close: "01:00" },
      wednesday: { open: "04:30", close: "01:00" },
      thursday: { open: "04:30", close: "01:00" },
      friday: { open: "04:30", close: "01:00" },
      saturday: { open: "04:30", close: "01:00" },
      sunday: { open: "04:30", close: "01:00" }
    });
  });

  test("ouvert du lundi au vendredi, fermé week-end et jours fériés", () => {
    const result = parseOpeningHours(
      "Ouvert de 4h30 à 1h00, du lundi au vendredi - Fermé les samedis, dimanches et jours fériés"
    );

    expect(result.saturday).toBeNull();
    expect(result.sunday).toBeNull();
    expect(result.holidays).toBeNull();
    expect(result.monday).toEqual({ open: "04:30", close: "01:00" });
  });

  test("horaires étendus vendredi et samedi", () => {
    const result = parseOpeningHours(
      "Ouvert de 4h30 à 1h00 du dimanche au jeudi, et de 4h30 à 3h00 les vendredis et samedis"
    );

    expect(result.thursday).toEqual({ open: "04:30", close: "01:00" });
    expect(result.friday).toEqual({ open: "04:30", close: "03:00" });
    expect(result.saturday).toEqual({ open: "04:30", close: "03:00" });
  });

  test("créneau spécifique le samedi", () => {
    const result = parseOpeningHours(
      "Ouvert de 4h30 à 1h du lundi au jeudi, de 4h30 à 3h le vendredi, de 12h à 3h le samedi - Fermé les dimanches et jours fériés"
    );

    expect(result.saturday).toEqual({ open: "12:00", close: "03:00" });
    expect(result.sunday).toBeNull();
  });

  test("ouvert tous les jours sauf dimanche", () => {
    const result = parseOpeningHours(
      "Ouvert de 4h30 à 1h00 du lundi au jeudi, et de 4h30 à 3h00 les vendredis et samedis - Fermé les dimanches et jours fériés"
    );

    expect(result.sunday).toBeNull();
    expect(result.saturday).toEqual({ open: "04:30", close: "03:00" });
  });

  test("horaires journée avec accès libre hors horaires (ignoré)", () => {
    const result = parseOpeningHours(
      "Ouvert de 5h00 à 17h30, du lundi au dimanche - Accès libre en dehors de ces horaires"
    );

    expect(result.monday).toEqual({ open: "05:00", close: "17:30" });
  });

});