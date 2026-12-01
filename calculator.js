"use strict";

function pipeVelocity(flowLps, insideDiameterMm) {
  if (!Number.isFinite(flowLps) || flowLps < 0) {
    throw new Error("Flow must be a finite, nonnegative number in L/s.");
  }
  if (!Number.isFinite(insideDiameterMm) || insideDiameterMm <= 0) {
    throw new Error("Inside diameter must be a finite, positive number in mm.");
  }

  const diameterM = insideDiameterMm / 1000;
  const areaM2 = Math.PI * (diameterM / 2) ** 2;
  const velocityMps = (flowLps / 1000) / areaM2;
  if (areaM2 <= 0 || !Number.isFinite(areaM2) || !Number.isFinite(velocityMps)) {
    throw new Error("The inputs are outside the supported numeric range.");
  }
  return velocityMps;
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const usage = "Usage: node calculator.js <flow_L/s> <inside_diameter_mm>";
  try {
    if (args.length === 1 && ["--help", "-h"].includes(args[0])) {
      console.log(usage);
    } else {
      if (args.length !== 2 || args.some(value => !value.trim())) {
        throw new Error(usage);
      }
      const velocity = pipeVelocity(Number(args[0]), Number(args[1]));
      console.log(`${velocity.toFixed(3)} m/s`);
    }
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}

module.exports = { pipeVelocity };
