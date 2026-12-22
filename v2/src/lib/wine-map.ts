/** Bulgarian producers in the cellar and where they are (decimal degrees). */
export interface WinePlace {
  /** Place name for the map and list. */
  place: string;
  lat: number;
  lon: number;
  side: "left" | "right" | "above" | "below";
  region: string;
  producers: {
    /** Exact `producer` value in the cellar collection. */
    producer: string;
    note: string;
    visited?: boolean;
  }[];
}

export const WINE_PLACES: WinePlace[] = [
  {
    place: "Melnik and Harsovo", lat: 41.49, lon: 23.39, side: "right", region: "Struma Valley",
    producers: [
      { producer: "Villa Melnik", note: "Family winery at Harsovo, about 7 km south of Melnik.", visited: true },
      { producer: "Museum of Wine, Melnik", note: "A small museum in a cave in the town, which also bottles wine.", visited: true },
      { producer: "Aya Estate", note: "Biodynamic winery at Harsovo, with a second vineyard on the Black Sea near Kavarna." },
    ],
  },
  {
    place: "Ognyanovo", lat: 42.148, lon: 24.414, side: "above", region: "Thracian Valley",
    producers: [{ producer: "Bessa Valley", note: "Founded in 2001 between the Rhodope mountains and the Maritsa river.", visited: true }],
  },
  {
    place: "Glavan", lat: 42.057, lon: 26.11, side: "above", region: "Sakar",
    producers: [{ producer: "Zaara Estate", note: "Vineyards planted in 2015 on a hillside above the village.", visited: true }],
  },
  {
    place: "Shishmanovo", lat: 41.982, lon: 25.926, side: "below", region: "South Sakar",
    producers: [{ producer: "Bratanov Family Winery & Vineyards", note: "Family winery near Harmanli, opened in 2010." }],
  },
  {
    place: "Elenovo", lat: 42.381, lon: 26.143, side: "above", region: "Nova Zagora",
    producers: [{ producer: "Edoardo Miroglio", note: "More than 220 hectares above the village, with a first vintage in 2005." }],
  },
  {
    place: "Slavyantsi", lat: 42.765, lon: 26.73, side: "above", region: "Sungurlare Valley",
    producers: [{ producer: "Vinex Slavyantsi", note: "Traces its roots to a village cooperative of 1898." }],
  },
  {
    place: "Troyan", lat: 42.891, lon: 24.712, side: "above", region: "Balkan mountains",
    producers: [{ producer: "Vinprom Troyan", note: "Plum rakia rather than wine, from the town it is named after." }],
  },
];
