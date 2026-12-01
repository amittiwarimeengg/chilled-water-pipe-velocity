# Chilled-Water Pipe Velocity Calculator

Calculate average water velocity in a full, circular pipe using the volumetric flow and the pipe's actual inside diameter.

## Usage

Run with Node.js. No dependencies are required.

```sh
node calculator.js 2 40
```

The first argument is flow in L/s. The second argument is the actual inside diameter in mm. Check the pipe specification for its inside diameter, which can vary by material and wall thickness even for the same nominal size.

## Worked example

For a flow of **2 L/s** and an inside diameter of **40 mm**:

1. Convert flow to cubic metres per second: 2 L/s ÷ 1000 = 0.002 m³/s.
2. Convert diameter to metres: 40 mm ÷ 1000 = 0.040 m.
3. Calculate the cross-sectional area: π × (0.040 m ÷ 2)² ≈ 0.00125664 m².
4. Divide flow by area: 0.002 m³/s ÷ 0.00125664 m² ≈ **1.592 m/s**.

The result is the cross-sectional average velocity at the stated flow.
