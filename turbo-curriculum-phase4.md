# Turbocharger Learning Platform — Phase 4 Content

## Category 6: System Matching & Sizing
*Putting compressor + turbine + engine together*

---

### Module 6.1: The Matching Process
**Type:** Data Flow

#### Why This Matters
Turbo matching is a systematic process, not guesswork. Starting from engine requirements and working through to hardware selection ensures the turbo actually fits the application. Skipping steps or working backwards from "I want this turbo" leads to mismatches — surge at part throttle, lag that kills driveability, or a turbo that can't hit the power target.

#### Common Pitfalls
- Starting with a turbo and trying to make the engine fit — work from requirements to hardware, not the reverse
- Ignoring part-throttle operating points — full-load peak power is one point; the engine spends most of its time elsewhere
- Treating compressor and turbine selection as independent — they're coupled through shaft speed and must be matched together

#### Content: Nodes & Edges

**Nodes:**

| ID | Label | Type | Description |
|----|-------|------|-------------|
| engine-requirements | Engine Requirements | boundary | The starting point: displacement, RPM range, power/torque targets, response expectations, emissions constraints. Everything flows from here. If requirements are wrong or incomplete, the match will be wrong. |
| airflow-calc | Airflow Calculation | process | Convert power target to required airflow. Engine is an air pump — power = (air × fuel × efficiency). Calculate mass flow at key operating points: peak power, peak torque, typical cruise. |
| pr-target | Pressure Ratio Target | process | Determine boost needed to achieve airflow at each point. Account for altitude if relevant. PR = (P_manifold + losses) / P_inlet. Don't forget intercooler and piping pressure drops. |
| operating-points | Operating Points | flow | Plot the calculated PR and corrected flow for each key condition. These points define where the compressor must operate efficiently. Typically 3-6 points spanning the operating range. |
| compressor-selection | Compressor Selection | process | Find a compressor map where all operating points fall within the efficiency islands with adequate surge margin. No single point should be near surge or choke. Peak efficiency should align with most-used conditions. |
| turbine-sizing | Turbine Sizing | process | Size turbine to provide required shaft power at each condition while meeting response targets. A/R selection balances spool speed against backpressure and top-end flow. VNT expands the usable range. |
| match-validation | Match Validation | process | Check that compressor and turbine work together at the coupled shaft speed. Verify surge margin across transients. Confirm turbine can swallow flow without excessive backpressure. |
| iterate | Iterate if Needed | boundary | If validation fails, revisit earlier steps. Maybe the compressor is too big (surge issues), turbine A/R is wrong (response or power issues), or requirements need adjustment. |

**Edges:**

| From | To | Style | Notes |
|------|----|-------|-------|
| engine-requirements | airflow-calc | solid | Main flow starts here |
| airflow-calc | pr-target | solid | |
| pr-target | operating-points | solid | |
| operating-points | compressor-selection | solid | |
| compressor-selection | turbine-sizing | solid | |
| engine-requirements | turbine-sizing | dashed | Response requirements feed directly to turbine sizing |
| turbine-sizing | match-validation | solid | |
| match-validation | iterate | solid | |
| iterate | compressor-selection | dashed | Feedback loop for iteration |

---

### Module 6.2: Engine Trade-off Matrix
**Type:** Concept Map

#### Why This Matters
Every turbo choice involves trade-offs — you can't maximize everything simultaneously. Understanding which trade-offs matter for your application helps you make intentional compromises rather than stumbling into problems. A street car, a race car, and a commercial truck make different trade-offs even at similar power levels.

#### Common Pitfalls
- Trying to optimize everything — accepting that some parameters will be "good enough" rather than "best" is necessary
- Applying race car priorities to a street car — ultimate power matters less than driveability in daily driving
- Ignoring emissions constraints in modern applications — turbo sizing directly affects ability to meet regulatory targets

#### Content: Branches

**1. Power vs. Response**
- **Details:** Larger compressors flow more air (more power potential) but have more inertia (slower spool). This is the fundamental trade-off. Peak power and instant response are competing goals.
- **Syntax:** `Inertia ∝ D⁵ (roughly) — 20% larger wheel ≈ 50% more inertia`
- **Children:**
  - Larger compressor = more peak power potential
  - Larger compressor = slower transient response
  - Ball bearings help but don't eliminate inertia penalty
  - Two-stage or electric assist can break the trade-off (at cost)

**2. Response vs. Efficiency**
- **Details:** Small turbine A/R improves spool but increases backpressure (pumping loss = reduced efficiency). Optimal efficiency often requires a larger turbine than optimal response. VNT helps by adjusting effective A/R with operating condition.
- **Syntax:** `Pumping loss = ∫(P_exhaust - P_intake) dV`
- **Children:**
  - Small A/R = fast spool, high backpressure, more pumping work
  - Large A/R = slower spool, better efficiency at high load
  - VNT can optimize both by adjusting with condition
  - Trade-off is sharpest in fixed-geometry systems

**3. Efficiency vs. Emissions**
- **Details:** Turbo sizing affects exhaust temperatures, EGR capability, and aftertreatment performance. A very efficient turbine might cool exhaust too much for catalyst light-off or DPF regen. Emissions compliance sometimes requires sacrificing thermodynamic efficiency.
- **Syntax:** null
- **Children:**
  - Cold exhaust = slow catalyst light-off = higher cold-start emissions
  - EGR requires pressure differential (turbine backpressure helps)
  - DPF regen needs exhaust heat — too efficient = too cold
  - Emissions calibration drives turbo sizing on modern engines

**4. Surge Margin vs. Map Coverage**
- **Details:** Conservative sizing (smaller compressor, more surge margin) leaves performance on the table. Aggressive sizing (larger compressor, tighter margins) risks surge during transients. The right balance depends on how the engine is used.
- **Syntax:** `Surge margin = (Flow_operating - Flow_surge) / Flow_operating × 100%`
- **Children:**
  - Street cars need more margin (unpredictable transients)
  - Race cars can run tighter (controlled conditions)
  - Throttle lift, backfires push operating point toward surge
  - VNT/blow-off valves provide active surge management

**5. Cost vs. Capability**
- **Details:** Advanced technologies (ball bearings, VNT, electric assist, two-stage) improve performance but add cost. The right choice depends on application value. A $100k vehicle can justify $2k in turbo upgrades; a $25k vehicle probably can't.
- **Syntax:** null
- **Children:**
  - Journal bearings: lowest cost, adequate for many applications
  - Ball bearings: ~2× cost, meaningful response improvement
  - VNT: ~2-3× cost, dramatically expanded operating range
  - Electric assist: ~5× cost, eliminates lag entirely

**6. Application-Specific Priorities**
- **Details:** Different applications weight these trade-offs differently. Knowing your priority ranking helps navigate the choices.
- **Syntax:** null
- **Children:**
  - Performance street: Response > Power > Efficiency > Cost
  - Racing: Power > Response > Cost > Efficiency
  - Commercial truck: Efficiency > Durability > Emissions > Response
  - Economy passenger: Cost > Emissions > Efficiency > Response

---

### Module 6.3: Transient Response & Lag
**Type:** Data Flow

#### Why This Matters
Turbo lag is the delay between demanding power and getting it. It's determined by physics — the rotor must accelerate, which requires torque, which requires exhaust energy. Understanding what drives lag helps you design for response and diagnose sluggish systems.

#### Common Pitfalls
- Blaming "lag" when the real issue is compressor surge (they feel different but both feel slow)
- Assuming lag is fixed — it varies dramatically with operating point, altitude, and temperature
- Treating lag as purely a turbo problem — engine airpath, fueling response, and controls all contribute

#### Content: Nodes & Edges

**Nodes:**

| ID | Label | Type | Description |
|----|-------|------|-------------|
| driver-demand | Driver Demand | boundary | Tip-in: throttle opens, more air requested. The engine control system commands higher boost. The turbo must accelerate from its current state to a higher speed. |
| exhaust-energy | Exhaust Energy Available | process | Turbine power comes from exhaust enthalpy. At tip-in, exhaust flow and temperature are still low (engine was at light load). Available energy limits how fast the turbine can accelerate the rotor. |
| turbine-torque | Turbine Torque | flow | Torque on the shaft = turbine power / shaft speed. This torque must overcome compressor load and bearing friction, leaving net torque to accelerate the rotor. |
| rotor-inertia | Rotor Inertia | process | The rotating assembly (shaft + turbine wheel + compressor wheel) has rotational inertia. Angular acceleration = Net torque / Inertia. Lower inertia = faster acceleration. |
| shaft-accel | Shaft Acceleration | flow | The rotor speeds up according to Newton's second law (rotational form). This is the physics of lag — the rotor takes time to accelerate because it has mass. |
| compressor-delivery | Compressor Delivery | process | As shaft speed increases, compressor pressure ratio and flow increase. The engine receives more air, makes more power, produces more exhaust energy — a positive feedback loop. |
| boost-achieved | Boost Achieved | boundary | Eventually the rotor reaches the speed needed for target boost. The transient is complete. Time from demand to delivery is "turbo lag." |
| design-levers | Design Levers | process | What can be changed to reduce lag: smaller/lighter wheels (less inertia), smaller turbine A/R (more energy extraction at low flow), ball bearings (less friction), electric assist (adds torque directly). |

**Edges:**

| From | To | Style | Notes |
|------|----|-------|-------|
| driver-demand | exhaust-energy | solid | Sequence starts with demand |
| exhaust-energy | turbine-torque | solid | |
| turbine-torque | rotor-inertia | solid | |
| rotor-inertia | shaft-accel | solid | |
| shaft-accel | compressor-delivery | solid | |
| compressor-delivery | boost-achieved | solid | |
| compressor-delivery | exhaust-energy | dashed | Positive feedback loop |
| design-levers | rotor-inertia | dashed | Design affects inertia |
| design-levers | turbine-torque | dashed | Design affects energy extraction |

---

### Module 6.4: Sizing Estimation Workflow
**Type:** Data Flow

#### Why This Matters
Before diving into detailed matching, you need a starting point — a rough frame size and map family to evaluate. This workflow gets you from engine specs to a reasonable first estimate, avoiding the trap of random map browsing or copying someone else's build without understanding why it works.

#### Common Pitfalls
- Using displacement alone to size — power target matters more than displacement. A 2.0L making 400hp needs a different turbo than a 2.0L making 250hp
- Ignoring volumetric efficiency — turbo engines often exceed 100% VE due to boost. Use realistic values for the boost level
- Forgetting to account for intercooler and piping losses — intake manifold pressure isn't the same as compressor outlet pressure

#### Content: Nodes & Edges

**Nodes:**

| ID | Label | Type | Description |
|----|-------|------|-------------|
| engine-specs | Engine Specs | boundary | Gather the inputs: displacement (liters), target peak power (hp/kW), power RPM, target peak torque, torque RPM, fuel type (affects AFR). These define the air demand. |
| bsfc-assumption | BSFC Assumption | process | Brake Specific Fuel Consumption links power to fuel flow. Typical: 0.50-0.60 lb/hp-hr for gasoline, 0.35-0.45 for diesel. Conservative assumptions are safer for initial sizing. |
| afr | Air-Fuel Ratio | process | Stoichiometric is 14.7:1 for gasoline, ~14.5:1 for diesel. Performance targets often run richer (12-13:1 gasoline). This links fuel flow to air flow: Air = Fuel × AFR. |
| mass-flow-calc | Mass Flow Calculation | flow | From power and BSFC, calculate fuel flow. From fuel flow and AFR, calculate air mass flow. This is the flow rate the compressor must deliver at peak power. Formula: ṁ_air = (Power × BSFC × AFR) / 60 |
| pr-estimate | Pressure Ratio Estimate | process | Estimate required PR from boost target. Account for ~2-4 psi pressure drop across intercooler and piping. Add intake restriction (typically 0.5-1 psi). PR = (P_manifold + losses) / P_ambient. |
| corrected-flow | Corrected Flow Calculation | process | Correct the mass flow for reference conditions if inlet conditions differ from standard. This is the X-axis value for map plotting. |
| frame-selection | Frame Size Selection | process | With target PR and corrected flow, identify compressor families where this point lands in a good efficiency region. Rule of thumb: inducer size ≈ 1mm per 8-12 hp for gasoline. |
| map-evaluation | Map Evaluation | boundary | Pull candidate maps and plot the operating point. Check that peak power point has surge margin and part-throttle points don't choke. Iterate on frame/trim selection. |

**Edges:**

| From | To | Style | Notes |
|------|----|-------|-------|
| engine-specs | bsfc-assumption | solid | |
| bsfc-assumption | afr | solid | |
| afr | mass-flow-calc | solid | |
| mass-flow-calc | pr-estimate | solid | |
| pr-estimate | corrected-flow | solid | |
| corrected-flow | frame-selection | solid | |
| frame-selection | map-evaluation | solid | |
| map-evaluation | frame-selection | dashed | Iteration loop |

#### Bonus: The Math

**Mass Flow Calculation:**
```
Fuel flow (lb/hr) = Power (hp) × BSFC (lb/hp-hr)
Air flow (lb/hr) = Fuel flow × AFR
Air flow (lb/min) = Air flow (lb/hr) / 60

Example (350hp gasoline):
- BSFC = 0.55 lb/hp-hr
- AFR = 12.5:1 (performance tune)
- Fuel flow = 350 × 0.55 = 192.5 lb/hr
- Air flow = 192.5 × 12.5 = 2406 lb/hr = 40.1 lb/min
```

**Pressure Ratio Calculation:**
```
PR = (P_manifold + ΔP_intercooler + ΔP_piping) / (P_ambient - ΔP_filter)

Example (22 psi boost target at sea level):
- P_manifold = 14.7 + 22 = 36.7 psia
- ΔP_intercooler = 2 psi
- ΔP_piping = 1 psi
- ΔP_filter = 0.5 psi
- PR = (36.7 + 2 + 1) / (14.7 - 0.5) = 39.7 / 14.2 = 2.80
```

**Frame Size Rule of Thumb:**
```
Inducer (mm) ≈ Power (hp) / 8 to Power (hp) / 12

Example (350hp):
- Conservative: 350 / 8 = 44mm inducer
- Aggressive: 350 / 12 = 29mm inducer
- Typical: ~38-42mm inducer range
```

---

## Interactive Tool: Sizing Estimator

### Purpose
Let the learner input engine specs and see estimated frame size, calculated airflow, and where the operating point would land on a generic map. Provides hands-on practice with the sizing workflow.

### Inputs

| Parameter | Type | Range/Options | Notes |
|-----------|------|---------------|-------|
| Displacement | number | 0.5 - 15.0 L | Engine displacement in liters |
| Target Power | number | 50 - 2000 hp | Peak power target |
| Power RPM | number | 3000 - 10000 | RPM at peak power |
| Fuel Type | select | Gasoline / Diesel / E85 | Affects BSFC and AFR defaults |
| Target Boost | number | 5 - 50 psi | Gauge pressure target |
| Altitude | number | 0 - 12000 ft | Optional, for altitude correction |

### Calculations Performed

1. **BSFC Estimate:**
   - Gasoline: 0.50 - 0.60 lb/hp-hr (varies with tune level)
   - Diesel: 0.35 - 0.45 lb/hp-hr
   - E85: 0.65 - 0.75 lb/hp-hr (more fuel, same power)

2. **AFR Selection:**
   - Gasoline stoich: 14.7:1, performance: 12.0 - 13.0:1
   - Diesel stoich: 14.5:1, typical: 20 - 25:1 (lean)
   - E85 stoich: 9.8:1, performance: 8.5 - 9.5:1

3. **Mass Flow Rate:**
   ```
   ṁ_air (lb/min) = (HP × BSFC × AFR) / 60
   ```

4. **Pressure Ratio:**
   ```
   PR = (14.7 + Boost + 3) / (P_ambient - 0.5)
   where P_ambient adjusted for altitude
   ```

5. **Corrected Mass Flow:**
   ```
   ṁ_corr = ṁ_actual × √(T_inlet/T_ref) / (P_inlet/P_ref)
   ```

6. **Frame Size Estimate:**
   ```
   Inducer_min = HP / 12 (aggressive)
   Inducer_max = HP / 8 (conservative)
   ```

### Outputs

1. **Calculated Values:**
   - Mass flow at peak power (lb/min)
   - Required pressure ratio
   - Corrected mass flow (if altitude specified)
   - Estimated inducer diameter range (mm)

2. **Visual: Generic Map Plot:**
   - Shows operating point on simplified compressor map outline
   - Indicates surge line, choke region, efficiency zones
   - Point color: green (good), yellow (marginal), red (problematic)

3. **Warnings/Guidance:**
   - "PR > 3.5: Consider two-stage system"
   - "Operating point near surge line: Consider smaller trim"
   - "Very high flow: May need parallel twins"

4. **Frame Recommendations:**
   - Lists typical turbo frame sizes that might work
   - e.g., "GT35 class (58-62mm inducer)" or "GTX3076R range"

### Challenge Mode

Pool of 8-12 challenges at varying difficulty:

**Easy:**
- "Size a turbo for a 2.0L street car making 300hp at 6500 RPM on gasoline"
- "What flow rate does a 400hp diesel need?"

**Medium:**
- "A 3.5L V6 targets 450hp at 6000 RPM. It will be driven at altitude (5000ft). Calculate the corrected flow and PR."
- "Compare sizing for the same engine at 350hp vs 500hp — how does frame size change?"

**Hard:**
- "A 2.0L engine needs 380hp but must spool by 3000 RPM for driveability. What trade-offs are required?"
- "Size for a diesel making 600hp that must meet emissions — what additional constraints apply?"

### Implementation Structure

```javascript
const SizingEstimator = ({ onClose }) => {
  // Input state
  const [displacement, setDisplacement] = useState(2.0);
  const [targetPower, setTargetPower] = useState(350);
  const [powerRPM, setPowerRPM] = useState(6500);
  const [fuelType, setFuelType] = useState('gasoline');
  const [targetBoost, setTargetBoost] = useState(20);
  const [altitude, setAltitude] = useState(0);
  
  // Calculated state
  const [results, setResults] = useState(null);
  
  // Challenge mode state
  const [showChallenges, setShowChallenges] = useState(false);
  const [currentChallenge, setCurrentChallenge] = useState(null);
  const [challengeProgress, setChallengeProgress] = useState([]);
  
  // Calculation functions
  const calculateSizing = () => { /* ... */ };
  const getBSFC = (fuel, power) => { /* ... */ };
  const getAFR = (fuel) => { /* ... */ };
  const getAltitudePressure = (alt) => { /* ... */ };
  const getFrameRecommendation = (flow, pr) => { /* ... */ };
  
  // Render map visualization
  const renderMapPlot = (flow, pr) => { /* SVG with operating point */ };
  
  return (
    <div className="modal">
      {/* Input panel */}
      {/* Results panel */}
      {/* Map visualization */}
      {/* Challenge mode toggle */}
    </div>
  );
};
```

### UI Layout

```
┌─────────────────────────────────────────────────────────────┐
│  Sizing Estimator                              [Challenge] X │
├─────────────────────────────────────────────────────────────┤
│  ┌─────────────────┐  ┌─────────────────────────────────┐   │
│  │ INPUTS          │  │ GENERIC COMPRESSOR MAP          │   │
│  │                 │  │                                 │   │
│  │ Displacement:   │  │     PR                          │   │
│  │ [2.0    ] L     │  │      ↑   ___                    │   │
│  │                 │  │    3 │  /   \                   │   │
│  │ Target Power:   │  │      │ │  ●  │ ← Your point    │   │
│  │ [350    ] hp    │  │    2 │  \___/                   │   │
│  │                 │  │      │                          │   │
│  │ Power RPM:      │  │    1 └──────────────→ Flow      │   │
│  │ [6500   ]       │  │                                 │   │
│  │                 │  └─────────────────────────────────┘   │
│  │ Fuel Type:      │                                        │
│  │ [Gasoline ▼]    │  ┌─────────────────────────────────┐   │
│  │                 │  │ RESULTS                         │   │
│  │ Target Boost:   │  │                                 │   │
│  │ [20     ] psi   │  │ Mass Flow: 42.3 lb/min          │   │
│  │                 │  │ Pressure Ratio: 2.72            │   │
│  │ Altitude:       │  │ Frame Size: 54-62mm inducer     │   │
│  │ [0      ] ft    │  │                                 │   │
│  │                 │  │ Recommendation: GT35R class     │   │
│  │ [Calculate]     │  │ ✓ Good surge margin             │   │
│  └─────────────────┘  └─────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
```

---

## Summary: Phase 4 Content

| Category | Module | Type | Key Focus |
|----------|--------|------|-----------|
| **6. System Matching & Sizing** | 6.1 The Matching Process | Data Flow | Requirements → airflow → PR → compressor → turbine → validation |
| | 6.2 Engine Trade-off Matrix | Concept Map | Power vs response, efficiency vs emissions, cost vs capability |
| | 6.3 Transient Response & Lag | Data Flow | Physics of lag: energy → torque → inertia → acceleration |
| | 6.4 Sizing Estimation Workflow | Data Flow | Specs → BSFC → AFR → mass flow → PR → frame selection |
| | **Sizing Estimator Tool** | Interactive | Hands-on practice with sizing calculations |

**Phase 4 Totals:**
- 4 modules (3 Data Flow, 1 Concept Map)
- 1 interactive tool (Sizing Estimator)

**Running Platform Totals (after Phase 4):**
- 8 categories (6 with content, 2 pending)
- 23 modules
- 3 interactive tools (Compressor Map Trainer, Turbine Map Trainer, Sizing Estimator)
