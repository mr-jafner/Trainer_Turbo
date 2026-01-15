import React, { useState, useEffect, useCallback } from 'react';

// ============================================================================
// CURRICULUM DATA - Category 1: Turbocharger Fundamentals
// ============================================================================

const curriculum = {
  fundamentals: {
    id: 'fundamentals',
    title: 'Turbocharger Fundamentals',
    description: 'The physics foundation and vocabulary',
    color: '#3b82f6',
    modules: [
      {
        id: 'energy-flow',
        title: 'Energy Flow Through a Turbocharger',
        type: 'dataflow',
        why: "Every turbo decision traces back to energy conversion efficiency. Understanding where energy enters, transforms, and exits lets you predict how design changes affect performance — and diagnose where losses occur when performance falls short.",
        pitfalls: [
          "Treating the turbo as a 'free' power source — the energy comes from exhaust backpressure, which costs pumping work",
          "Ignoring heat transfer losses in the bearing housing — significant energy never reaches the compressor",
          "Forgetting that shaft power must overcome bearing friction before doing useful compression work"
        ],
        content: {
          description: 'Exhaust pulse energy converts to compressed intake air through the turbocharger',
          nodes: [
            // Main vertical flow (left side)
            { id: 'exhaust', label: 'Exhaust\nPulse', type: 'boundary', x: 60, y: 30 },
            { id: 'turbine-inlet', label: 'Turbine\nHousing', type: 'process', x: 60, y: 120 },
            { id: 'turbine-wheel', label: 'Turbine\nWheel', type: 'process', x: 60, y: 210 },
            { id: 'shaft', label: 'Shaft', type: 'flow', x: 60, y: 300 },
            { id: 'compressor-wheel', label: 'Compressor\nWheel', type: 'process', x: 60, y: 390 },
            { id: 'compressor-outlet', label: 'Compressor\nHousing', type: 'process', x: 60, y: 480 },
            { id: 'charged-air', label: 'Charged\nAir', type: 'boundary', x: 60, y: 570 },
            // Bearing system branch (right of shaft)
            { id: 'bearings', label: 'Bearing\nSystem', type: 'process', x: 220, y: 300 },
            { id: 'heat-loss', label: 'Heat to\nOil/Coolant', type: 'boundary', x: 220, y: 400 },
            // Future module previews (grayed out, right side)
            { id: 'wastegate', label: 'Wastegate\nBypass', type: 'future', x: 220, y: 120, futureModule: 'Turbine Technologies' },
            { id: 'intercooler', label: 'Intercooler', type: 'future', x: 220, y: 570, futureModule: 'Engine Systems Integration' }
          ],
          edges: [
            { from: 'exhaust', to: 'turbine-inlet' },
            { from: 'turbine-inlet', to: 'turbine-wheel' },
            { from: 'turbine-wheel', to: 'shaft' },
            { from: 'shaft', to: 'bearings', style: 'dashed' },
            { from: 'bearings', to: 'heat-loss', style: 'dashed' },
            { from: 'shaft', to: 'compressor-wheel' },
            { from: 'compressor-wheel', to: 'compressor-outlet' },
            { from: 'compressor-outlet', to: 'charged-air' },
            // Future edges (shown dimmed)
            { from: 'turbine-inlet', to: 'wastegate', style: 'future' },
            { from: 'charged-air', to: 'intercooler', style: 'future' }
          ],
          reveals: {
            'exhaust': "Exhaust gas carries both thermal energy (heat) and kinetic energy (velocity). The pulsating nature of exhaust flow matters — turbines can extract more energy from discrete pulses than from steady flow at the same average pressure. This is why manifold design and firing order affect turbo response.",
            'turbine-inlet': "The turbine housing (volute) accelerates and directs exhaust gas onto the wheel. The A/R ratio here controls the trade-off between low-end response (small A/R, higher velocity at low flow) and top-end power (large A/R, less restriction at high flow). Think of it like a nozzle — smaller opening means faster flow but more backpressure.",
            'turbine-wheel': "The turbine extracts energy through expansion — exhaust gas drops in pressure and temperature as it does work on the blades. Typical turbine efficiency is 70-80%. The expansion ratio (inlet pressure / outlet pressure) determines available energy. Blade geometry affects whether the turbine favors steady-state efficiency or transient response.",
            'shaft': "The shaft transmits power from turbine to compressor. It's the energy bottleneck — every watt of compressor work must pass through here. Shaft speed directly ties turbine and compressor operation together, which is why matching matters. Typical speeds: 80,000-300,000+ RPM depending on frame size.",
            'bearings': "Bearings support the shaft while allowing rotation at extreme speeds. They consume 1-5% of shaft power as friction losses. Journal bearings need oil film pressure; ball bearings reduce friction but cost more. Thrust bearings handle axial loads from pressure differences across the wheels.",
            'compressor-wheel': "The compressor adds energy to intake air through centrifugal acceleration. Air enters axially at the inducer and exits radially at higher velocity. The diffuser (and volute) then converts this velocity to pressure. Compressor efficiency is typically 70-78% — the rest becomes heat in the charged air.",
            'compressor-outlet': "The compressor housing collects high-velocity air from the wheel and converts velocity to static pressure (diffusion). Housing design affects both efficiency and the surge margin. A/R ratio here affects flow capacity and pressure recovery.",
            'charged-air': "The output: air at higher pressure and density than ambient, but also higher temperature. Charge air temperature rise is unavoidable (compression heats air), which is why intercoolers exist. Denser air means more oxygen per cycle, enabling more fuel and more power.",
            'heat-loss': "Not all energy reaches the compressor. Heat conducts through the bearing housing from the hot turbine side to oil and coolant. This thermal load must be managed — it affects oil life and bearing durability. On hot shutdown, heat soak can damage bearings if oil flow stops while temperatures remain high."
          }
        }
      },
      {
        id: 'key-parameters',
        title: 'Key Parameters & Terminology',
        type: 'conceptmap',
        why: "These parameters appear on every map, spec sheet, and engineering discussion. Knowing what they mean — and how they relate — lets you speak the language and quickly interpret turbo data without constantly looking things up.",
        pitfalls: [
          "Confusing pressure ratio with boost pressure — PR is a ratio (absolute outlet / absolute inlet), while boost is gauge pressure above ambient",
          "Using uncorrected values when comparing data from different test conditions — always check if data is corrected to standard conditions",
          "Treating A/R as a single number — compressor A/R and turbine A/R serve different purposes and aren't interchangeable"
        ],
        content: {
          central: 'Turbo Parameters',
          branches: [
            {
              id: 'pressure-ratio',
              label: 'Pressure Ratio (PR)',
              color: '#3b82f6',
              details: "The ratio of compressor outlet absolute pressure to inlet absolute pressure. This is the fundamental measure of how much the compressor 'squeezes' the air. PR = P2/P1 (absolute pressures). A PR of 2.0 means outlet pressure is twice inlet pressure.",
              syntax: "PR = P₂/P₁ = (P_boost + P_atm) / P_atm\nExample: 14.7 psi boost at sea level → PR = (14.7 + 14.7) / 14.7 = 2.0",
              children: [
                'Always use absolute pressures, not gauge',
                'Sea level ambient ≈ 14.7 psia (101.3 kPa)',
                'Higher altitude = lower P1 = higher PR for same boost',
                'Maps show PR on Y-axis'
              ]
            },
            {
              id: 'mass-flow',
              label: 'Mass Flow Rate',
              color: '#10b981',
              details: "The mass of air flowing through the compressor per unit time. Unlike volumetric flow, mass flow accounts for density — it tells you how much oxygen actually reaches the engine. Measured in lb/min or kg/s.",
              syntax: "ṁ = ρ × V̇ = (P × V̇) / (R × T)\nEngine demand: ṁ ≈ (Displacement × RPM × Vol.Eff × ρ) / 2",
              children: [
                'Mass flow determines engine power potential',
                'Density varies with pressure and temperature',
                'Maps show mass flow on X-axis',
                'Corrected mass flow standardizes to reference conditions'
              ]
            },
            {
              id: 'corrected-params',
              label: 'Corrected Parameters',
              color: '#f59e0b',
              details: "Parameters adjusted to standard reference conditions (usually 537°R/298K and 14.7 psia/101.3 kPa) so data from different test conditions can be compared. Corrected values remove the effect of varying inlet temperature and pressure.",
              syntax: "ṁ_corr = ṁ × √(T₁/T_ref) / (P₁/P_ref)\nN_corr = N / √(T₁/T_ref)",
              children: [
                'Essential for comparing maps tested at different conditions',
                'Corrected speed appears on map speed lines',
                'SAE J1826 defines standard reference conditions',
                'Hot day = lower corrected flow for same actual flow'
              ]
            },
            {
              id: 'efficiency',
              label: 'Isentropic Efficiency',
              color: '#8b5cf6',
              details: "The ratio of ideal (isentropic) work to actual work. Higher efficiency means less wasted energy and lower charge air temperature. Compressor efficiency typically 65-78%, turbine 70-82%. Shown as contour islands on compressor maps.",
              syntax: "η_c = (T₂s - T₁) / (T₂ - T₁) = (PR^((γ-1)/γ) - 1) / (T₂/T₁ - 1)\nwhere γ ≈ 1.4 for air",
              children: [
                'Peak efficiency island = optimal operating region',
                'Efficiency drops near surge and choke',
                'Lower efficiency = hotter charge air',
                'Affects intercooler sizing requirements'
              ]
            },
            {
              id: 'ar-ratio',
              label: 'A/R Ratio',
              color: '#ef4444',
              details: "Area divided by Radius — describes the housing geometry. The cross-sectional area of the volute passage divided by the distance from the turbo centerline to that area's centroid. Smaller A/R = higher velocity (better spool) but more restriction (less top-end).",
              syntax: "A/R = Cross-section Area / Centroid Radius\nUnits: typically cm² / cm = cm, or in² / in = in",
              children: [
                'Turbine A/R most critical for response vs. power trade-off',
                'Smaller A/R = faster spool, more backpressure',
                'Larger A/R = more top-end flow, slower response',
                'Compressor A/R affects surge margin'
              ]
            },
            {
              id: 'trim',
              label: 'Trim',
              color: '#ec4899',
              details: "The ratio of inducer area to exducer area, expressed as a percentage (or squared ratio × 100). Describes wheel geometry — whether it's 'steep' or 'flat'. Affects flow capacity and where efficiency peaks occur.",
              syntax: "Trim = (D_inducer / D_exducer)² × 100\nExample: 52mm inducer, 68mm exducer → Trim = (52/68)² × 100 = 58",
              children: [
                'Higher trim = larger inducer = more flow capacity',
                'Compressor trim affects surge line position',
                'Turbine trim affects response and efficiency curve',
                'Not directly comparable across different wheel diameters'
              ]
            }
          ]
        }
      },
      {
        id: 'auto-vs-commercial',
        title: 'Automotive vs Commercial Divergence',
        type: 'conceptmap',
        why: "Automotive and commercial applications have fundamentally different duty cycles, lifespans, and priorities. A turbo optimized for one will underperform in the other. Understanding these differences helps you ask the right questions when matching or troubleshooting.",
        pitfalls: [
          "Applying automotive transient expectations to heavy-duty applications — commercial engines often operate at steady state for hours",
          "Using automotive reliability standards for commercial — 150k miles is end-of-life for cars but just break-in for trucks",
          "Ignoring emissions architecture differences — commercial regulations and aftertreatment strategies differ significantly"
        ],
        content: {
          central: 'Application Differences',
          branches: [
            {
              id: 'duty-cycle',
              label: 'Duty Cycle',
              color: '#3b82f6',
              details: "How the engine spends its time across the operating range. Automotive sees constant transients — acceleration, deceleration, varying loads. Commercial often runs steady-state at rated power for extended periods. This fundamentally changes what 'good performance' means.",
              syntax: null,
              children: [
                'Automotive: Transient-dominated, wide RPM range',
                'Commercial: Steady-state dominated, narrower sweet spot',
                'Affects thermal cycling and fatigue life',
                'Commercial values efficiency at rated; auto values response across range'
              ]
            },
            {
              id: 'frame-size',
              label: 'Frame Sizes',
              color: '#10b981',
              details: "Physical turbo dimensions scale with engine displacement and power. Automotive typically 40-70mm compressor wheels; commercial 70-120mm+. Larger turbos have more rotational inertia — slower response but higher flow capacity. Two-stage systems common in large commercial for both range and response.",
              syntax: "Rough sizing: ~1mm inducer per 10hp target\nAutomotive: GT15-GT35 class\nCommercial: GT37-GT55+, or two-stage",
              children: [
                'Larger wheels = more inertia = slower spool',
                'Commercial often uses VNT or two-stage to manage range',
                'Ball bearings help automotive transients',
                'Journal bearings preferred in commercial for durability'
              ]
            },
            {
              id: 'reliability',
              label: 'Durability Targets',
              color: '#f59e0b',
              details: "Expected service life differs by an order of magnitude. Automotive turbos target 150,000 miles; Class 8 trucks target 1,000,000+ miles. This drives material choices, bearing systems, and safety margins. Commercial turbos are often rebuilt multiple times over vehicle life.",
              syntax: "Automotive: ~150k miles / 5,000 hours\nCommercial: ~1M miles / 25,000+ hours\nB10 life (90% survival) is the spec metric",
              children: [
                'Commercial uses conservative speeds, larger safety margins',
                'Bearing life is limiting factor in both',
                'Commercial turbos designed for field rebuild',
                'Warranty implications drive design conservatism'
              ]
            },
            {
              id: 'emissions',
              label: 'Emissions Strategy',
              color: '#8b5cf6',
              details: "Both face strict emissions regulations, but the strategies differ. Automotive trends toward smaller turbos (downspeeding) with gasoline particulate filters. Commercial relies heavily on EGR (requiring turbo pressure management), SCR, and DPF — turbo sizing directly affects EGR capability and aftertreatment temperatures.",
              syntax: null,
              children: [
                'Commercial: Turbo enables high-pressure EGR flow',
                'Automotive: Turbo supports engine downsizing',
                'Commercial needs exhaust temp management for regen',
                'VNT common in commercial for EGR control'
              ]
            },
            {
              id: 'response',
              label: 'Response Requirements',
              color: '#ef4444',
              details: "Automotive buyers notice turbo lag during acceleration — response is a marketable feature. Commercial operators care less about 0-60 times and more about lugging ability and fuel economy at cruise. This shifts optimization targets significantly.",
              syntax: null,
              children: [
                'Automotive: Sub-2-second lag targets common',
                'Commercial: Acceptable lag is longer, 3-5+ seconds',
                'Automotive drives ball bearing and twin-scroll adoption',
                'Commercial optimizes efficiency at rated power point'
              ]
            },
            {
              id: 'operating-env',
              label: 'Operating Environment',
              color: '#ec4899',
              details: "Commercial vehicles face harsher and more varied conditions — extreme temperatures, altitude variation (mountain grades), sustained high loads, vibration from rough roads. Automotive sees more thermal cycling but shorter sustained stress. Environmental robustness requirements differ accordingly.",
              syntax: null,
              children: [
                'Commercial: High altitude operation critical (mountain passes)',
                'Commercial: Extreme ambient temps (-40°F to 120°F)',
                'Automotive: More stop-start thermal cycles',
                'Commercial: Higher vibration and shock loads'
              ]
            }
          ]
        }
      }
    ]
  },
  // Category 2: Compressor Aerodynamics
  compressor: {
    id: 'compressor',
    title: 'Compressor Aerodynamics',
    description: 'The cold side — sizing decisions and map reading',
    color: '#10b981',
    modules: [
      {
        id: 'compressor-wheel-geometry',
        title: 'Compressor Wheel Geometry',
        type: 'conceptmap',
        why: "Wheel geometry determines where a compressor performs best. Understanding inducer, exducer, blade angles, and trim lets you predict how a wheel will behave — and explains why the same frame size can have very different maps depending on wheel selection.",
        pitfalls: [
          "Assuming bigger inducer always means more flow — it shifts the map but also affects surge margin",
          "Comparing trim numbers across different wheel diameters — trim is only meaningful within the same exducer size",
          "Ignoring blade angle effects — backsweep affects both efficiency peak location and surge margin"
        ],
        content: {
          central: 'Compressor Wheel',
          branches: [
            {
              id: 'inducer',
              label: 'Inducer',
              color: '#3b82f6',
              details: "The inlet eye of the compressor wheel where air enters axially. Inducer diameter is the primary determinant of airflow capacity. Larger inducer = more flow potential, but also more inertia and potentially different surge characteristics.",
              syntax: "Inducer diameter measured at blade leading edge\nTypical range: 40-100mm (automotive to commercial)",
              children: [
                'Sets maximum flow capacity of the wheel',
                'Larger inducer = higher flow, more inertia',
                'Inducer-to-exducer ratio defines trim',
                'Hub diameter also matters (annulus area)'
              ]
            },
            {
              id: 'exducer',
              label: 'Exducer',
              color: '#10b981',
              details: "The outer diameter where air exits the wheel radially at high velocity. Exducer diameter determines the peripheral speed and therefore the maximum pressure ratio achievable. This is often the 'frame size' reference dimension.",
              syntax: "Exducer diameter measured at blade trailing edge\nTip speed = π × D_exducer × N",
              children: [
                'Determines maximum pressure ratio capability',
                'Tip speed limited by material stress (~500-550 m/s)',
                'Larger exducer = higher PR capability, more inertia',
                'Often used to name wheel size (e.g., "60mm wheel")'
              ]
            },
            {
              id: 'trim',
              label: 'Trim',
              color: '#f59e0b',
              details: "The squared ratio of inducer to exducer diameter, expressed as a number. Trim describes the wheel's 'shape' — whether it's relatively flat (low trim) or steep (high trim). Higher trim means larger inducer relative to exducer.",
              syntax: "Trim = (D_inducer / D_exducer)² × 100\nExample: 56mm/76mm = (0.737)² × 100 = 54 trim",
              children: [
                'Higher trim = more flow capacity for given exducer',
                'Higher trim shifts surge line right (more flow before surge)',
                'Lower trim = better low-flow efficiency',
                'Typical range: 45-65 for most applications'
              ]
            },
            {
              id: 'backsweep',
              label: 'Blade Backsweep',
              color: '#8b5cf6',
              details: "The angle of the blade trailing edge relative to radial. Modern compressors use significant backsweep (25-40°) to improve efficiency and widen the operating range. More backsweep = wider map but slightly lower peak PR capability.",
              syntax: "Backsweep angle measured from radial direction\nTypical modern designs: 25-40° backsweep",
              children: [
                'More backsweep = wider surge-to-choke range',
                'More backsweep = higher peak efficiency',
                'Less backsweep = higher PR but narrower map',
                'Radial blades (0° backsweep) rarely used today'
              ]
            },
            {
              id: 'blade-count',
              label: 'Blade Count & Splitters',
              color: '#ef4444',
              details: "Number of full blades and splitter blades affects flow guidance and efficiency. More blades = better guidance at low flow but more friction loss at high flow. Splitters add guidance without full inducer blockage.",
              syntax: "Common: 6 full + 6 splitter (6+6)\nRange: 5+5 to 8+8 depending on application",
              children: [
                'More blades = better guidance, more blockage',
                'Splitters add guidance without inducer blockage',
                'Blade count affects acoustic signature',
                'Optimization depends on target operating range'
              ]
            },
            {
              id: 'hub-geometry',
              label: 'Hub & Shroud',
              color: '#ec4899',
              details: "The hub (center body) and shroud (outer casing) contours guide airflow through the wheel. Hub shape affects axial-to-radial flow transition. Tip clearance between blade and shroud is critical — too much clearance kills efficiency.",
              syntax: "Tip clearance target: 0.3-0.5mm typical\nToo tight = risk of rub; too loose = recirculation losses",
              children: [
                'Hub contour affects flow transition smoothness',
                'Tip clearance is critical efficiency parameter',
                'Shroud geometry affects surge behavior',
                'Ported shroud designs recirculate to delay surge'
              ]
            }
          ]
        }
      },
      {
        id: 'compressor-map-anatomy',
        title: 'Anatomy of a Compressor Map',
        type: 'dataflow',
        why: "The compressor map is your primary tool for sizing and validating turbo selection. Every line and contour tells you something about where the compressor will work well — and where it will fail. Learning to read maps fluently lets you evaluate match quality at a glance.",
        pitfalls: [
          "Reading pressure ratio as boost pressure — PR is a ratio of absolutes, not gauge pressure. At altitude, same PR means less boost.",
          "Ignoring efficiency islands — operating at 65% efficiency instead of 75% means significantly hotter charge air",
          "Assuming the surge line is a wall — surge is a region, not a line. Margin is required for transients."
        ],
        content: {
          description: 'Compressor map structure showing how operating points relate to performance boundaries',
          nodes: [
            // Y-axis explanation
            { id: 'pr-axis', label: 'Pressure\nRatio (Y)', type: 'boundary', x: 30, y: 30 },
            // X-axis explanation  
            { id: 'flow-axis', label: 'Mass Flow\n(X)', type: 'boundary', x: 30, y: 130 },
            // Map features
            { id: 'surge-line', label: 'Surge\nLine', type: 'process', x: 180, y: 30 },
            { id: 'speed-lines', label: 'Speed\nLines', type: 'flow', x: 180, y: 130 },
            { id: 'efficiency', label: 'Efficiency\nIslands', type: 'flow', x: 180, y: 230 },
            { id: 'choke', label: 'Choke\nRegion', type: 'process', x: 180, y: 330 },
            // Operating considerations
            { id: 'op-point', label: 'Operating\nPoint', type: 'process', x: 330, y: 130 },
            { id: 'surge-margin', label: 'Surge\nMargin', type: 'boundary', x: 330, y: 30 }
          ],
          edges: [
            { from: 'pr-axis', to: 'surge-line' },
            { from: 'flow-axis', to: 'speed-lines' },
            { from: 'surge-line', to: 'surge-margin' },
            { from: 'speed-lines', to: 'op-point' },
            { from: 'efficiency', to: 'op-point' },
            { from: 'op-point', to: 'choke', style: 'dashed' }
          ],
          reveals: {
            'pr-axis': "The Y-axis shows pressure ratio (P2/P1) — outlet absolute pressure divided by inlet absolute pressure. This is NOT boost pressure. At sea level with 15 psi boost: PR = (14.7 + 15) / 14.7 = 2.02. The same PR at altitude gives less actual boost because inlet pressure is lower.",
            'flow-axis': "The X-axis shows corrected mass flow rate, typically in lb/min or kg/s. 'Corrected' means adjusted to standard reference conditions (usually 77°F/25°C and 14.7 psia). This allows comparing data regardless of test conditions. Actual flow = corrected flow × (P_actual/P_ref) / √(T_actual/T_ref).",
            'surge-line': "The left boundary of stable operation. Cross it and the compressor stalls — flow reverses momentarily, pressure collapses, then rebuilds and surges again. This violent oscillation damages bearings and can destroy wheels. The surge line curves because surge happens at different PR/flow combinations at each speed.",
            'speed-lines': "Lines of constant corrected shaft speed, typically in RPM or % of max. Each line shows all the PR/flow combinations possible at that speed. Moving right along a speed line = opening throttle (more flow, less PR). Speed lines get closer together at high speeds — diminishing returns on more RPM.",
            'efficiency': "Contour lines showing isentropic efficiency (η). The 'islands' show peak efficiency region — typically 72-78% for good compressors. Efficiency drops toward surge (unstable flow), toward choke (sonic losses), and at very low/high speeds. Higher efficiency = cooler charge air = denser mixture.",
            'choke': "The right boundary where flow becomes sonic somewhere in the compressor (usually inducer throat). Beyond choke, more speed gives no more flow — the speed lines bunch up vertically. Operating in choke wastes energy (compressor works hard for no flow gain) and creates excessive heat.",
            'op-point': "Where your engine actually operates on this map. Plot it using: corrected mass flow from engine demand (displacement × RPM × VE × density) and pressure ratio from your boost target. The point should land in a good efficiency island with adequate surge margin. Multiple points for different RPM/load conditions.",
            'surge-margin': "The horizontal distance from your operating point to the surge line, usually expressed as percentage: SM = (ṁ_operating - ṁ_surge) / ṁ_operating × 100%. Minimum 10% for steady-state, 15-20% for transient applications. Sudden throttle lift or backfires push the operating point toward surge."
          }
        }
      },
      {
        id: 'surge-and-choke',
        title: 'Surge & Choke: The Boundaries',
        type: 'faulttree',
        why: "Surge destroys turbos. Choke wastes energy and creates heat. Understanding what causes each boundary — and how to recognize when you're approaching them — is essential for both sizing and troubleshooting. These aren't just lines on a map; they're physical phenomena with real consequences.",
        pitfalls: [
          "Treating surge margin as optional safety factor — it's required for normal transient operation, not just emergencies",
          "Ignoring mild surge (flutter) as harmless — repeated light surge cycles cause cumulative bearing damage",
          "Assuming choke only matters at full throttle — part-throttle choke at high RPM is common with undersized compressors"
        ],
        content: {
          root: 'Operating at Compressor Limits',
          branches: [
            {
              fault: 'Surge Conditions',
              icon: 'error',
              causes: [
                {
                  cause: 'Throttle lift at high boost',
                  detail: 'Sudden throttle closure while boost pressure is high. Pressure downstream has nowhere to go, pushes back against low-flow compressor.',
                  fix: 'Blow-off valve (BOV) or bypass valve vents pressure. Recirculating valve sends air back to inlet.'
                },
                {
                  cause: 'Compressor too large for engine',
                  detail: 'Operating points consistently left of peak efficiency island. Engine cannot flow enough air to keep compressor in stable range.',
                  fix: 'Select smaller compressor trim/frame, or accept limited operating range with careful surge management.'
                },
                {
                  cause: 'Inlet restriction',
                  detail: 'Clogged air filter, collapsed intake hose, or restrictive piping reduces inlet pressure, shifting map left (less corrected flow).',
                  fix: 'Inspect and clear inlet path. Size inlet piping adequately. Monitor inlet restriction.'
                },
                {
                  cause: 'High altitude operation',
                  detail: 'Lower air density means less mass flow for same volumetric flow. Operating points shift left toward surge at altitude.',
                  fix: 'Account for altitude in sizing. VNT can adjust to maintain surge margin. Consider altitude-compensating controls.'
                },
                {
                  cause: 'Backfire or misfire event',
                  detail: 'Pressure wave from engine travels backward through intake, momentarily reversing flow and triggering surge.',
                  fix: 'Address ignition/fueling root cause. Surge from occasional backfire is survivable but indicates other problems.'
                }
              ]
            },
            {
              fault: 'Choke Conditions',
              icon: 'warning',
              causes: [
                {
                  cause: 'Compressor too small for power target',
                  detail: 'Engine demands more airflow than compressor can deliver. Speed increases give no more flow — just more heat.',
                  fix: 'Select larger compressor with adequate flow capacity. Check that peak flow target fits within map.'
                },
                {
                  cause: 'Operating at excessive shaft speed',
                  detail: 'Driving compressor beyond useful range trying to make more boost. Speed lines vertical in choke = wasted energy.',
                  fix: 'Larger compressor, or accept power limitation. Overspeeding also risks mechanical failure.'
                },
                {
                  cause: 'Outlet restriction',
                  detail: 'Restrictive intercooler, piping, or throttle body limits flow. Compressor works hard but flow is blocked downstream.',
                  fix: 'Size charge piping adequately. Check intercooler pressure drop. Verify throttle body sizing.'
                },
                {
                  cause: 'Excessive inlet temperature',
                  detail: 'Hot underhood air or heat soak reduces density. Same actual flow = less corrected flow = shifted operating point.',
                  fix: 'Improve inlet air sourcing. Heat shield compressor inlet. Avoid extended idle before hard acceleration.'
                }
              ]
            },
            {
              fault: 'Surge Symptoms & Detection',
              icon: 'info',
              causes: [
                {
                  cause: 'Audible flutter or "choo-choo" sound',
                  detail: 'Classic surge noise on throttle lift. Mild surge (flutter) is flow oscillation; hard surge is violent reversal.',
                  fix: 'Some flutter on aggressive throttle lift may be acceptable; continuous or heavy surge is not.'
                },
                {
                  cause: 'Boost gauge oscillation',
                  detail: 'Rapid boost pressure fluctuation (several psi swings) indicates flow instability at or near surge.',
                  fix: 'Data log boost pressure at high sample rate. Correlate with throttle position and RPM.'
                },
                {
                  cause: 'Compressor outlet temperature spikes',
                  detail: 'During surge, compression efficiency collapses. Temperature rises sharply as energy goes to heat instead of pressure.',
                  fix: 'Monitor T2 (compressor outlet temp). Spikes during transients indicate surge events.'
                },
                {
                  cause: 'Bearing wear pattern',
                  detail: 'Post-failure inspection shows thrust bearing damage from repeated surge loading. Axial play indicates historical surge.',
                  fix: 'Preventive: check shaft play at service intervals. Pattern indicates need for better surge control.'
                }
              ]
            }
          ]
        }
      },
      {
        id: 'compressor-selection-tradeoffs',
        title: 'Compressor Selection Trade-offs',
        type: 'conceptmap',
        why: "There's no perfect compressor — every choice trades something for something else. Understanding these trade-offs lets you make informed decisions aligned with application priorities, and explains why different applications choose different solutions for similar displacement engines.",
        pitfalls: [
          "Chasing peak efficiency numbers without checking where the island is located — 78% efficiency that's unreachable is worthless",
          "Selecting based on max flow capacity when the application rarely reaches full load — part-throttle efficiency matters for driveability",
          "Ignoring response implications of wheel inertia — a 10% efficiency gain means nothing if lag makes the car undriveable"
        ],
        content: {
          central: 'Compressor Trade-offs',
          branches: [
            {
              id: 'size-response',
              label: 'Size vs Response',
              color: '#3b82f6',
              details: "Larger wheels flow more air but have more rotational inertia. Spool time increases roughly with the cube of diameter. A 20% larger inducer might mean 50% slower response. This is the fundamental tension in compressor selection.",
              syntax: "Inertia ∝ D⁵ (wheel mass × radius²)\nSpool time ∝ Inertia / Available turbine power",
              children: [
                'Larger wheel = more flow capacity = slower spool',
                'Ball bearings reduce but don\'t eliminate inertia effect',
                'Two-stage can provide both flow and response',
                'Application duty cycle determines priority'
              ]
            },
            {
              id: 'trim-surge',
              label: 'Trim vs Surge Margin',
              color: '#10b981',
              details: "Higher trim (larger inducer) moves more air but shifts the entire map right. If your low-load operating points are near the left edge of a lower-trim wheel, a higher-trim wheel might push you into surge at part throttle.",
              syntax: "Higher trim → surge line shifts right → more min flow required\nLower trim → better part-throttle surge margin",
              children: [
                'High trim for peak power applications',
                'Low trim for wide operating range needs',
                'Street cars often need lower trim than expected',
                'Racing with narrow RPM band can use higher trim'
              ]
            },
            {
              id: 'efficiency-range',
              label: 'Peak Efficiency vs Range',
              color: '#f59e0b',
              details: "Compressors optimized for peak efficiency often have narrow high-efficiency islands. Broader maps sacrifice peak efficiency for usable efficiency across a wider range. Match the efficiency island to your actual operating points, not your theoretical maximum.",
              syntax: "Narrow island: 78% peak, 68% at edges\nWide island: 74% peak, 70% at edges",
              children: [
                'Narrow island suits fixed operating point (generator)',
                'Wide island suits variable duty (vehicle)',
                'Check efficiency at ALL key operating points',
                'Part-throttle efficiency affects fuel economy'
              ]
            },
            {
              id: 'pr-capability',
              label: 'PR Capability vs Efficiency',
              color: '#8b5cf6',
              details: "Higher pressure ratio capability requires higher tip speeds, which stress both aerodynamics and materials. Ultra-high-PR compressors often sacrifice efficiency and surge margin. Most applications don't need PR > 3.5; chasing higher numbers has costs.",
              syntax: "Tip speed limit ≈ 500-550 m/s (material dependent)\nHigher PR = higher speed = more stress",
              children: [
                'Most gasoline engines: PR 2.0-3.0',
                'Performance diesel: PR 3.0-4.0',
                'Two-stage for PR > 4.0 typically',
                'Altitude operation increases PR requirement'
              ]
            },
            {
              id: 'housing-match',
              label: 'Housing Options',
              color: '#ef4444',
              details: "The compressor housing (volute) affects map width and surge behavior independently of the wheel. Different A/R housings can tune the same wheel for different applications. Ported shroud housings extend surge margin at the cost of some efficiency.",
              syntax: "Smaller A/R → higher velocity → moves surge left\nPorted shroud → recirculates flow at surge → extends margin",
              children: [
                'Housing A/R fine-tunes map position',
                'Ported shroud trades ~1-2% efficiency for surge margin',
                'Clocking (outlet orientation) affects packaging',
                'Vaneless vs vaned diffuser affects range'
              ]
            },
            {
              id: 'cost-complexity',
              label: 'Cost & Complexity',
              color: '#ec4899',
              details: "Advanced compressor features add cost. Billet wheels are stronger and more precise than cast but cost more. Ported shrouds add machining. Ball bearings cost more than journal. Match investment to application value — a race car justifies costs a delivery truck doesn't.",
              syntax: null,
              children: [
                'Cast wheels: cost-effective, adequate for most OEM',
                'Billet wheels: stronger, tighter tolerance, premium cost',
                'Ported shroud adds manufacturing complexity',
                'Extended tip wheels = patent/licensing considerations'
              ]
            }
          ]
        }
      }
    ]
  },
  turbine: {
    id: 'turbine',
    title: 'Turbine Aerodynamics',
    description: 'The hot side — energy extraction and response',
    color: '#f59e0b',
    modules: [
      {
        id: 'turbine-wheel-geometry',
        title: 'Turbine Wheel Geometry',
        type: 'conceptmap',
        why: "Turbine wheel geometry determines how efficiently exhaust energy becomes shaft power — and how quickly the turbo responds. Understanding the design elements helps you predict turbine behavior and explains why different applications use different wheel designs.",
        pitfalls: [
          "Assuming turbine trim works like compressor trim — the flow direction and physics are different",
          "Ignoring blade count effects on pulse response — fewer blades can mean better transient but worse efficiency",
          "Treating all radial turbines the same — mixed-flow designs behave quite differently from purely radial"
        ],
        content: {
          central: 'Turbine Wheel',
          branches: [
            {
              id: 'inducer-turb',
              label: 'Turbine Inducer',
              color: '#f59e0b',
              details: "The outer diameter where hot exhaust enters the wheel radially. This is the equivalent of the compressor exducer — the largest diameter. Inducer size determines the energy capture area and affects max flow capacity.",
              syntax: "Turbine inducer = entry diameter (radial inflow)\nTypical: 45-90mm for automotive/commercial",
              children: [
                'Sets energy capture area',
                'Larger inducer = more flow capacity',
                'Tip speed at inducer determines stress',
                'Entry blade angle affects incidence matching'
              ]
            },
            {
              id: 'exducer-turb',
              label: 'Turbine Exducer',
              color: '#3b82f6',
              details: "The hub diameter where exhaust exits axially after doing work on the blades. Exducer size affects the exit velocity and back-pressure. The area ratio (inducer²/exducer²) influences the expansion behavior.",
              syntax: "Turbine exducer = exit diameter (axial outflow)\nArea ratio affects pressure recovery",
              children: [
                'Smaller exducer = more work extraction',
                'Too small = high back-pressure, flow restriction',
                'Mixed-flow turbines modify this relationship',
                'Exducer diffuser can recover additional pressure'
              ]
            },
            {
              id: 'trim-turb',
              label: 'Turbine Trim',
              color: '#10b981',
              details: "For turbines, trim = (exducer/inducer)² × 100 — note this is inverted from compressor convention. Higher turbine trim means larger exit relative to inlet. Affects velocity triangle and how energy is extracted across the blade span.",
              syntax: "Turbine Trim = (D_exducer / D_inducer)² × 100\nTypical range: 65-85",
              children: [
                'Higher trim = larger exit area ratio',
                'Lower trim = more aggressive expansion',
                'Affects efficiency curve shape',
                'Interacts with housing A/R selection'
              ]
            },
            {
              id: 'blade-design',
              label: 'Blade Design',
              color: '#8b5cf6',
              details: "Turbine blade shape is complex — curved in 3D to manage the radial-to-axial flow transition while extracting energy. Blade angles at inlet and exit must match the flow conditions. Scalloped or contoured blades reduce inertia.",
              syntax: "Blade angles: inlet ~20-40°, exit ~50-70° from axial\nModern designs use 3D contouring",
              children: [
                'Inlet angle matched to housing flow direction',
                'Exit angle affects leaving velocity',
                '3D contouring improves off-design efficiency',
                'Scalloping reduces inertia for better response'
              ]
            },
            {
              id: 'blade-count-turb',
              label: 'Blade Count',
              color: '#ef4444',
              details: "Fewer blades mean less flow guidance but lower inertia. Turbines typically have 9-12 blades. Racing turbos may use fewer for response; efficiency-focused designs use more. Blade count also affects acoustic signature and vibration.",
              syntax: "Common: 9-12 blades\nLow-inertia designs: 7-9 blades",
              children: [
                'More blades = better efficiency, more inertia',
                'Fewer blades = faster response, less guidance',
                'Prime numbers avoid resonance with housing vanes',
                'Blade count × speed = blade passing frequency'
              ]
            },
            {
              id: 'mixed-flow',
              label: 'Mixed-Flow Design',
              color: '#ec4899',
              details: "Mixed-flow turbines have the inlet angled between radial and axial (typically 20-40° cone angle). This allows higher blade speed at the inlet without overspeeding the inducer, enabling better pulse energy capture.",
              syntax: "Cone angle: 0° = radial, 90° = axial\nMixed-flow typically 20-40° cone",
              children: [
                'Better transient response than pure radial',
                'Captures pulse energy more effectively',
                'Popular in automotive gasoline applications',
                'Trades some steady-state efficiency for response'
              ]
            }
          ]
        }
      },
      {
        id: 'turbine-energy-extraction',
        title: 'Turbine Energy Extraction',
        type: 'dataflow',
        why: "The turbine is an energy conversion device — exhaust enthalpy becomes shaft power. Understanding this conversion process explains why turbine efficiency matters, how pulse energy differs from steady-state, and where energy losses occur. This is the foundation for understanding A/R selection and VNT benefits.",
        pitfalls: [
          "Treating exhaust as steady flow — real engines produce pulses, and pulse energy capture is different from steady-state maps",
          "Ignoring the exhaust back-pressure cost — energy extracted by the turbine comes at the cost of pumping work",
          "Assuming turbine efficiency is constant — it varies significantly with expansion ratio and blade speed ratio"
        ],
        content: {
          description: 'How exhaust gas energy converts to shaft power through the turbine',
          nodes: [
            { id: 'exhaust-pulse', label: 'Exhaust\nPulse', type: 'boundary', x: 60, y: 30 },
            { id: 'enthalpy', label: 'Enthalpy\n(h, T, P)', type: 'flow', x: 60, y: 110 },
            { id: 'volute', label: 'Turbine\nVolute', type: 'process', x: 60, y: 190 },
            { id: 'nozzle-action', label: 'Nozzle\nAcceleration', type: 'flow', x: 60, y: 270 },
            { id: 'blade-work', label: 'Blade\nWork', type: 'process', x: 60, y: 350 },
            { id: 'shaft-power', label: 'Shaft\nPower', type: 'boundary', x: 60, y: 430 },
            { id: 'exit-flow', label: 'Exit Flow\n(lower h,T,P)', type: 'flow', x: 210, y: 350 },
            { id: 'exhaust-out', label: 'To Exhaust\nSystem', type: 'boundary', x: 210, y: 430 },
            { id: 'losses', label: 'Losses', type: 'process', x: 210, y: 190 },
            { id: 'heat-friction', label: 'Heat &\nFriction', type: 'boundary', x: 210, y: 110 }
          ],
          edges: [
            { from: 'exhaust-pulse', to: 'enthalpy' },
            { from: 'enthalpy', to: 'volute' },
            { from: 'volute', to: 'nozzle-action' },
            { from: 'nozzle-action', to: 'blade-work' },
            { from: 'blade-work', to: 'shaft-power' },
            { from: 'blade-work', to: 'exit-flow' },
            { from: 'exit-flow', to: 'exhaust-out' },
            { from: 'volute', to: 'losses', style: 'dashed' },
            { from: 'losses', to: 'heat-friction', style: 'dashed' }
          ],
          reveals: {
            'exhaust-pulse': "Exhaust arrives as discrete pulses, not steady flow. Each cylinder fires in sequence, creating pressure waves. A 4-cylinder at 6000 RPM produces 200 pulses per second. The peak-to-mean pressure ratio can exceed 2:1. Capturing pulse energy is often more important than steady-state efficiency.",
            'enthalpy': "Enthalpy (h) represents total energy content — internal energy plus flow work. It's determined by temperature and pressure. The available energy for extraction is Δh = h₁ - h₂ᵢₛ (isentropic enthalpy drop). Higher T₁ and P₁ mean more available energy, but also more material stress.",
            'volute': "The turbine housing (volute) is a converging scroll that accelerates exhaust tangentially toward the wheel. The A/R ratio determines how much acceleration occurs — smaller A/R = more velocity, more backpressure. Twin-scroll housings keep pulse energy separated between cylinder groups.",
            'nozzle-action': "The volute acts as a nozzle, converting pressure energy to velocity. For VNT turbines, movable vanes control this acceleration — closed vanes create higher velocity (more backpressure, faster spool), open vanes reduce restriction (less backpressure, more top-end flow).",
            'blade-work': "The wheel extracts energy by turning the flow from tangential to axial while slowing it. Work extracted = mass flow × (U₁Cθ₁ - U₂Cθ₂), where U is blade speed and Cθ is tangential gas velocity. The blade speed ratio (U/C) determines efficiency — optimal around 0.7 for radial turbines.",
            'shaft-power': "Power delivered to the shaft drives the compressor. Power = mass flow × Δh × η_turbine. A turbine processing 0.15 kg/s with 200 kJ/kg enthalpy drop at 75% efficiency delivers 22.5 kW. This must overcome bearing friction and drive the compressor against its pressure rise.",
            'exit-flow': "Exhaust leaves at lower pressure and temperature than entry. The expansion ratio (P₁/P₂) is analogous to compressor pressure ratio. Exit velocity still contains energy — some can be recovered in a diffuser, but most goes to the exhaust system. Exit swirl indicates work left on the table.",
            'exhaust-out': "The expanded exhaust continues to the exhaust system, catalysts, DPF, etc. Backpressure downstream affects turbine expansion ratio. Aftertreatment requirements may dictate minimum exhaust temperatures, influencing turbine sizing — too efficient a turbine might overcool the exhaust.",
            'losses': "Real turbines are 70-82% efficient. Losses include: incidence (flow not aligned with blades), friction (boundary layer on blades and housing), clearance (tip leakage), leaving (exit velocity not recovered), and disk friction (windage on wheel back-face).",
            'heat-friction': "Energy not converted to shaft work becomes heat. Some conducts into the bearing housing, affecting oil and coolant temperatures. High turbine inlet temps (900-1050°C for gas, 700-850°C for diesel) drive material selection and housing design."
          }
        }
      },
      {
        id: 'turbine-map-anatomy',
        title: 'Anatomy of a Turbine Map',
        type: 'dataflow',
        why: "Turbine maps characterize flow capacity and efficiency — critical for matching to the engine and predicting backpressure. Unlike compressor maps where you plot operating points, turbine maps help you understand if the turbine can swallow the engine's exhaust flow at acceptable backpressure.",
        pitfalls: [
          "Expecting turbine maps to look like compressor maps — they're formatted differently and answer different questions",
          "Ignoring the mass flow parameter dimension — turbine sizing is primarily about flow capacity matching",
          "Using turbine efficiency numbers without understanding the blade speed ratio dependency"
        ],
        content: {
          description: 'Turbine map structure showing flow capacity and efficiency characteristics',
          nodes: [
            { id: 'mfp-axis', label: 'Mass Flow\nParameter', type: 'boundary', x: 30, y: 30 },
            { id: 'er-axis', label: 'Expansion\nRatio', type: 'boundary', x: 30, y: 120 },
            { id: 'flow-lines', label: 'Speed\nLines', type: 'flow', x: 180, y: 30 },
            { id: 'choke-turb', label: 'Choked\nFlow', type: 'process', x: 180, y: 120 },
            { id: 'efficiency-map', label: 'Efficiency\nvs BSR', type: 'flow', x: 30, y: 220 },
            { id: 'bsr', label: 'Blade Speed\nRatio', type: 'boundary', x: 180, y: 220 },
            { id: 'swallow', label: 'Swallowing\nCapacity', type: 'process', x: 330, y: 75 },
            { id: 'match-check', label: 'Match\nValidation', type: 'boundary', x: 330, y: 170 }
          ],
          edges: [
            { from: 'mfp-axis', to: 'flow-lines' },
            { from: 'er-axis', to: 'choke-turb' },
            { from: 'flow-lines', to: 'swallow' },
            { from: 'choke-turb', to: 'swallow' },
            { from: 'efficiency-map', to: 'bsr' },
            { from: 'swallow', to: 'match-check' },
            { from: 'bsr', to: 'match-check', style: 'dashed' }
          ],
          reveals: {
            'mfp-axis': "Mass Flow Parameter (MFP) normalizes flow to account for temperature and pressure: MFP = ṁ√T / P, typically in units like (lb/min)√°R / psia. This allows comparing turbines regardless of test conditions. Higher MFP = more flow capacity.",
            'er-axis': "Expansion Ratio (ER) = P_inlet / P_outlet (total-to-static or total-to-total). This is the turbine's equivalent of compressor PR. Higher ER means more energy available but also more backpressure on the engine. Typical range 1.5-3.0 for most applications.",
            'flow-lines': "Unlike compressor maps with clear speed lines, turbine flow characteristics depend heavily on whether it's a wastegate, VNT, or fixed-geometry design. VNT maps show lines for different vane positions. Fixed-geometry shows the single flow characteristic curve.",
            'choke-turb': "Turbines choke when the throat (usually at the volute nozzle or wheel inlet) reaches sonic velocity. Beyond choke, flow cannot increase regardless of expansion ratio. The map 'goes vertical' at choke. Choked operation means excessive backpressure and wasted energy.",
            'efficiency-map': "Turbine efficiency is typically plotted against Blade Speed Ratio (BSR or U/C). Peak efficiency occurs at BSR ≈ 0.7 for radial turbines. The efficiency curve is roughly parabolic — efficiency drops on either side of the optimum.",
            'bsr': "BSR = blade tip speed / isentropic spouting velocity = πDN / √(2×Δh_is). It represents how fast the wheel is spinning relative to the gas velocity. Too low BSR (wheel too slow) = flow does work on blade backs. Too high BSR (wheel too fast) = impact losses at entry.",
            'swallow': "Swallowing capacity is whether the turbine can pass the engine's exhaust flow at acceptable backpressure. Engine flow demand = (displaced volume × RPM × VE × fuel-air ratio) adjusted for exhaust temperature. Turbine must pass this at reasonable ER.",
            'match-check': "Good turbine match means: (1) turbine can swallow required flow at ER < 3.0 typically, (2) operating BSR is near peak efficiency (0.6-0.8), (3) transient response meets application needs. VNT allows adjusting the effective A/R to optimize across the range."
          }
        }
      },
      {
        id: 'ar-ratio-demystified',
        title: 'A/R Ratio Demystified',
        type: 'conceptmap',
        why: "A/R is one of the most discussed — and misunderstood — turbo parameters. It fundamentally controls the trade-off between response and top-end power. Understanding what A/R physically represents helps you make informed housing selections and explains VNT behavior.",
        pitfalls: [
          "Treating A/R as a single number without units — it has units of length (cm or inches) and must be compared with same units",
          "Assuming smaller A/R always means faster spool — there are diminishing returns, and too small creates excessive backpressure",
          "Comparing A/R across different frame sizes — A/R only makes sense within a housing family designed for a given wheel"
        ],
        content: {
          central: 'A/R Ratio',
          branches: [
            {
              id: 'definition',
              label: 'Physical Definition',
              color: '#3b82f6',
              details: "A/R = cross-sectional Area of the volute passage divided by the Radius from turbo centerline to that area's centroid. It's measured at a specific point (usually the tongue or minimum area). Units are area/length = length (cm or inches).",
              syntax: "A/R = Area / Radius\nUnits: cm²/cm = cm, or in²/in = in\nTypical turbine: 0.4 - 1.2 (varies by size)",
              children: [
                'Measured at volute tongue or minimum section',
                'Describes housing geometry, not wheel',
                'Same A/R on different frames means different actual area',
                'Must compare within same housing family'
              ]
            },
            {
              id: 'flow-physics',
              label: 'Flow Physics',
              color: '#f59e0b',
              details: "The A/R ratio determines flow velocity entering the turbine wheel. Conservation of angular momentum: as gas spirals inward through decreasing radius, it accelerates. Smaller A/R means higher velocity at the wheel inlet for a given mass flow.",
              syntax: "Velocity ∝ 1/A at constant flow\nSmaller A/R → higher velocity → more backpressure",
              children: [
                'Controls volute exit velocity',
                'Affects incidence angle to wheel blades',
                'Determines acceleration (nozzle effect)',
                'Links to turbine efficiency curve'
              ]
            },
            {
              id: 'small-ar',
              label: 'Small A/R Effects',
              color: '#ef4444',
              details: "Smaller A/R creates higher gas velocity at lower mass flows, allowing the turbine to generate shaft power earlier. This improves spool and low-end response. Trade-off: more exhaust backpressure at all conditions, limiting top-end power.",
              syntax: "Small A/R: fast spool, high backpressure\nBest for: low-end torque, small engines, towing",
              children: [
                'Faster transient response',
                'Higher exhaust manifold pressure',
                'More pumping work for engine',
                'Risk of choking at high flow'
              ]
            },
            {
              id: 'large-ar',
              label: 'Large A/R Effects',
              color: '#10b981',
              details: "Larger A/R reduces restriction, allowing more exhaust flow with less backpressure. Better for peak power but slower spool due to lower gas velocities at low flow. The turbine needs more exhaust energy to get spinning.",
              syntax: "Large A/R: more flow, less backpressure\nBest for: high-RPM power, racing, large displacement",
              children: [
                'Lower exhaust backpressure',
                'Higher peak power potential',
                'Slower transient response',
                'May surge compressor at low speeds'
              ]
            },
            {
              id: 'vnt-advantage',
              label: 'VNT: Variable A/R',
              color: '#8b5cf6',
              details: "Variable Nozzle Turbine (VNT) changes effective A/R by adjusting guide vanes upstream of the wheel. Closed vanes = small effective A/R (fast spool). Open vanes = large effective A/R (top-end flow). This provides both response and power across the range.",
              syntax: "VNT vane position: 0% (closed) to 100% (open)\nEffective A/R varies ~3:1 typically",
              children: [
                'Best of both worlds for transient + power',
                'Enables precise boost control',
                'Supports EGR by creating backpressure on demand',
                'More complex, higher cost than wastegate'
              ]
            },
            {
              id: 'selection-guide',
              label: 'Selection Guidelines',
              color: '#ec4899',
              details: "A/R selection balances response against top-end. Start with the turbo manufacturer's recommendation for your displacement and power target. Then adjust based on priorities: go smaller for better response, larger for peak power. Data logging helps validate the choice.",
              syntax: "Rules of thumb:\nStreet priority → err smaller\nTrack priority → err larger\nVNT → let controls optimize",
              children: [
                'Displacement and power target narrow the range',
                'Twin-scroll adds complexity (asymmetric A/R options)',
                'Altitude operation may want larger for backpressure margin',
                'Validate with exhaust backpressure measurements'
              ]
            }
          ]
        }
      },
      {
        id: 'turbine-technologies-compared',
        title: 'Turbine Technologies Compared',
        type: 'conceptmap',
        why: "Wastegate, VNT, twin-scroll, and asymmetric turbines each solve the response/power trade-off differently. Understanding when each technology is appropriate — and why — helps you evaluate designs and make recommendations for different applications.",
        pitfalls: [
          "Assuming VNT is always better — it's more complex and expensive, and wastegate turbos with proper sizing work fine for many applications",
          "Ignoring the pulse separation benefit of twin-scroll — it's not just about A/R, it's about preserving exhaust pulse energy",
          "Forgetting durability considerations — VNT vanes see extreme temperatures and can be a reliability concern in some applications"
        ],
        content: {
          central: 'Turbine Technologies',
          branches: [
            {
              id: 'wastegate',
              label: 'Wastegate Turbine',
              color: '#6b7280',
              details: "The simplest approach: a fixed-geometry turbine with a bypass valve (wastegate) that opens to limit boost at high exhaust flow. The wastegate diverts exhaust around the turbine when boost target is reached. Simple, reliable, cost-effective.",
              syntax: "Boost control: bypass excess exhaust\nCost: $ | Complexity: Low | Durability: Excellent",
              children: [
                'Fixed A/R means response/power compromise',
                'Internal (built-in) or external wastegate',
                'Simple pneumatic or electronic actuation',
                'Wasted exhaust energy when bypassing'
              ]
            },
            {
              id: 'vnt-tech',
              label: 'VNT (Variable Nozzle)',
              color: '#8b5cf6',
              details: "Adjustable vanes upstream of the turbine wheel change the effective A/R. Closed vanes for fast spool, open vanes for top-end flow. Enables precise boost control across all conditions. Standard on modern diesel, growing in gasoline.",
              syntax: "Boost control: adjust vane angle\nCost: $$$ | Complexity: High | Durability: Good*",
              children: [
                'Variable effective A/R (~3:1 range)',
                'Excellent transient response AND top-end flow',
                'Enables high-pressure EGR systems',
                'Vane mechanism is temperature-sensitive',
                '*Material limits in high-temp gas applications'
              ]
            },
            {
              id: 'twin-scroll',
              label: 'Twin-Scroll',
              color: '#3b82f6',
              details: "Divided turbine housing keeps exhaust pulses separated between cylinder groups (e.g., cyl 1&4 vs 2&3 on I4). Prevents pulse interference, preserving energy. Effectively two smaller turbines in one — good response without sacrificing flow capacity.",
              syntax: "Pulse separation by divided volute\nCost: $$ | Complexity: Medium | Durability: Excellent",
              children: [
                'Preserves exhaust pulse energy',
                'Each scroll can be sized optimally',
                'Requires divided exhaust manifold',
                'Popular in performance gasoline engines'
              ]
            },
            {
              id: 'asymmetric',
              label: 'Asymmetric Twin-Scroll',
              color: '#f59e0b',
              details: "Twin-scroll with deliberately different-sized scrolls. The smaller scroll spools first for response; the larger scroll contributes at higher flows. Provides stepped response characteristics. Used in some heavy-duty applications.",
              syntax: "Split example: 60/40 or 70/30 area ratio\nCost: $$ | Complexity: Medium | Durability: Excellent",
              children: [
                'Staged response: small scroll, then both',
                'Requires unequal manifold runner lengths',
                'Allows tuning response/power balance',
                'More design complexity than symmetric twin'
              ]
            },
            {
              id: 'electric-assist',
              label: 'Electric Assist',
              color: '#10b981',
              details: "Electric motor on the shaft provides boost during spool-up, eliminating turbo lag. The turbine still extracts exhaust energy at higher flows. Enables downsizing without lag penalty. Requires 48V electrical system.",
              syntax: "Motor power: 5-15 kW typical\nCost: $$$$ | Complexity: Very High | Response: Instant",
              children: [
                'Eliminates lag entirely',
                'Enables aggressive downsizing',
                'Requires 48V+ electrical architecture',
                'Turbine can be sized for efficiency, not response'
              ]
            },
            {
              id: 'two-stage',
              label: 'Two-Stage / Sequential',
              color: '#ef4444',
              details: "Two separate turbos: small high-pressure stage for response, large low-pressure stage for flow capacity. Can achieve both fast spool and very high total pressure ratios. Common in commercial diesel for emissions compliance.",
              syntax: "HP turbo: response | LP turbo: flow\nCost: $$$$ | Complexity: Very High | Capability: Excellent",
              children: [
                'Sequential activation or compound operation',
                'Enables very high pressure ratios (4.0+)',
                'Standard on many heavy-duty diesel applications',
                'Complex packaging and controls'
              ]
            }
          ]
        }
      }
    ]
  },
  mechanical: {
    id: 'mechanical',
    title: 'Mechanical Systems',
    description: 'Bearings, lubrication, and structural limits',
    color: '#8b5cf6',
    modules: []
  },
  measurements: {
    id: 'measurements',
    title: 'Measurements & Environment',
    description: 'Testing, data interpretation, and environmental effects',
    color: '#06b6d4',
    modules: []
  },
  matching: {
    id: 'matching',
    title: 'System Matching & Sizing',
    description: 'Putting compressor + turbine + engine together',
    color: '#ec4899',
    modules: []
  },
  integration: {
    id: 'integration',
    title: 'Engine Systems Integration',
    description: 'Emissions, EGR, controls, and air system architecture',
    color: '#84cc16',
    modules: []
  },
  troubleshooting: {
    id: 'troubleshooting',
    title: 'Troubleshooting & Failure Analysis',
    description: 'What goes wrong and how to diagnose it',
    color: '#f97316',
    modules: []
  }
};

// ============================================================================
// STORAGE UTILITIES
// ============================================================================

const STORAGE_KEYS = {
  PROGRESS: 'turbo-learning-progress',
  NOTES: 'turbo-learning-notes'
};

const loadFromStorage = async (key, defaultValue) => {
  try {
    const result = await window.storage.get(key);
    return result ? JSON.parse(result.value) : defaultValue;
  } catch {
    return defaultValue;
  }
};

const saveToStorage = async (key, value) => {
  try {
    await window.storage.set(key, JSON.stringify(value));
  } catch (e) {
    console.error('Storage save failed:', e);
  }
};

// ============================================================================
// VISUALIZATION COMPONENTS
// ============================================================================

// Data Flow Diagram Component
const DataFlowDiagram = ({ content, revealed, onReveal, frozen }) => {
  const { nodes, edges, reveals, description } = content;
  const [hoveredFuture, setHoveredFuture] = useState(null);
  
  const getNodeColor = (type, isRevealed) => {
    const colors = {
      boundary: { bg: '#1e3a5f', border: '#3b82f6', text: '#93c5fd' },
      process: { bg: '#4a3728', border: '#f59e0b', text: '#fcd34d' },
      flow: { bg: '#1a3a2a', border: '#10b981', text: '#6ee7b7' },
      future: { bg: '#1f2937', border: '#4b5563', text: '#6b7280' }
    };
    const c = colors[type] || colors.process;
    if (type === 'future') return c;
    return isRevealed || frozen ? c : { ...c, bg: '#1f2937' };
  };

  // Calculate edge path for vertical layout
  const getEdgePath = (from, to, style) => {
    const fromX = from.x + 50;
    const fromY = from.y + 50;
    const toX = to.x + 50;
    const toY = to.y;
    
    // Straight vertical
    if (Math.abs(fromX - toX) < 10) {
      return `M ${fromX} ${fromY} L ${toX} ${toY}`;
    }
    
    // Horizontal connection (for branches)
    if (Math.abs(fromY - toY + 25) < 30) {
      const midY = from.y + 25;
      return `M ${from.x + 100} ${midY} L ${to.x} ${midY}`;
    }
    
    // Curved path for diagonal connections
    const midY = (fromY + toY) / 2;
    return `M ${fromX} ${fromY} C ${fromX} ${midY}, ${toX} ${midY}, ${toX} ${toY}`;
  };

  return (
    <div className="w-full">
      <p className="text-sm text-gray-400 mb-4 italic">{description}</p>
      <div className="relative bg-gray-900 rounded-lg p-4">
        <svg viewBox="0 0 380 650" className="w-full max-w-sm mx-auto" role="img" aria-label="Energy flow diagram through turbocharger">
          <defs>
            <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
              <polygon points="0 0, 10 3.5, 0 7" fill="#6b7280" />
            </marker>
            <marker id="arrowhead-dashed" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
              <polygon points="0 0, 10 3.5, 0 7" fill="#4b5563" />
            </marker>
            <marker id="arrowhead-future" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
              <polygon points="0 0, 10 3.5, 0 7" fill="#374151" />
            </marker>
          </defs>
          
          {/* Zone labels */}
          <text x="110" y="18" textAnchor="middle" fill="#4b5563" fontSize="10" fontStyle="italic">HOT SIDE</text>
          <text x="110" y="540" textAnchor="middle" fill="#4b5563" fontSize="10" fontStyle="italic">COLD SIDE</text>
          <line x1="10" y1="345" x2="170" y2="345" stroke="#374151" strokeDasharray="4,4" />
          
          {/* Edges */}
          {edges.map((edge, i) => {
            const from = nodes.find(n => n.id === edge.from);
            const to = nodes.find(n => n.id === edge.to);
            if (!from || !to) return null;
            
            const isFuture = edge.style === 'future';
            const isDashed = edge.style === 'dashed';
            const d = getEdgePath(from, to, edge.style);
            
            return (
              <path
                key={i}
                d={d}
                fill="none"
                stroke={isFuture ? '#374151' : isDashed ? '#4b5563' : '#6b7280'}
                strokeWidth="2"
                strokeDasharray={isDashed || isFuture ? '5,5' : 'none'}
                markerEnd={isFuture ? 'url(#arrowhead-future)' : isDashed ? 'url(#arrowhead-dashed)' : 'url(#arrowhead)'}
                opacity={isFuture ? 0.5 : 1}
              />
            );
          })}
          
          {/* Nodes */}
          {nodes.map(node => {
            const isFuture = node.type === 'future';
            const isRevealed = revealed.includes(node.id) || frozen;
            const colors = getNodeColor(node.type, isRevealed);
            const hasReveal = reveals[node.id];
            
            return (
              <g 
                key={node.id} 
                className={isFuture ? 'cursor-help' : hasReveal ? 'cursor-pointer' : ''}
                onClick={() => hasReveal && !isFuture && onReveal(node.id)}
                onMouseEnter={() => isFuture && setHoveredFuture(node.id)}
                onMouseLeave={() => setHoveredFuture(null)}
              >
                <rect
                  x={node.x}
                  y={node.y}
                  width="100"
                  height="50"
                  rx="6"
                  fill={colors.bg}
                  stroke={colors.border}
                  strokeWidth="2"
                  strokeDasharray={isFuture ? '4,4' : 'none'}
                  opacity={isFuture ? 0.6 : 1}
                  className={hasReveal && !isRevealed && !isFuture ? 'animate-pulse' : ''}
                />
                <text
                  x={node.x + 50}
                  y={node.y + 25}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fill={colors.text}
                  fontSize="11"
                  fontWeight="500"
                >
                  {node.label.split('\n').map((line, i) => (
                    <tspan key={i} x={node.x + 50} dy={i === 0 ? '-0.3em' : '1.1em'}>{line}</tspan>
                  ))}
                </text>
                {hasReveal && !isRevealed && !isFuture && (
                  <circle cx={node.x + 90} cy={node.y + 10} r="4" fill="#3b82f6" className="animate-ping" />
                )}
                {isFuture && (
                  <text x={node.x + 50} y={node.y + 62} textAnchor="middle" fill="#4b5563" fontSize="8">
                    (future module)
                  </text>
                )}
                {/* Tooltip for future nodes */}
                {hoveredFuture === node.id && node.futureModule && (
                  <g>
                    <rect x={node.x - 20} y={node.y - 28} width="140" height="22" rx="4" fill="#1f2937" stroke="#4b5563" />
                    <text x={node.x + 50} y={node.y - 14} textAnchor="middle" fill="#9ca3af" fontSize="10">
                      Covered in: {node.futureModule}
                    </text>
                  </g>
                )}
              </g>
            );
          })}
        </svg>
      </div>
      
      {/* Reveals Panel */}
      <div className="mt-4 space-y-2">
        {nodes.filter(n => reveals[n.id] && (revealed.includes(n.id) || frozen)).map(node => (
          <div key={node.id} className="bg-gray-800 rounded-lg p-3 border-l-4 border-blue-500">
            <h4 className="font-medium text-blue-300 mb-1">{node.label.replace('\n', ' ')}</h4>
            <p className="text-sm text-gray-300">{reveals[node.id]}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

// Concept Map Component
const ConceptMap = ({ content, revealed, onReveal, frozen }) => {
  const { central, branches } = content;
  
  return (
    <div className="w-full">
      {/* Central concept */}
      <div className="text-center mb-6">
        <div className="inline-block bg-gray-800 px-6 py-3 rounded-full border-2 border-gray-600">
          <span className="text-xl font-semibold text-white">{central}</span>
        </div>
      </div>
      
      {/* Branches */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {branches.map(branch => {
          const isRevealed = revealed.includes(branch.id) || frozen;
          
          return (
            <div
              key={branch.id}
              className={`rounded-lg border-2 overflow-hidden transition-all cursor-pointer ${
                isRevealed ? 'bg-gray-800' : 'bg-gray-900 hover:bg-gray-800'
              }`}
              style={{ borderColor: branch.color }}
              onClick={() => onReveal(branch.id)}
            >
              <div 
                className="px-4 py-3 flex items-center justify-between"
                style={{ backgroundColor: branch.color + '20' }}
              >
                <span className="font-semibold" style={{ color: branch.color }}>
                  {branch.label}
                </span>
                {!isRevealed && (
                  <span className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: branch.color }} />
                )}
              </div>
              
              {isRevealed && (
                <div className="px-4 py-3 space-y-3">
                  <p className="text-sm text-gray-300">{branch.details}</p>
                  
                  {branch.syntax && (
                    <pre className="text-xs bg-gray-900 p-2 rounded overflow-x-auto text-green-400 font-mono">
                      {branch.syntax}
                    </pre>
                  )}
                  
                  <ul className="space-y-1">
                    {branch.children.map((child, i) => (
                      <li key={i} className="text-sm text-gray-400 flex items-start gap-2">
                        <span style={{ color: branch.color }}>•</span>
                        <span>{child}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

// Fault Tree Component
const FaultTree = ({ content, revealed, onReveal, frozen }) => {
  const { root, branches } = content;
  
  const icons = {
    warning: '⚠️',
    error: '❌',
    info: 'ℹ️'
  };
  
  return (
    <div className="w-full">
      {/* Root problem */}
      <div className="text-center mb-6">
        <div className="inline-block bg-red-900/30 px-6 py-3 rounded-lg border-2 border-red-500">
          <span className="text-lg font-semibold text-red-300">{root}</span>
        </div>
      </div>
      
      {/* Fault branches */}
      <div className="space-y-4">
        {branches.map(branch => {
          const isRevealed = revealed.includes(branch.fault) || frozen;
          
          return (
            <div
              key={branch.fault}
              className={`rounded-lg border overflow-hidden transition-all ${
                isRevealed ? 'bg-gray-800 border-amber-600' : 'bg-gray-900 border-gray-700 cursor-pointer hover:border-amber-600'
              }`}
              onClick={() => !isRevealed && onReveal(branch.fault)}
            >
              <div className="px-4 py-3 flex items-center gap-3 bg-amber-900/20">
                <span>{icons[branch.icon] || icons.warning}</span>
                <span className="font-semibold text-amber-300">{branch.fault}</span>
                {!isRevealed && (
                  <span className="ml-auto w-2 h-2 bg-amber-500 rounded-full animate-pulse" />
                )}
              </div>
              
              {isRevealed && (
                <div className="divide-y divide-gray-700">
                  {branch.causes.map((item, i) => (
                    <div key={i} className="px-4 py-3 grid grid-cols-1 md:grid-cols-3 gap-3">
                      <div>
                        <span className="text-xs text-gray-500 uppercase">Cause</span>
                        <p className="text-sm text-white font-medium">{item.cause}</p>
                      </div>
                      <div>
                        <span className="text-xs text-gray-500 uppercase">Detail</span>
                        <p className="text-sm text-gray-300">{item.detail}</p>
                      </div>
                      <div>
                        <span className="text-xs text-gray-500 uppercase">Fix</span>
                        <p className="text-sm text-green-400">{item.fix}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

// ============================================================================
// INTERACTIVE MAP TRAINERS
// ============================================================================

// Generic SAE-format compressor map data
const compressorMapData = {
  // Surge line points (PR, flow)
  surgeLine: [
    { pr: 1.0, flow: 5 },
    { pr: 1.4, flow: 8 },
    { pr: 1.8, flow: 12 },
    { pr: 2.2, flow: 18 },
    { pr: 2.6, flow: 26 },
    { pr: 3.0, flow: 36 },
    { pr: 3.2, flow: 44 }
  ],
  // Speed lines: array of { rpm, points: [{pr, flow}] }
  speedLines: [
    { rpm: 80000, points: [{ pr: 1.2, flow: 10 }, { pr: 1.15, flow: 20 }, { pr: 1.1, flow: 28 }] },
    { rpm: 100000, points: [{ pr: 1.5, flow: 12 }, { pr: 1.45, flow: 25 }, { pr: 1.35, flow: 38 }, { pr: 1.25, flow: 45 }] },
    { rpm: 120000, points: [{ pr: 1.9, flow: 15 }, { pr: 1.85, flow: 30 }, { pr: 1.7, flow: 48 }, { pr: 1.55, flow: 58 }] },
    { rpm: 140000, points: [{ pr: 2.4, flow: 20 }, { pr: 2.35, flow: 38 }, { pr: 2.15, flow: 55 }, { pr: 1.9, flow: 68 }] },
    { rpm: 160000, points: [{ pr: 2.9, flow: 28 }, { pr: 2.8, flow: 48 }, { pr: 2.55, flow: 65 }, { pr: 2.25, flow: 78 }] },
    { rpm: 180000, points: [{ pr: 3.3, flow: 38 }, { pr: 3.15, flow: 58 }, { pr: 2.85, flow: 75 }, { pr: 2.5, flow: 85 }] }
  ],
  // Efficiency islands (simplified as center point + radius)
  efficiencyIslands: [
    { efficiency: 78, cx: 45, cy: 2.0, rx: 15, ry: 0.3 },
    { efficiency: 76, cx: 45, cy: 2.0, rx: 22, ry: 0.45 },
    { efficiency: 74, cx: 45, cy: 2.0, rx: 28, ry: 0.6 },
    { efficiency: 70, cx: 45, cy: 2.0, rx: 35, ry: 0.8 }
  ]
};

// Compressor Map Trainer Component
const CompressorMapTrainer = ({ onClose }) => {
  const [challenges, setChallenges] = useState([
    { id: 1, type: 'identify', prompt: 'Click on the surge line', target: 'surge', completed: false, difficulty: 'easy' },
    { id: 2, type: 'identify', prompt: 'Click on the 78% peak efficiency island', target: 'eff78', completed: false, difficulty: 'easy' },
    { id: 3, type: 'plot', prompt: 'Plot an operating point at PR=2.2, Flow=40 lb/min', target: { pr: 2.2, flow: 40 }, completed: false, difficulty: 'medium' },
    { id: 4, type: 'calculate', prompt: 'What is the surge margin (%) for a point at PR=2.0, Flow=35?', target: 'surgeMargin', answer: 47, completed: false, difficulty: 'medium' },
    { id: 5, type: 'identify', prompt: 'Click where the compressor would be choked at 160k RPM', target: 'choke160', completed: false, difficulty: 'medium' },
    { id: 6, type: 'plot', prompt: 'Plot the worst efficiency point that\'s still on the 140k speed line', target: { pr: 1.9, flow: 68, desc: 'rightmost' }, completed: false, difficulty: 'hard' }
  ]);
  
  const [currentChallenge, setCurrentChallenge] = useState(0);
  const [feedback, setFeedback] = useState(null);
  const [plotPoint, setPlotPoint] = useState(null);
  const [inputAnswer, setInputAnswer] = useState('');
  
  // Map dimensions and scaling
  const mapWidth = 400;
  const mapHeight = 300;
  const margin = { top: 20, right: 20, bottom: 40, left: 50 };
  const plotWidth = mapWidth - margin.left - margin.right;
  const plotHeight = mapHeight - margin.top - margin.bottom;
  
  // Scale functions
  const flowScale = (flow) => margin.left + (flow / 100) * plotWidth;
  const prScale = (pr) => mapHeight - margin.bottom - ((pr - 1) / 2.5) * plotHeight;
  
  // Inverse scales for click detection
  const flowFromX = (x) => ((x - margin.left) / plotWidth) * 100;
  const prFromY = (y) => ((mapHeight - margin.bottom - y) / plotHeight) * 2.5 + 1;
  
  // Generate path for surge line
  const surgePath = compressorMapData.surgeLine.map((pt, i) => 
    `${i === 0 ? 'M' : 'L'} ${flowScale(pt.flow)} ${prScale(pt.pr)}`
  ).join(' ');
  
  // Generate paths for speed lines
  const speedLinePaths = compressorMapData.speedLines.map(line => ({
    rpm: line.rpm,
    path: line.points.map((pt, i) => 
      `${i === 0 ? 'M' : 'L'} ${flowScale(pt.flow)} ${prScale(pt.pr)}`
    ).join(' ')
  }));
  
  const handleMapClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const flow = flowFromX(x);
    const pr = prFromY(y);
    
    const challenge = challenges[currentChallenge];
    if (!challenge || challenge.completed) return;
    
    if (challenge.type === 'plot') {
      setPlotPoint({ x, y, flow: Math.round(flow), pr: pr.toFixed(2) });
      // Check if close to target
      const target = challenge.target;
      const flowDiff = Math.abs(flow - target.flow);
      const prDiff = Math.abs(pr - target.pr);
      
      if (flowDiff < 5 && prDiff < 0.15) {
        setFeedback({ type: 'success', message: 'Correct! Point plotted accurately.' });
        markComplete(challenge.id);
      } else {
        setFeedback({ type: 'hint', message: `Your point: PR=${pr.toFixed(2)}, Flow=${Math.round(flow)}. Try again!` });
      }
    } else if (challenge.type === 'identify') {
      // Check various identify targets
      if (challenge.target === 'surge' && flow < 30 && x < flowScale(40)) {
        setFeedback({ type: 'success', message: 'Correct! That\'s the surge line.' });
        markComplete(challenge.id);
      } else if (challenge.target === 'eff78' && Math.abs(flow - 45) < 12 && Math.abs(pr - 2.0) < 0.3) {
        setFeedback({ type: 'success', message: 'Correct! The peak efficiency island is in the center of the operating range.' });
        markComplete(challenge.id);
      } else if (challenge.target === 'choke160' && flow > 70 && pr < 2.4 && pr > 2.1) {
        setFeedback({ type: 'success', message: 'Correct! Choke occurs at the right edge of the speed line where it goes nearly vertical.' });
        markComplete(challenge.id);
      } else {
        setFeedback({ type: 'hint', message: 'Not quite. Look more carefully at the map features.' });
      }
    }
  };
  
  const handleAnswerSubmit = () => {
    const challenge = challenges[currentChallenge];
    if (challenge.type === 'calculate') {
      const userAnswer = parseFloat(inputAnswer);
      if (Math.abs(userAnswer - challenge.answer) < 5) {
        setFeedback({ type: 'success', message: `Correct! The surge margin is approximately ${challenge.answer}%.` });
        markComplete(challenge.id);
      } else {
        setFeedback({ type: 'hint', message: `Not quite. SM = (Flow_op - Flow_surge) / Flow_op × 100. The surge flow at PR=2.0 is about 18 lb/min.` });
      }
    }
    setInputAnswer('');
  };
  
  const markComplete = (id) => {
    setChallenges(prev => prev.map(c => c.id === id ? { ...c, completed: true } : c));
    setTimeout(() => {
      if (currentChallenge < challenges.length - 1) {
        setCurrentChallenge(prev => prev + 1);
        setFeedback(null);
        setPlotPoint(null);
      }
    }, 1500);
  };
  
  const completedCount = challenges.filter(c => c.completed).length;
  const challenge = challenges[currentChallenge];
  
  return (
    <div 
      className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4 overflow-y-auto"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-gray-800 rounded-lg max-w-4xl w-full my-4 flex flex-col max-h-[95vh]">
        {/* Sticky Header */}
        <div className="p-4 border-b border-gray-700 flex justify-between items-center sticky top-0 bg-gray-800 rounded-t-lg z-10">
          <div>
            <h2 className="text-xl font-bold text-white">Compressor Map Trainer</h2>
            <p className="text-sm text-gray-400">SAE J1826 Format • Interactive Exercises</p>
          </div>
          <button 
            onClick={onClose} 
            className="text-gray-400 hover:text-white text-2xl w-10 h-10 flex items-center justify-center rounded-lg hover:bg-gray-700"
          >
            ×
          </button>
        </div>
        
        {/* Scrollable Content */}
        <div className="p-4 grid grid-cols-1 lg:grid-cols-2 gap-6 overflow-y-auto flex-1">
          {/* Map Display */}
          <div className="bg-gray-900 rounded-lg p-4">
            <svg 
              width={mapWidth} 
              height={mapHeight} 
              className="w-full cursor-crosshair"
              onClick={handleMapClick}
            >
              {/* Grid */}
              {[1.5, 2.0, 2.5, 3.0, 3.5].map(pr => (
                <g key={pr}>
                  <line x1={margin.left} y1={prScale(pr)} x2={mapWidth - margin.right} y2={prScale(pr)} stroke="#374151" strokeWidth="1" />
                  <text x={margin.left - 5} y={prScale(pr)} textAnchor="end" fill="#6b7280" fontSize="10" dominantBaseline="middle">{pr.toFixed(1)}</text>
                </g>
              ))}
              {[20, 40, 60, 80].map(flow => (
                <g key={flow}>
                  <line x1={flowScale(flow)} y1={margin.top} x2={flowScale(flow)} y2={mapHeight - margin.bottom} stroke="#374151" strokeWidth="1" />
                  <text x={flowScale(flow)} y={mapHeight - margin.bottom + 15} textAnchor="middle" fill="#6b7280" fontSize="10">{flow}</text>
                </g>
              ))}
              
              {/* Efficiency islands */}
              {compressorMapData.efficiencyIslands.map((island, i) => (
                <ellipse
                  key={i}
                  cx={flowScale(island.cx)}
                  cy={prScale(island.cy)}
                  rx={island.rx * plotWidth / 100}
                  ry={island.ry * plotHeight / 2.5}
                  fill="none"
                  stroke={island.efficiency >= 76 ? '#10b981' : '#6b7280'}
                  strokeWidth="1"
                  strokeDasharray={island.efficiency < 76 ? '3,3' : 'none'}
                  opacity="0.6"
                />
              ))}
              <text x={flowScale(45)} y={prScale(2.0)} textAnchor="middle" fill="#10b981" fontSize="9">78%</text>
              
              {/* Speed lines */}
              {speedLinePaths.map((line, i) => (
                <g key={i}>
                  <path d={line.path} fill="none" stroke="#60a5fa" strokeWidth="1.5" />
                  <text 
                    x={flowScale(compressorMapData.speedLines[i].points[0].flow) - 5} 
                    y={prScale(compressorMapData.speedLines[i].points[0].pr)} 
                    fill="#60a5fa" 
                    fontSize="8"
                    textAnchor="end"
                  >
                    {line.rpm / 1000}k
                  </text>
                </g>
              ))}
              
              {/* Surge line */}
              <path d={surgePath} fill="none" stroke="#ef4444" strokeWidth="2.5" />
              <text x={flowScale(20)} y={prScale(1.6)} fill="#ef4444" fontSize="9" fontWeight="bold">SURGE</text>
              
              {/* User plot point */}
              {plotPoint && (
                <g>
                  <circle cx={plotPoint.x} cy={plotPoint.y} r="6" fill="#f59e0b" stroke="#fff" strokeWidth="2" />
                  <text x={plotPoint.x + 10} y={plotPoint.y - 10} fill="#f59e0b" fontSize="9">
                    PR:{plotPoint.pr} F:{plotPoint.flow}
                  </text>
                </g>
              )}
              
              {/* Axis labels */}
              <text x={mapWidth / 2} y={mapHeight - 5} textAnchor="middle" fill="#9ca3af" fontSize="11">Corrected Mass Flow (lb/min)</text>
              <text x={15} y={mapHeight / 2} textAnchor="middle" fill="#9ca3af" fontSize="11" transform={`rotate(-90, 15, ${mapHeight / 2})`}>Pressure Ratio</text>
            </svg>
          </div>
          
          {/* Challenge Panel */}
          <div className="space-y-4">
            {/* Progress */}
            <div className="flex gap-1">
              {challenges.map((c, i) => (
                <div
                  key={c.id}
                  className={`h-2 flex-1 rounded ${
                    c.completed ? 'bg-green-500' : i === currentChallenge ? 'bg-blue-500' : 'bg-gray-600'
                  }`}
                />
              ))}
            </div>
            <p className="text-sm text-gray-400">{completedCount}/{challenges.length} challenges completed</p>
            
            {/* Current Challenge */}
            {challenge && !challenge.completed && (
              <div className="bg-gray-700 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <span className={`px-2 py-0.5 rounded text-xs ${
                    challenge.difficulty === 'easy' ? 'bg-green-600' : 
                    challenge.difficulty === 'medium' ? 'bg-yellow-600' : 'bg-red-600'
                  }`}>
                    {challenge.difficulty}
                  </span>
                  <span className="text-sm text-gray-400">Challenge {currentChallenge + 1}</span>
                </div>
                <p className="text-white font-medium mb-3">{challenge.prompt}</p>
                
                {challenge.type === 'calculate' && (
                  <div className="flex gap-2">
                    <input
                      type="number"
                      value={inputAnswer}
                      onChange={(e) => setInputAnswer(e.target.value)}
                      placeholder="Enter your answer (%)"
                      className="flex-1 bg-gray-600 rounded px-3 py-2 text-white"
                    />
                    <button
                      onClick={handleAnswerSubmit}
                      className="px-4 py-2 bg-blue-600 hover:bg-blue-500 rounded text-white"
                    >
                      Submit
                    </button>
                  </div>
                )}
                
                {challenge.type !== 'calculate' && (
                  <p className="text-sm text-gray-400 italic">Click on the map to answer</p>
                )}
              </div>
            )}
            
            {/* Feedback */}
            {feedback && (
              <div className={`p-3 rounded-lg ${
                feedback.type === 'success' ? 'bg-green-900/50 border border-green-600' : 'bg-yellow-900/50 border border-yellow-600'
              }`}>
                <p className={feedback.type === 'success' ? 'text-green-300' : 'text-yellow-300'}>
                  {feedback.message}
                </p>
              </div>
            )}
            
            {/* All complete */}
            {completedCount === challenges.length && (
              <div className="bg-green-900/30 border border-green-600 rounded-lg p-4 text-center">
                <p className="text-green-300 text-lg font-semibold mb-2">🎉 All challenges completed!</p>
                <p className="text-gray-400 text-sm">You've mastered compressor map reading fundamentals.</p>
              </div>
            )}
            
            {/* Legend */}
            <div className="bg-gray-700/50 rounded-lg p-3 mt-4">
              <p className="text-sm font-semibold text-gray-300 mb-2">Map Legend</p>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-0.5 bg-red-500"></div>
                  <span className="text-gray-400">Surge Line</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-0.5 bg-blue-400"></div>
                  <span className="text-gray-400">Speed Lines (RPM)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 border border-green-500 rounded-full"></div>
                  <span className="text-gray-400">Efficiency Islands</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-amber-500 rounded-full"></div>
                  <span className="text-gray-400">Operating Point</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Turbine Map Trainer Component
const TurbineMapTrainer = ({ onClose }) => {
  const [challenges, setChallenges] = useState([
    { id: 1, type: 'identify', prompt: 'Click on the choked flow region', target: 'choke', completed: false, difficulty: 'easy' },
    { id: 2, type: 'identify', prompt: 'Identify where efficiency is highest (BSR ≈ 0.7)', target: 'peakEff', completed: false, difficulty: 'easy' },
    { id: 3, type: 'calculate', prompt: 'If turbine inlet temp is 900K and pressure is 2.5 bar abs, what is the MFP for 0.15 kg/s flow?', target: 'mfp', answer: 1.8, completed: false, difficulty: 'medium' },
    { id: 4, type: 'identify', prompt: 'Click where a VNT would operate with vanes 50% open', target: 'vnt50', completed: false, difficulty: 'medium' },
    { id: 5, type: 'calculate', prompt: 'At BSR = 0.5, approximately what efficiency (%) would you expect?', target: 'lowBsrEff', answer: 65, completed: false, difficulty: 'hard' }
  ]);
  
  const [currentChallenge, setCurrentChallenge] = useState(0);
  const [feedback, setFeedback] = useState(null);
  const [inputAnswer, setInputAnswer] = useState('');
  
  const mapWidth = 400;
  const mapHeight = 250;
  const margin = { top: 20, right: 20, bottom: 40, left: 50 };
  
  // Scale for turbine flow map (MFP vs ER)
  const erScale = (er) => margin.left + ((er - 1) / 2.5) * (mapWidth - margin.left - margin.right);
  const mfpScale = (mfp) => mapHeight - margin.bottom - (mfp / 3) * (mapHeight - margin.top - margin.bottom);
  
  // Scale for efficiency map (Eff vs BSR)
  const bsrScale = (bsr) => margin.left + ((bsr - 0.3) / 0.7) * (mapWidth - margin.left - margin.right);
  const effScale = (eff) => mapHeight - margin.bottom - ((eff - 40) / 50) * (mapHeight - margin.top - margin.bottom);
  
  const handleFlowMapClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const challenge = challenges[currentChallenge];
    if (!challenge || challenge.completed || challenge.type !== 'identify') return;
    
    // Choke is at high ER, flat MFP region
    if (challenge.target === 'choke' && x > mapWidth * 0.7) {
      setFeedback({ type: 'success', message: 'Correct! The turbine chokes when MFP stops increasing with ER.' });
      markComplete(challenge.id);
    } else if (challenge.target === 'vnt50' && x > mapWidth * 0.4 && x < mapWidth * 0.6 && y > mapHeight * 0.4) {
      setFeedback({ type: 'success', message: 'Correct! At 50% vane opening, the turbine operates in the middle of its flow range.' });
      markComplete(challenge.id);
    } else if (challenge.target !== 'choke' && challenge.target !== 'vnt50') {
      // Not a flow map challenge
    } else {
      setFeedback({ type: 'hint', message: 'Not quite. Look at where the flow curve flattens.' });
    }
  };
  
  const handleEffMapClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    
    const challenge = challenges[currentChallenge];
    if (!challenge || challenge.completed || challenge.type !== 'identify') return;
    
    // Peak efficiency at BSR ≈ 0.7
    if (challenge.target === 'peakEff' && x > mapWidth * 0.5 && x < mapWidth * 0.7) {
      setFeedback({ type: 'success', message: 'Correct! Peak turbine efficiency occurs at BSR ≈ 0.7 for radial turbines.' });
      markComplete(challenge.id);
    } else if (challenge.target === 'peakEff') {
      setFeedback({ type: 'hint', message: 'Look for the peak of the efficiency curve (around BSR = 0.7).' });
    }
  };
  
  const handleAnswerSubmit = () => {
    const challenge = challenges[currentChallenge];
    if (challenge.type === 'calculate') {
      const userAnswer = parseFloat(inputAnswer);
      const tolerance = challenge.target === 'mfp' ? 0.3 : 8;
      if (Math.abs(userAnswer - challenge.answer) < tolerance) {
        const explanations = {
          mfp: 'MFP = ṁ√T / P = 0.15 × √900 / 2.5 = 0.15 × 30 / 2.5 = 1.8',
          lowBsrEff: 'At BSR = 0.5, efficiency drops significantly from peak. Around 65% is typical.'
        };
        setFeedback({ type: 'success', message: `Correct! ${explanations[challenge.target]}` });
        markComplete(challenge.id);
      } else {
        const hints = {
          mfp: 'Remember: MFP = ṁ√T / P. Make sure units are consistent (kg/s, K, bar).',
          lowBsrEff: 'The efficiency curve is roughly parabolic. At BSR = 0.5, you\'re well left of the peak.'
        };
        setFeedback({ type: 'hint', message: hints[challenge.target] });
      }
    }
    setInputAnswer('');
  };
  
  const markComplete = (id) => {
    setChallenges(prev => prev.map(c => c.id === id ? { ...c, completed: true } : c));
    setTimeout(() => {
      if (currentChallenge < challenges.length - 1) {
        setCurrentChallenge(prev => prev + 1);
        setFeedback(null);
      }
    }, 1500);
  };
  
  const completedCount = challenges.filter(c => c.completed).length;
  const challenge = challenges[currentChallenge];
  
  return (
    <div 
      className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4 overflow-y-auto"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-gray-800 rounded-lg max-w-4xl w-full my-4 flex flex-col max-h-[95vh]">
        {/* Sticky Header */}
        <div className="p-4 border-b border-gray-700 flex justify-between items-center sticky top-0 bg-gray-800 rounded-t-lg z-10">
          <div>
            <h2 className="text-xl font-bold text-white">Turbine Map Trainer</h2>
            <p className="text-sm text-gray-400">Flow Capacity & Efficiency Characteristics</p>
          </div>
          <button 
            onClick={onClose} 
            className="text-gray-400 hover:text-white text-2xl w-10 h-10 flex items-center justify-center rounded-lg hover:bg-gray-700"
          >
            ×
          </button>
        </div>
        
        {/* Scrollable Content */}
        <div className="p-4 overflow-y-auto flex-1">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">
            {/* Flow Capacity Map */}
            <div className="bg-gray-900 rounded-lg p-3">
              <p className="text-sm text-gray-400 mb-2 font-medium">Flow Capacity (MFP vs Expansion Ratio)</p>
              <svg width={mapWidth} height={mapHeight} className="w-full cursor-crosshair" onClick={handleFlowMapClick}>
                {/* Grid */}
                {[1.5, 2.0, 2.5, 3.0, 3.5].map(er => (
                  <g key={er}>
                    <line x1={erScale(er)} y1={margin.top} x2={erScale(er)} y2={mapHeight - margin.bottom} stroke="#374151" strokeWidth="1" />
                    <text x={erScale(er)} y={mapHeight - margin.bottom + 15} textAnchor="middle" fill="#6b7280" fontSize="9">{er}</text>
                  </g>
                ))}
                {[0.5, 1.0, 1.5, 2.0, 2.5].map(mfp => (
                  <g key={mfp}>
                    <line x1={margin.left} y1={mfpScale(mfp)} x2={mapWidth - margin.right} y2={mfpScale(mfp)} stroke="#374151" strokeWidth="1" />
                    <text x={margin.left - 5} y={mfpScale(mfp)} textAnchor="end" fill="#6b7280" fontSize="9" dominantBaseline="middle">{mfp}</text>
                  </g>
                ))}
                
                {/* Flow characteristic curve (fixed geometry) */}
                <path
                  d={`M ${erScale(1.2)} ${mfpScale(0.3)} 
                      Q ${erScale(1.8)} ${mfpScale(1.2)}, ${erScale(2.2)} ${mfpScale(1.8)}
                      Q ${erScale(2.8)} ${mfpScale(2.2)}, ${erScale(3.5)} ${mfpScale(2.3)}`}
                  fill="none"
                  stroke="#f59e0b"
                  strokeWidth="2.5"
                />
                
                {/* VNT envelope (dashed) */}
                <path
                  d={`M ${erScale(1.2)} ${mfpScale(0.5)} Q ${erScale(2.0)} ${mfpScale(1.8)}, ${erScale(3.5)} ${mfpScale(2.8)}`}
                  fill="none"
                  stroke="#8b5cf6"
                  strokeWidth="1.5"
                  strokeDasharray="5,3"
                />
                <path
                  d={`M ${erScale(1.2)} ${mfpScale(0.15)} Q ${erScale(2.0)} ${mfpScale(0.8)}, ${erScale(3.5)} ${mfpScale(1.2)}`}
                  fill="none"
                  stroke="#8b5cf6"
                  strokeWidth="1.5"
                  strokeDasharray="5,3"
                />
                
                {/* Choke region indicator */}
                <rect x={erScale(2.8)} y={margin.top} width={mapWidth - margin.right - erScale(2.8)} height={mapHeight - margin.top - margin.bottom} fill="#ef4444" opacity="0.1" />
                <text x={erScale(3.1)} y={margin.top + 15} fill="#ef4444" fontSize="9">CHOKE</text>
                
                {/* Labels */}
                <text x={mapWidth / 2} y={mapHeight - 5} textAnchor="middle" fill="#9ca3af" fontSize="10">Expansion Ratio (P1/P2)</text>
                <text x={12} y={mapHeight / 2} textAnchor="middle" fill="#9ca3af" fontSize="10" transform={`rotate(-90, 12, ${mapHeight / 2})`}>MFP</text>
                
                {/* Legend */}
                <line x1={mapWidth - 100} y1={margin.top + 5} x2={mapWidth - 80} y2={margin.top + 5} stroke="#f59e0b" strokeWidth="2" />
                <text x={mapWidth - 75} y={margin.top + 8} fill="#f59e0b" fontSize="8">Fixed</text>
                <line x1={mapWidth - 100} y1={margin.top + 18} x2={mapWidth - 80} y2={margin.top + 18} stroke="#8b5cf6" strokeWidth="1.5" strokeDasharray="5,3" />
                <text x={mapWidth - 75} y={margin.top + 21} fill="#8b5cf6" fontSize="8">VNT range</text>
              </svg>
            </div>
            
            {/* Efficiency Map */}
            <div className="bg-gray-900 rounded-lg p-3">
              <p className="text-sm text-gray-400 mb-2 font-medium">Efficiency vs Blade Speed Ratio</p>
              <svg width={mapWidth} height={mapHeight} className="w-full cursor-crosshair" onClick={handleEffMapClick}>
                {/* Grid */}
                {[0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1.0].map(bsr => (
                  <g key={bsr}>
                    <line x1={bsrScale(bsr)} y1={margin.top} x2={bsrScale(bsr)} y2={mapHeight - margin.bottom} stroke="#374151" strokeWidth="1" />
                    <text x={bsrScale(bsr)} y={mapHeight - margin.bottom + 15} textAnchor="middle" fill="#6b7280" fontSize="9">{bsr}</text>
                  </g>
                ))}
                {[50, 60, 70, 80].map(eff => (
                  <g key={eff}>
                    <line x1={margin.left} y1={effScale(eff)} x2={mapWidth - margin.right} y2={effScale(eff)} stroke="#374151" strokeWidth="1" />
                    <text x={margin.left - 5} y={effScale(eff)} textAnchor="end" fill="#6b7280" fontSize="9" dominantBaseline="middle">{eff}%</text>
                  </g>
                ))}
                
                {/* Efficiency curve (parabolic) */}
                <path
                  d={`M ${bsrScale(0.35)} ${effScale(45)} 
                      Q ${bsrScale(0.5)} ${effScale(65)}, ${bsrScale(0.65)} ${effScale(78)}
                      Q ${bsrScale(0.72)} ${effScale(80)}, ${bsrScale(0.78)} ${effScale(78)}
                      Q ${bsrScale(0.9)} ${effScale(68)}, ${bsrScale(1.0)} ${effScale(55)}`}
                  fill="none"
                  stroke="#10b981"
                  strokeWidth="2.5"
                />
                
                {/* Peak marker */}
                <circle cx={bsrScale(0.7)} cy={effScale(80)} r="5" fill="#10b981" />
                <text x={bsrScale(0.7)} y={effScale(80) - 10} textAnchor="middle" fill="#10b981" fontSize="9" fontWeight="bold">Peak η</text>
                
                {/* Optimal zone */}
                <rect x={bsrScale(0.6)} y={margin.top} width={bsrScale(0.8) - bsrScale(0.6)} height={mapHeight - margin.top - margin.bottom} fill="#10b981" opacity="0.1" />
                
                {/* Labels */}
                <text x={mapWidth / 2} y={mapHeight - 5} textAnchor="middle" fill="#9ca3af" fontSize="10">Blade Speed Ratio (U/C)</text>
                <text x={12} y={mapHeight / 2} textAnchor="middle" fill="#9ca3af" fontSize="10" transform={`rotate(-90, 12, ${mapHeight / 2})`}>Efficiency</text>
              </svg>
            </div>
          </div>
          
          {/* Challenge Panel */}
          <div className="bg-gray-700 rounded-lg p-4">
            {/* Progress */}
            <div className="flex gap-1 mb-3">
              {challenges.map((c, i) => (
                <div
                  key={c.id}
                  className={`h-2 flex-1 rounded ${
                    c.completed ? 'bg-green-500' : i === currentChallenge ? 'bg-amber-500' : 'bg-gray-600'
                  }`}
                />
              ))}
            </div>
            
            {challenge && !challenge.completed ? (
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className={`px-2 py-0.5 rounded text-xs ${
                    challenge.difficulty === 'easy' ? 'bg-green-600' : 
                    challenge.difficulty === 'medium' ? 'bg-yellow-600' : 'bg-red-600'
                  }`}>
                    {challenge.difficulty}
                  </span>
                  <span className="text-sm text-gray-400">Challenge {currentChallenge + 1}</span>
                </div>
                <p className="text-white font-medium mb-3">{challenge.prompt}</p>
                
                {challenge.type === 'calculate' && (
                  <div className="flex gap-2">
                    <input
                      type="number"
                      step="0.1"
                      value={inputAnswer}
                      onChange={(e) => setInputAnswer(e.target.value)}
                      placeholder="Enter your answer"
                      className="flex-1 bg-gray-600 rounded px-3 py-2 text-white"
                    />
                    <button onClick={handleAnswerSubmit} className="px-4 py-2 bg-amber-600 hover:bg-amber-500 rounded text-white">
                      Submit
                    </button>
                  </div>
                )}
                
                {challenge.type === 'identify' && (
                  <p className="text-sm text-gray-400 italic">Click on the appropriate map to answer</p>
                )}
              </div>
            ) : completedCount === challenges.length ? (
              <div className="text-center py-2">
                <p className="text-green-300 text-lg font-semibold">🎉 All turbine map challenges completed!</p>
              </div>
            ) : null}
            
            {feedback && (
              <div className={`mt-3 p-3 rounded-lg ${
                feedback.type === 'success' ? 'bg-green-900/50 border border-green-600' : 'bg-yellow-900/50 border border-yellow-600'
              }`}>
                <p className={feedback.type === 'success' ? 'text-green-300' : 'text-yellow-300'}>
                  {feedback.message}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// MAIN VIEW COMPONENTS
// ============================================================================

// Dashboard View
const Dashboard = ({ curriculum, progress, onSelectCategory }) => {
  const categories = Object.values(curriculum);
  
  const getCategoryProgress = (category) => {
    if (category.modules.length === 0) return { completed: 0, total: 0, percent: 0 };
    const completed = category.modules.filter(m => progress[m.id]?.complete).length;
    return {
      completed,
      total: category.modules.length,
      percent: Math.round((completed / category.modules.length) * 100)
    };
  };
  
  const totalModules = categories.reduce((sum, c) => sum + c.modules.length, 0);
  const completedModules = categories.reduce((sum, c) => 
    sum + c.modules.filter(m => progress[m.id]?.complete).length, 0
  );
  const overallPercent = totalModules > 0 ? Math.round((completedModules / totalModules) * 100) : 0;
  
  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Turbocharger Engineering</h1>
        <p className="text-gray-400">Visual learning platform for turbo fundamentals, sizing, and troubleshooting</p>
        
        {/* Overall progress */}
        <div className="mt-6 bg-gray-800 rounded-lg p-4 inline-block">
          <div className="flex items-center gap-4">
            <div className="text-left">
              <p className="text-sm text-gray-400">Overall Progress</p>
              <p className="text-2xl font-bold text-white">{completedModules} / {totalModules} modules</p>
            </div>
            <div className="w-24 h-24 relative">
              <svg className="w-24 h-24 transform -rotate-90">
                <circle cx="48" cy="48" r="40" stroke="#374151" strokeWidth="8" fill="none" />
                <circle 
                  cx="48" cy="48" r="40" 
                  stroke="#3b82f6" 
                  strokeWidth="8" 
                  fill="none"
                  strokeDasharray={`${overallPercent * 2.51} 251`}
                  strokeLinecap="round"
                />
              </svg>
              <span className="absolute inset-0 flex items-center justify-center text-xl font-bold text-white">
                {overallPercent}%
              </span>
            </div>
          </div>
        </div>
      </div>
      
      {/* Category grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {categories.map(category => {
          const prog = getCategoryProgress(category);
          const isEmpty = category.modules.length === 0;
          
          return (
            <button
              key={category.id}
              onClick={() => !isEmpty && onSelectCategory(category)}
              disabled={isEmpty}
              className={`text-left p-4 rounded-lg border-2 transition-all ${
                isEmpty 
                  ? 'bg-gray-900 border-gray-800 opacity-50 cursor-not-allowed'
                  : 'bg-gray-800 border-gray-700 hover:border-opacity-100 cursor-pointer'
              }`}
              style={{ borderColor: isEmpty ? undefined : category.color }}
            >
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-semibold text-white">{category.title}</h3>
                {!isEmpty && (
                  <span className="text-sm px-2 py-0.5 rounded" style={{ backgroundColor: category.color + '30', color: category.color }}>
                    {prog.completed}/{prog.total}
                  </span>
                )}
              </div>
              <p className="text-sm text-gray-400 mb-3">{category.description}</p>
              
              {!isEmpty && (
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div 
                    className="h-2 rounded-full transition-all"
                    style={{ width: `${prog.percent}%`, backgroundColor: category.color }}
                  />
                </div>
              )}
              {isEmpty && (
                <p className="text-xs text-gray-500 italic">Coming in Phase 2+</p>
              )}
            </button>
          );
        })}
      </div>
      
      {/* Legend */}
      <div className="mt-8 p-4 bg-gray-800 rounded-lg">
        <h3 className="text-sm font-semibold text-gray-400 mb-3">Module Types</h3>
        <div className="flex flex-wrap gap-4 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded bg-blue-600" />
            <span className="text-gray-300">Data Flow — trace how things move</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded bg-green-600" />
            <span className="text-gray-300">Concept Map — understand relationships</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded bg-amber-600" />
            <span className="text-gray-300">Fault Tree — diagnose problems</span>
          </div>
        </div>
      </div>
      
      <p className="text-center text-sm text-gray-500 mt-6">
        Press <kbd className="px-1.5 py-0.5 bg-gray-700 rounded text-gray-300">?</kbd> for keyboard shortcuts
      </p>
    </div>
  );
};

// Category View
const CategoryView = ({ category, progress, onSelectModule, onBack, onOpenTrainer }) => {
  const hasTrainer = category.id === 'compressor' || category.id === 'turbine';
  
  return (
    <div className="max-w-4xl mx-auto">
      <button onClick={onBack} className="flex items-center gap-2 text-gray-400 hover:text-white mb-6 transition-colors">
        <span>←</span> Back to Dashboard
      </button>
      
      <div className="mb-6 flex justify-between items-start">
        <div>
          <h2 className="text-2xl font-bold text-white mb-1">{category.title}</h2>
          <p className="text-gray-400">{category.description}</p>
        </div>
        {hasTrainer && (
          <button
            onClick={() => onOpenTrainer(category.id)}
            className="px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 rounded-lg text-white font-medium flex items-center gap-2 transition-all"
          >
            <span>📊</span>
            Map Trainer
          </button>
        )}
      </div>
      
      <div className="space-y-3">
        {category.modules.map((module, index) => {
          const moduleProgress = progress[module.id];
          const isComplete = moduleProgress?.complete;
          
          const typeColors = {
            dataflow: { bg: 'bg-blue-900/30', border: 'border-blue-600', badge: 'bg-blue-600' },
            conceptmap: { bg: 'bg-green-900/30', border: 'border-green-600', badge: 'bg-green-600' },
            faulttree: { bg: 'bg-amber-900/30', border: 'border-amber-600', badge: 'bg-amber-600' }
          };
          const colors = typeColors[module.type] || typeColors.dataflow;
          
          return (
            <button
              key={module.id}
              onClick={() => onSelectModule(module)}
              className={`w-full text-left p-4 rounded-lg border-2 ${colors.border} ${colors.bg} hover:bg-opacity-50 transition-all`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-gray-500 text-sm w-6">{index + 1}.</span>
                  <div>
                    <h3 className="font-semibold text-white">{module.title}</h3>
                    <p className="text-sm text-gray-400 mt-0.5 line-clamp-1">{module.why.slice(0, 80)}...</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`text-xs px-2 py-1 rounded ${colors.badge} text-white`}>
                    {module.type === 'dataflow' ? 'Flow' : module.type === 'conceptmap' ? 'Concept' : 'Fault'}
                  </span>
                  {isComplete && (
                    <span className="text-green-400 text-lg">✓</span>
                  )}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

// Module View
const ModuleView = ({ module, category, progress, onReveal, onComplete, onBack }) => {
  const moduleProgress = progress[module.id] || { revealed: [], complete: false };
  const frozen = moduleProgress.complete;
  
  // Calculate what needs to be revealed
  const getRevealableItems = () => {
    if (module.type === 'dataflow') {
      return Object.keys(module.content.reveals || {});
    } else if (module.type === 'conceptmap') {
      return module.content.branches.map(b => b.id);
    } else if (module.type === 'faulttree') {
      return module.content.branches.map(b => b.fault);
    }
    return [];
  };
  
  const revealableItems = getRevealableItems();
  const revealedCount = moduleProgress.revealed.length;
  const totalReveals = revealableItems.length;
  const allRevealed = revealedCount >= totalReveals;
  
  const handleReveal = (itemId) => {
    if (!frozen && !moduleProgress.revealed.includes(itemId)) {
      onReveal(module.id, itemId);
    }
  };
  
  const typeColors = {
    dataflow: 'border-blue-600',
    conceptmap: 'border-green-600',
    faulttree: 'border-amber-600'
  };
  
  return (
    <div className="max-w-5xl mx-auto">
      <button onClick={onBack} className="flex items-center gap-2 text-gray-400 hover:text-white mb-6 transition-colors">
        <span>←</span> Back to {category.title}
      </button>
      
      {/* Header */}
      <div className={`border-l-4 ${typeColors[module.type]} pl-4 mb-6`}>
        <h2 className="text-2xl font-bold text-white mb-2">{module.title}</h2>
        
        {/* Progress indicator */}
        {!frozen && (
          <div className="flex items-center gap-3 mb-3">
            <div className="flex-1 bg-gray-700 rounded-full h-2 max-w-xs">
              <div 
                className="h-2 rounded-full bg-blue-500 transition-all"
                style={{ width: `${(revealedCount / totalReveals) * 100}%` }}
              />
            </div>
            <span className="text-sm text-gray-400">{revealedCount}/{totalReveals} explored</span>
          </div>
        )}
        
        {frozen && (
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-green-900/30 border border-green-600 rounded-full mb-3">
            <span className="text-green-400">✓</span>
            <span className="text-sm text-green-300">Completed — Reference Mode</span>
          </div>
        )}
      </div>
      
      {/* Why this matters */}
      <div className="bg-gray-800 rounded-lg p-4 mb-6">
        <h3 className="text-sm font-semibold text-blue-400 uppercase tracking-wide mb-2">Why This Matters</h3>
        <p className="text-gray-300">{module.why}</p>
      </div>
      
      {/* Pitfalls */}
      <div className="bg-amber-900/20 border border-amber-700 rounded-lg p-4 mb-6">
        <h3 className="text-sm font-semibold text-amber-400 uppercase tracking-wide mb-2">Common Pitfalls</h3>
        <ul className="space-y-2">
          {module.pitfalls.map((pitfall, i) => (
            <li key={i} className="flex items-start gap-2 text-gray-300">
              <span className="text-amber-500 mt-0.5">⚠</span>
              <span className="text-sm">{pitfall}</span>
            </li>
          ))}
        </ul>
      </div>
      
      {/* Visualization */}
      <div className="bg-gray-800/50 rounded-lg p-6 mb-6">
        {!frozen && (
          <p className="text-sm text-gray-400 mb-4 text-center">
            Click on each element to reveal details
          </p>
        )}
        
        {module.type === 'dataflow' && (
          <DataFlowDiagram 
            content={module.content}
            revealed={moduleProgress.revealed}
            onReveal={handleReveal}
            frozen={frozen}
          />
        )}
        {module.type === 'conceptmap' && (
          <ConceptMap 
            content={module.content}
            revealed={moduleProgress.revealed}
            onReveal={handleReveal}
            frozen={frozen}
          />
        )}
        {module.type === 'faulttree' && (
          <FaultTree 
            content={module.content}
            revealed={moduleProgress.revealed}
            onReveal={handleReveal}
            frozen={frozen}
          />
        )}
      </div>
      
      {/* Completion button */}
      {allRevealed && !frozen && (
        <div className="text-center">
          <button
            onClick={() => onComplete(module.id)}
            className="px-6 py-3 bg-green-600 hover:bg-green-500 text-white font-semibold rounded-lg transition-colors"
          >
            ✓ Complete &amp; Freeze as Reference
          </button>
          <p className="text-sm text-gray-500 mt-2">
            Completed modules become static reference material
          </p>
        </div>
      )}
    </div>
  );
};

// Keyboard Help Modal
const KeyboardHelpModal = ({ onClose }) => (
  <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4" onClick={onClose}>
    <div className="bg-gray-800 rounded-lg p-6 max-w-md w-full" onClick={e => e.stopPropagation()}>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold text-white">Keyboard Shortcuts</h2>
        <button onClick={onClose} className="text-gray-400 hover:text-white">✕</button>
      </div>
      <div className="space-y-2 text-sm">
        {[
          ['Esc', 'Go back / Close modal'],
          ['?', 'Show this help'],
          ['j', 'Move down / Next item'],
          ['k', 'Move up / Previous item'],
          ['Enter', 'Select / Expand item'],
        ].map(([key, desc]) => (
          <div key={key} className="flex justify-between">
            <kbd className="px-2 py-1 bg-gray-700 rounded text-gray-300 font-mono">{key}</kbd>
            <span className="text-gray-400">{desc}</span>
          </div>
        ))}
      </div>
      <p className="text-xs text-gray-500 mt-4">More shortcuts coming in future phases</p>
    </div>
  </div>
);

// ============================================================================
// MAIN APP
// ============================================================================

export default function TurboLearningPlatform() {
  const [view, setView] = useState('dashboard');
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedModule, setSelectedModule] = useState(null);
  const [progress, setProgress] = useState({});
  const [showKeyboardHelp, setShowKeyboardHelp] = useState(false);
  const [activeTrainer, setActiveTrainer] = useState(null); // 'compressor' | 'turbine' | null
  const [isLoading, setIsLoading] = useState(true);

  // Load progress from storage on mount
  useEffect(() => {
    const loadProgress = async () => {
      const saved = await loadFromStorage(STORAGE_KEYS.PROGRESS, {});
      setProgress(saved);
      setIsLoading(false);
    };
    loadProgress();
  }, []);

  // Save progress when it changes
  useEffect(() => {
    if (!isLoading) {
      saveToStorage(STORAGE_KEYS.PROGRESS, progress);
    }
  }, [progress, isLoading]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      
      const key = e.key.toLowerCase();
      
      if (key === 'escape') {
        if (activeTrainer) setActiveTrainer(null);
        else if (showKeyboardHelp) setShowKeyboardHelp(false);
        else if (view === 'module') {
          setView('category');
          setSelectedModule(null);
        } else if (view === 'category') {
          setView('dashboard');
          setSelectedCategory(null);
        }
      } else if (key === '?') {
        e.preventDefault();
        setShowKeyboardHelp(prev => !prev);
      }
    };
    
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [view, showKeyboardHelp, activeTrainer]);

  const handleSelectCategory = (category) => {
    setSelectedCategory(category);
    setView('category');
  };

  const handleSelectModule = (module) => {
    setSelectedModule(module);
    setView('module');
  };

  const handleReveal = (moduleId, itemId) => {
    setProgress(prev => ({
      ...prev,
      [moduleId]: {
        ...prev[moduleId],
        revealed: [...(prev[moduleId]?.revealed || []), itemId],
        complete: false
      }
    }));
  };

  const handleComplete = (moduleId) => {
    setProgress(prev => ({
      ...prev,
      [moduleId]: {
        ...prev[moduleId],
        complete: true,
        completedAt: new Date().toISOString()
      }
    }));
  };

  const handleBackToCategory = () => {
    setView('category');
    setSelectedModule(null);
  };

  const handleBackToDashboard = () => {
    setView('dashboard');
    setSelectedCategory(null);
  };

  const handleOpenTrainer = (categoryId) => {
    setActiveTrainer(categoryId);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-gray-400">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 p-4 md:p-8">
      {view === 'dashboard' && (
        <Dashboard 
          curriculum={curriculum} 
          progress={progress}
          onSelectCategory={handleSelectCategory}
        />
      )}
      
      {view === 'category' && selectedCategory && (
        <CategoryView 
          category={selectedCategory}
          progress={progress}
          onSelectModule={handleSelectModule}
          onBack={handleBackToDashboard}
          onOpenTrainer={handleOpenTrainer}
        />
      )}
      
      {view === 'module' && selectedModule && selectedCategory && (
        <ModuleView 
          module={selectedModule}
          category={selectedCategory}
          progress={progress}
          onReveal={handleReveal}
          onComplete={handleComplete}
          onBack={handleBackToCategory}
        />
      )}
      
      {showKeyboardHelp && (
        <KeyboardHelpModal onClose={() => setShowKeyboardHelp(false)} />
      )}
      
      {activeTrainer === 'compressor' && (
        <CompressorMapTrainer onClose={() => setActiveTrainer(null)} />
      )}
      
      {activeTrainer === 'turbine' && (
        <TurbineMapTrainer onClose={() => setActiveTrainer(null)} />
      )}
    </div>
  );
}
