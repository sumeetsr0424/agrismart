// Exact mathematical conversions for area and product quantity

const AREA_TO_ACRE = {
  acre: 1,
  hectare: 2.4710538147,
  guntha: 0.025, // 40 guntha = 1 acre
};

export function convertAreaToAcres(value, unit) {
  const num = Number(value);
  if (!Number.isFinite(num) || num < 0) return 0;
  return num * (AREA_TO_ACRE[unit] || 1);
}

export function convertArea(value, fromUnit, toUnit) {
  const acres = convertAreaToAcres(value, fromUnit);
  const divisor = AREA_TO_ACRE[toUnit] || 1;
  return acres / divisor;
}

export function calculateSmartDosage({
  dosageValue,
  dosageUnit, // 'ml_per_acre', 'g_per_acre', 'ml_per_hectare', 'g_per_hectare', 'ml_per_litre'
  farmArea,
  areaUnit, // 'acre', 'hectare', 'guntha'
  waterPerAcreLitres,
  tankCapacityLitres,
}) {
  const dose = Number(dosageValue);
  const area = Number(farmArea);
  const waterRate = Number(waterPerAcreLitres);
  const tankCap = Number(tankCapacityLitres);

  if (!Number.isFinite(dose) || dose <= 0 || !Number.isFinite(area) || area <= 0) {
    return null;
  }

  const areaInAcres = convertAreaToAcres(area, areaUnit);
  const areaInHectares = convertArea(area, areaUnit, 'hectare');

  const hasWaterRate = Number.isFinite(waterRate) && waterRate > 0;
  const totalWaterLitres = hasWaterRate ? waterRate * areaInAcres : null;

  let rawAmount = 0;
  let baseUnit = 'ml';
  let formula = '';

  if (dosageUnit === 'ml_per_acre') {
    rawAmount = dose * areaInAcres;
    baseUnit = 'ml';
    formula = `${dose} ml/acre × ${areaInAcres.toFixed(3)} acres = ${rawAmount.toFixed(2)} ml`;
  } else if (dosageUnit === 'g_per_acre') {
    rawAmount = dose * areaInAcres;
    baseUnit = 'g';
    formula = `${dose} g/acre × ${areaInAcres.toFixed(3)} acres = ${rawAmount.toFixed(2)} g`;
  } else if (dosageUnit === 'ml_per_hectare') {
    rawAmount = dose * areaInHectares;
    baseUnit = 'ml';
    formula = `${dose} ml/hectare × ${areaInHectares.toFixed(3)} hectares = ${rawAmount.toFixed(2)} ml`;
  } else if (dosageUnit === 'g_per_hectare') {
    rawAmount = dose * areaInHectares;
    baseUnit = 'g';
    formula = `${dose} g/hectare × ${areaInHectares.toFixed(3)} hectares = ${rawAmount.toFixed(2)} g`;
  } else if (dosageUnit === 'ml_per_litre') {
    if (!totalWaterLitres) {
      return {
        error: 'Enter the label-specified water quantity (litres/acre) to calculate ml/litre concentration.',
      };
    }
    rawAmount = dose * totalWaterLitres;
    baseUnit = 'ml';
    formula = `${dose} ml/L × ${totalWaterLitres.toFixed(1)} L water = ${rawAmount.toFixed(2)} ml`;
  }

  const convertedUnit = baseUnit === 'ml' ? 'L' : 'kg';
  const convertedAmount = rawAmount / 1000;

  const tanksNeeded =
    totalWaterLitres && Number.isFinite(tankCap) && tankCap > 0
      ? Math.ceil(totalWaterLitres / tankCap)
      : null;

  const exactTanks =
    totalWaterLitres && Number.isFinite(tankCap) && tankCap > 0
      ? totalWaterLitres / tankCap
      : null;

  return {
    areaInAcres,
    areaInHectares,
    rawAmount,
    baseUnit,
    convertedAmount,
    convertedUnit,
    totalWaterLitres,
    tanksNeeded,
    exactTanks,
    formula,
  };
}

export function calculateFarmProfit({
  areaAcres,
  seedCost,
  fertilizerCost,
  pesticideCost,
  labourCost,
  irrigationCost,
  transportCost,
  expectedYieldQuintals,
  sellingPricePerQuintal,
}) {
  const area = Math.max(0.01, Number(areaAcres) || 0);
  const expenses = {
    seed: Math.max(0, Number(seedCost) || 0),
    fertilizer: Math.max(0, Number(fertilizerCost) || 0),
    pesticide: Math.max(0, Number(pesticideCost) || 0),
    labour: Math.max(0, Number(labourCost) || 0),
    irrigation: Math.max(0, Number(irrigationCost) || 0),
    transport: Math.max(0, Number(transportCost) || 0),
  };

  const totalInvestment = Object.values(expenses).reduce((sum, v) => sum + v, 0);
  const yieldQty = Math.max(0, Number(expectedYieldQuintals) || 0);
  const price = Math.max(0, Number(sellingPricePerQuintal) || 0);
  const expectedRevenue = yieldQty * price;
  const estimatedProfit = expectedRevenue - totalInvestment;
  const profitPerAcre = estimatedProfit / area;
  const breakEvenPrice = yieldQty > 0 ? totalInvestment / yieldQty : 0;

  return {
    expenses,
    totalInvestment,
    expectedRevenue,
    estimatedProfit,
    profitPerAcre,
    breakEvenPrice,
  };
}
