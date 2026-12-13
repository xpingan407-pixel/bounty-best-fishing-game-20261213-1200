const SPECIES = [
  { name: "Silver Minnow", minKg: 0.1, maxKg: 1, pts: 1, weight: 35 },
  { name: "Kelp Bass", minKg: 1, maxKg: 8, pts: 3, weight: 25 },
  { name: "Copper Mackerel", minKg: 0.5, maxKg: 6, pts: 5, weight: 18 },
  { name: "Glass Eel", minKg: 0.1, maxKg: 2, pts: 8, weight: 10 },
  { name: "Dusk Perch", minKg: 2, maxKg: 12, pts: 10, weight: 7 },
  { name: "Razor Ray", minKg: 10, maxKg: 80, pts: 20, weight: 4 },
  { name: "Moon Herring", minKg: 1, maxKg: 15, pts: 30, weight: 2 },
  { name: "Old Barnacle", minKg: 20, maxKg: 150, pts: 50, weight: 1 },
];

function pickFish(rand) {
  const totalWeight = SPECIES.reduce((total, species) => total + species.weight, 0);
  let roll = rand() * totalWeight;
  let species = SPECIES[SPECIES.length - 1];

  for (const candidate of SPECIES) {
    roll -= candidate.weight;
    if (roll < 0) {
      species = candidate;
      break;
    }
  }

  const kg = species.minKg + rand() * (species.maxKg - species.minKg);
  return {
    name: species.name,
    kg: Math.round(kg * 100) / 100,
    pts: species.pts,
  };
}
