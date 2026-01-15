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
        why: "Every turbo decision traces back to energy conversion efficiency. Understanding where energy enters, transforms, and exits lets you predict how design changes affect performance â€” and diagnose where losses occur when performance falls short.",
        pitfalls: [
          "Treating the turbo as a 'free' power source â€” the energy comes from exhaust backpressure, which costs pumping work",
          "Ignoring heat transfer losses in the bearing housing â€” significant energy never reaches the compressor",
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
            'exhaust': "Exhaust gas carries both thermal energy (heat) and kinetic energy (velocity). The pulsating nature of exhaust flow matters â€” turbines can extract more energy from discrete pulses than from steady flow at the same average pressure. This is why manifold design and firing order affect turbo response.",
            'turbine-inlet': "The turbine housing (volute) accelerates and directs exhaust gas onto the wheel. The A/R ratio here controls the trade-off between low-end response (small A/R, higher velocity at low flow) and top-end power (large A/R, less restriction at high flow). Think of it like a nozzle â€” smaller opening means faster flow but more backpressure.",
            'turbine-wheel': "The turbine extracts energy through expansion â€” exhaust gas drops in pressure and temperature as it does work on the blades. Typical turbine efficiency is 70-80%. The expansion ratio (inlet pressure / outlet pressure) determines available energy. Blade geometry affects whether the turbine favors steady-state efficiency or transient response.",
            'shaft': "The shaft transmits power from turbine to compressor. It's the energy bottleneck â€” every watt of compressor work must pass through here. Shaft speed directly ties turbine and compressor operation together, which is why matching matters. Typical speeds: 80,000-300,000+ RPM depending on frame size.",
            'bearings': "Bearings support the shaft while allowing rotation at extreme speeds. They consume 1-5% of shaft power as friction losses. Journal bearings need oil film pressure; ball bearings reduce friction but cost more. Thrust bearings handle axial loads from pressure differences across the wheels.",
            'compressor-wheel': "The compressor adds energy to intake air through centrifugal acceleration. Air enters axially at the inducer and exits radially at higher velocity. The diffuser (and volute) then converts this velocity to pressure. Compressor efficiency is typically 70-78% â€” the rest becomes heat in the charged air.",
            'compressor-outlet': "The compressor housing collects high-velocity air from the wheel and converts velocity to static pressure (diffusion). Housing design affects both efficiency and the surge margin. A/R ratio here affects flow capacity and pressure recovery.",
            'charged-air': "The output: air at higher pressure and density than ambient, but also higher temperature. Charge air temperature rise is unavoidable (compression heats air), which is why intercoolers exist. Denser air means more oxygen per cycle, enabling more fuel and more power.",
            'heat-loss': "Not all energy reaches the compressor. Heat conducts through the bearing housing from the hot turbine side to oil and coolant. This thermal load must be managed â€” it affects oil life and bearing durability. On hot shutdown, heat soak can damage bearings if oil flow stops while temperatures remain high."
          }
        }
      },
      {
        id: 'key-parameters',
        title: 'Key Parameters & Terminology',
        type: 'conceptmap',
        why: "These parameters appear on every map, spec sheet, and engineering discussion. Knowing what they mean â€” and how they relate â€” lets you speak the language and quickly interpret turbo data without constantly looking things up.",
        pitfalls: [
          "Confusing pressure ratio with boost pressure â€” PR is a ratio (absolute outlet / absolute inlet), while boost is gauge pressure above ambient",
          "Using uncorrected values when comparing data from different test conditions â€” always check if data is corrected to standard conditions",
          "Treating A/R as a single number â€” compressor A/R and turbine A/R serve different purposes and aren't interchangeable"
        ],
        content: {
          central: 'Turbo Parameters',
          branches: [
            {
              id: 'pressure-ratio',
              label: 'Pressure Ratio (PR)',
              color: '#3b82f6',
              details: "The ratio of compressor outlet absolute pressure to inlet absolute pressure. This is the fundamental measure of how much the compressor 'squeezes' the air. PR = P2/P1 (absolute pressures). A PR of 2.0 means outlet pressure is twice inlet pressure.",
              syntax: "PR = Pâ‚‚/Pâ‚ = (P_boost + P_atm) / P_atm\nExample: 14.7 psi boost at sea level â†’ PR = (14.7 + 14.7) / 14.7 = 2.0",
              children: [
                'Always use absolute pressures, not gauge',
                'Sea level ambient â‰ˆ 14.7 psia (101.3 kPa)',
                'Higher altitude = lower P1 = higher PR for same boost',
                'Maps show PR on Y-axis'
              ]
            },
            {
              id: 'mass-flow',
              label: 'Mass Flow Rate',
              color: '#10b981',
              details: "The mass of air flowing through the compressor per unit time. Unlike volumetric flow, mass flow accounts for density â€” it tells you how much oxygen actually reaches the engine. Measured in lb/min or kg/s.",
              syntax: "á¹ = Ï Ã— VÌ‡ = (P Ã— VÌ‡) / (R Ã— T)\nEngine demand: á¹ â‰ˆ (Displacement Ã— RPM Ã— Vol.Eff Ã— Ï) / 2",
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
              details: "Parameters adjusted to standard reference conditions (usually 537Â°R/298K and 14.7 psia/101.3 kPa) so data from different test conditions can be compared. Corrected values remove the effect of varying inlet temperature and pressure.",
              syntax: "á¹_corr = á¹ Ã— âˆš(Tâ‚/T_ref) / (Pâ‚/P_ref)\nN_corr = N / âˆš(Tâ‚/T_ref)",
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
              syntax: "Î·_c = (Tâ‚‚s - Tâ‚) / (Tâ‚‚ - Tâ‚) = (PR^((Î³-1)/Î³) - 1) / (Tâ‚‚/Tâ‚ - 1)\nwhere Î³ â‰ˆ 1.4 for air",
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
              details: "Area divided by Radius â€” describes the housing geometry. The cross-sectional area of the volute passage divided by the distance from the turbo centerline to that area's centroid. Smaller A/R = higher velocity (better spool) but more restriction (less top-end).",
              syntax: "A/R = Cross-section Area / Centroid Radius\nUnits: typically cmÂ² / cm = cm, or inÂ² / in = in",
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
              details: "The ratio of inducer area to exducer area, expressed as a percentage (or squared ratio Ã— 100). Describes wheel geometry â€” whether it's 'steep' or 'flat'. Affects flow capacity and where efficiency peaks occur.",
              syntax: "Trim = (D_inducer / D_exducer)Â² Ã— 100\nExample: 52mm inducer, 68mm exducer â†’ Trim = (52/68)Â² Ã— 100 = 58",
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
          "Applying automotive transient expectations to heavy-duty applications â€” commercial engines often operate at steady state for hours",
          "Using automotive reliability standards for commercial â€” 150k miles is end-of-life for cars but just break-in for trucks",
          "Ignoring emissions architecture differences â€” commercial regulations and aftertreatment strategies differ significantly"
        ],
        content: {
          central: 'Application Differences',
          branches: [
            {
              id: 'duty-cycle',
              label: 'Duty Cycle',
              color: '#3b82f6',
              details: "How the engine spends its time across the operating range. Automotive sees constant transients â€” acceleration, deceleration, varying loads. Commercial often runs steady-state at rated power for extended periods. This fundamentally changes what 'good performance' means.",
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
              details: "Physical turbo dimensions scale with engine displacement and power. Automotive typically 40-70mm compressor wheels; commercial 70-120mm+. Larger turbos have more rotational inertia â€” slower response but higher flow capacity. Two-stage systems common in large commercial for both range and response.",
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
              details: "Both face strict emissions regulations, but the strategies differ. Automotive trends toward smaller turbos (downspeeding) with gasoline particulate filters. Commercial relies heavily on EGR (requiring turbo pressure management), SCR, and DPF â€” turbo sizing directly affects EGR capability and aftertreatment temperatures.",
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
              details: "Automotive buyers notice turbo lag during acceleration â€” response is a marketable feature. Commercial operators care less about 0-60 times and more about lugging ability and fuel economy at cruise. This shifts optimization targets significantly.",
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
              details: "Commercial vehicles face harsher and more varied conditions â€” extreme temperatures, altitude variation (mountain grades), sustained high loads, vibration from rough roads. Automotive sees more thermal cycling but shorter sustained stress. Environmental robustness requirements differ accordingly.",
              syntax: null,
              children: [
                'Commercial: High altitude operation critical (mountain passes)',
                'Commercial: Extreme ambient temps (-40Â°F to 120Â°F)',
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
    description: 'The cold side â€” sizing decisions and map reading',
    color: '#10b981',
    modules: [
      {
        id: 'compressor-wheel-geometry',
        title: 'Compressor Wheel Geometry',
        type: 'conceptmap',
        why: "Wheel geometry determines where a compressor performs best. Understanding inducer, exducer, blade angles, and trim lets you predict how a wheel will behave â€” and explains why the same frame size can have very different maps depending on wheel selection.",
        pitfalls: [
          "Assuming bigger inducer always means more flow â€” it shifts the map but also affects surge margin",
          "Comparing trim numbers across different wheel diameters â€” trim is only meaningful within the same exducer size",
          "Ignoring blade angle effects â€” backsweep affects both efficiency peak location and surge margin"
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
              syntax: "Exducer diameter measured at blade trailing edge\nTip speed = Ï€ Ã— D_exducer Ã— N",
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
              details: "The squared ratio of inducer to exducer diameter, expressed as a number. Trim describes the wheel's 'shape' â€” whether it's relatively flat (low trim) or steep (high trim). Higher trim means larger inducer relative to exducer.",
              syntax: "Trim = (D_inducer / D_exducer)Â² Ã— 100\nExample: 56mm/76mm = (0.737)Â² Ã— 100 = 54 trim",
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
              details: "The angle of the blade trailing edge relative to radial. Modern compressors use significant backsweep (25-40Â°) to improve efficiency and widen the operating range. More backsweep = wider map but slightly lower peak PR capability.",
              syntax: "Backsweep angle measured from radial direction\nTypical modern designs: 25-40Â° backsweep",
              children: [
                'More backsweep = wider surge-to-choke range',
                'More backsweep = higher peak efficiency',
                'Less backsweep = higher PR but narrower map',
                'Radial blades (0Â° backsweep) rarely used today'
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
              details: "The hub (center body) and shroud (outer casing) contours guide airflow through the wheel. Hub shape affects axial-to-radial flow transition. Tip clearance between blade and shroud is critical â€” too much clearance kills efficiency.",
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
        why: "The compressor map is your primary tool for sizing and validating turbo selection. Every line and contour tells you something about where the compressor will work well â€” and where it will fail. Learning to read maps fluently lets you evaluate match quality at a glance.",
        pitfalls: [
          "Reading pressure ratio as boost pressure â€” PR is a ratio of absolutes, not gauge pressure. At altitude, same PR means less boost.",
          "Ignoring efficiency islands â€” operating at 65% efficiency instead of 75% means significantly hotter charge air",
          "Assuming the surge line is a wall â€” surge is a region, not a line. Margin is required for transients."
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
            'pr-axis': "The Y-axis shows pressure ratio (P2/P1) â€” outlet absolute pressure divided by inlet absolute pressure. This is NOT boost pressure. At sea level with 15 psi boost: PR = (14.7 + 15) / 14.7 = 2.02. The same PR at altitude gives less actual boost because inlet pressure is lower.",
            'flow-axis': "The X-axis shows corrected mass flow rate, typically in lb/min or kg/s. 'Corrected' means adjusted to standard reference conditions (usually 77Â°F/25Â°C and 14.7 psia). This allows comparing data regardless of test conditions. Actual flow = corrected flow Ã— (P_actual/P_ref) / âˆš(T_actual/T_ref).",
            'surge-line': "The left boundary of stable operation. Cross it and the compressor stalls â€” flow reverses momentarily, pressure collapses, then rebuilds and surges again. This violent oscillation damages bearings and can destroy wheels. The surge line curves because surge happens at different PR/flow combinations at each speed.",
            'speed-lines': "Lines of constant corrected shaft speed, typically in RPM or % of max. Each line shows all the PR/flow combinations possible at that speed. Moving right along a speed line = opening throttle (more flow, less PR). Speed lines get closer together at high speeds â€” diminishing returns on more RPM.",
            'efficiency': "Contour lines showing isentropic efficiency (Î·). The 'islands' show peak efficiency region â€” typically 72-78% for good compressors. Efficiency drops toward surge (unstable flow), toward choke (sonic losses), and at very low/high speeds. Higher efficiency = cooler charge air = denser mixture.",
            'choke': "The right boundary where flow becomes sonic somewhere in the compressor (usually inducer throat). Beyond choke, more speed gives no more flow â€” the speed lines bunch up vertically. Operating in choke wastes energy (compressor works hard for no flow gain) and creates excessive heat.",
            'op-point': "Where your engine actually operates on this map. Plot it using: corrected mass flow from engine demand (displacement Ã— RPM Ã— VE Ã— density) and pressure ratio from your boost target. The point should land in a good efficiency island with adequate surge margin. Multiple points for different RPM/load conditions.",
            'surge-margin': "The horizontal distance from your operating point to the surge line, usually expressed as percentage: SM = (á¹_operating - á¹_surge) / á¹_operating Ã— 100%. Minimum 10% for steady-state, 15-20% for transient applications. Sudden throttle lift or backfires push the operating point toward surge."
          }
        }
      },
      {
        id: 'surge-and-choke',
        title: 'Surge & Choke: The Boundaries',
        type: 'faulttree',
        why: "Surge destroys turbos. Choke wastes energy and creates heat. Understanding what causes each boundary â€” and how to recognize when you're approaching them â€” is essential for both sizing and troubleshooting. These aren't just lines on a map; they're physical phenomena with real consequences.",
        pitfalls: [
          "Treating surge margin as optional safety factor â€” it's required for normal transient operation, not just emergencies",
          "Ignoring mild surge (flutter) as harmless â€” repeated light surge cycles cause cumulative bearing damage",
          "Assuming choke only matters at full throttle â€” part-throttle choke at high RPM is common with undersized compressors"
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
                  detail: 'Engine demands more airflow than compressor can deliver. Speed increases give no more flow â€” just more heat.',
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
        why: "There's no perfect compressor â€” every choice trades something for something else. Understanding these trade-offs lets you make informed decisions aligned with application priorities, and explains why different applications choose different solutions for similar displacement engines.",
        pitfalls: [
          "Chasing peak efficiency numbers without checking where the island is located â€” 78% efficiency that's unreachable is worthless",
          "Selecting based on max flow capacity when the application rarely reaches full load â€” part-throttle efficiency matters for driveability",
          "Ignoring response implications of wheel inertia â€” a 10% efficiency gain means nothing if lag makes the car undriveable"
        ],
        content: {
          central: 'Compressor Trade-offs',
          branches: [
            {
              id: 'size-response',
              label: 'Size vs Response',
              color: '#3b82f6',
              details: "Larger wheels flow more air but have more rotational inertia. Spool time increases roughly with the cube of diameter. A 20% larger inducer might mean 50% slower response. This is the fundamental tension in compressor selection.",
              syntax: "Inertia âˆ Dâµ (wheel mass Ã— radiusÂ²)\nSpool time âˆ Inertia / Available turbine power",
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
              syntax: "Higher trim â†’ surge line shifts right â†’ more min flow required\nLower trim â†’ better part-throttle surge margin",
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
              syntax: "Tip speed limit â‰ˆ 500-550 m/s (material dependent)\nHigher PR = higher speed = more stress",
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
              syntax: "Smaller A/R â†’ higher velocity â†’ moves surge left\nPorted shroud â†’ recirculates flow at surge â†’ extends margin",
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
              details: "Advanced compressor features add cost. Billet wheels are stronger and more precise than cast but cost more. Ported shrouds add machining. Ball bearings cost more than journal. Match investment to application value â€” a race car justifies costs a delivery truck doesn't.",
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
    description: 'The hot side â€” energy extraction and response',
    color: '#f59e0b',
    modules: [
      {
        id: 'turbine-wheel-geometry',
        title: 'Turbine Wheel Geometry',
        type: 'conceptmap',
        why: "Turbine wheel geometry determines how efficiently exhaust energy becomes shaft power â€” and how quickly the turbo responds. Understanding the design elements helps you predict turbine behavior and explains why different applications use different wheel designs.",
        pitfalls: [
          "Assuming turbine trim works like compressor trim â€” the flow direction and physics are different",
          "Ignoring blade count effects on pulse response â€” fewer blades can mean better transient but worse efficiency",
          "Treating all radial turbines the same â€” mixed-flow designs behave quite differently from purely radial"
        ],
        content: {
          central: 'Turbine Wheel',
          branches: [
            {
              id: 'inducer-turb',
              label: 'Turbine Inducer',
              color: '#f59e0b',
              details: "The outer diameter where hot exhaust enters the wheel radially. This is the equivalent of the compressor exducer â€” the largest diameter. Inducer size determines the energy capture area and affects max flow capacity.",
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
              details: "The hub diameter where exhaust exits axially after doing work on the blades. Exducer size affects the exit velocity and back-pressure. The area ratio (inducerÂ²/exducerÂ²) influences the expansion behavior.",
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
              details: "For turbines, trim = (exducer/inducer)Â² Ã— 100 â€” note this is inverted from compressor convention. Higher turbine trim means larger exit relative to inlet. Affects velocity triangle and how energy is extracted across the blade span.",
              syntax: "Turbine Trim = (D_exducer / D_inducer)Â² Ã— 100\nTypical range: 65-85",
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
              details: "Turbine blade shape is complex â€” curved in 3D to manage the radial-to-axial flow transition while extracting energy. Blade angles at inlet and exit must match the flow conditions. Scalloped or contoured blades reduce inertia.",
              syntax: "Blade angles: inlet ~20-40Â°, exit ~50-70Â° from axial\nModern designs use 3D contouring",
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
                'Blade count Ã— speed = blade passing frequency'
              ]
            },
            {
              id: 'mixed-flow',
              label: 'Mixed-Flow Design',
              color: '#ec4899',
              details: "Mixed-flow turbines have the inlet angled between radial and axial (typically 20-40Â° cone angle). This allows higher blade speed at the inlet without overspeeding the inducer, enabling better pulse energy capture.",
              syntax: "Cone angle: 0Â° = radial, 90Â° = axial\nMixed-flow typically 20-40Â° cone",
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
        why: "The turbine is an energy conversion device â€” exhaust enthalpy becomes shaft power. Understanding this conversion process explains why turbine efficiency matters, how pulse energy differs from steady-state, and where energy losses occur. This is the foundation for understanding A/R selection and VNT benefits.",
        pitfalls: [
          "Treating exhaust as steady flow â€” real engines produce pulses, and pulse energy capture is different from steady-state maps",
          "Ignoring the exhaust back-pressure cost â€” energy extracted by the turbine comes at the cost of pumping work",
          "Assuming turbine efficiency is constant â€” it varies significantly with expansion ratio and blade speed ratio"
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
            'enthalpy': "Enthalpy (h) represents total energy content â€” internal energy plus flow work. It's determined by temperature and pressure. The available energy for extraction is Î”h = hâ‚ - hâ‚‚áµ¢â‚› (isentropic enthalpy drop). Higher Tâ‚ and Pâ‚ mean more available energy, but also more material stress.",
            'volute': "The turbine housing (volute) is a converging scroll that accelerates exhaust tangentially toward the wheel. The A/R ratio determines how much acceleration occurs â€” smaller A/R = more velocity, more backpressure. Twin-scroll housings keep pulse energy separated between cylinder groups.",
            'nozzle-action': "The volute acts as a nozzle, converting pressure energy to velocity. For VNT turbines, movable vanes control this acceleration â€” closed vanes create higher velocity (more backpressure, faster spool), open vanes reduce restriction (less backpressure, more top-end flow).",
            'blade-work': "The wheel extracts energy by turning the flow from tangential to axial while slowing it. Work extracted = mass flow Ã— (Uâ‚CÎ¸â‚ - Uâ‚‚CÎ¸â‚‚), where U is blade speed and CÎ¸ is tangential gas velocity. The blade speed ratio (U/C) determines efficiency â€” optimal around 0.7 for radial turbines.",
            'shaft-power': "Power delivered to the shaft drives the compressor. Power = mass flow Ã— Î”h Ã— Î·_turbine. A turbine processing 0.15 kg/s with 200 kJ/kg enthalpy drop at 75% efficiency delivers 22.5 kW. This must overcome bearing friction and drive the compressor against its pressure rise.",
            'exit-flow': "Exhaust leaves at lower pressure and temperature than entry. The expansion ratio (Pâ‚/Pâ‚‚) is analogous to compressor pressure ratio. Exit velocity still contains energy â€” some can be recovered in a diffuser, but most goes to the exhaust system. Exit swirl indicates work left on the table.",
            'exhaust-out': "The expanded exhaust continues to the exhaust system, catalysts, DPF, etc. Backpressure downstream affects turbine expansion ratio. Aftertreatment requirements may dictate minimum exhaust temperatures, influencing turbine sizing â€” too efficient a turbine might overcool the exhaust.",
            'losses': "Real turbines are 70-82% efficient. Losses include: incidence (flow not aligned with blades), friction (boundary layer on blades and housing), clearance (tip leakage), leaving (exit velocity not recovered), and disk friction (windage on wheel back-face).",
            'heat-friction': "Energy not converted to shaft work becomes heat. Some conducts into the bearing housing, affecting oil and coolant temperatures. High turbine inlet temps (900-1050Â°C for gas, 700-850Â°C for diesel) drive material selection and housing design."
          }
        }
      },
      {
        id: 'turbine-map-anatomy',
        title: 'Anatomy of a Turbine Map',
        type: 'dataflow',
        why: "Turbine maps characterize flow capacity and efficiency â€” critical for matching to the engine and predicting backpressure. Unlike compressor maps where you plot operating points, turbine maps help you understand if the turbine can swallow the engine's exhaust flow at acceptable backpressure.",
        pitfalls: [
          "Expecting turbine maps to look like compressor maps â€” they're formatted differently and answer different questions",
          "Ignoring the mass flow parameter dimension â€” turbine sizing is primarily about flow capacity matching",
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
            'mfp-axis': "Mass Flow Parameter (MFP) normalizes flow to account for temperature and pressure: MFP = á¹âˆšT / P, typically in units like (lb/min)âˆšÂ°R / psia. This allows comparing turbines regardless of test conditions. Higher MFP = more flow capacity.",
            'er-axis': "Expansion Ratio (ER) = P_inlet / P_outlet (total-to-static or total-to-total). This is the turbine's equivalent of compressor PR. Higher ER means more energy available but also more backpressure on the engine. Typical range 1.5-3.0 for most applications.",
            'flow-lines': "Unlike compressor maps with clear speed lines, turbine flow characteristics depend heavily on whether it's a wastegate, VNT, or fixed-geometry design. VNT maps show lines for different vane positions. Fixed-geometry shows the single flow characteristic curve.",
            'choke-turb': "Turbines choke when the throat (usually at the volute nozzle or wheel inlet) reaches sonic velocity. Beyond choke, flow cannot increase regardless of expansion ratio. The map 'goes vertical' at choke. Choked operation means excessive backpressure and wasted energy.",
            'efficiency-map': "Turbine efficiency is typically plotted against Blade Speed Ratio (BSR or U/C). Peak efficiency occurs at BSR â‰ˆ 0.7 for radial turbines. The efficiency curve is roughly parabolic â€” efficiency drops on either side of the optimum.",
            'bsr': "BSR = blade tip speed / isentropic spouting velocity = Ï€DN / âˆš(2Ã—Î”h_is). It represents how fast the wheel is spinning relative to the gas velocity. Too low BSR (wheel too slow) = flow does work on blade backs. Too high BSR (wheel too fast) = impact losses at entry.",
            'swallow': "Swallowing capacity is whether the turbine can pass the engine's exhaust flow at acceptable backpressure. Engine flow demand = (displaced volume Ã— RPM Ã— VE Ã— fuel-air ratio) adjusted for exhaust temperature. Turbine must pass this at reasonable ER.",
            'match-check': "Good turbine match means: (1) turbine can swallow required flow at ER < 3.0 typically, (2) operating BSR is near peak efficiency (0.6-0.8), (3) transient response meets application needs. VNT allows adjusting the effective A/R to optimize across the range."
          }
        }
      },
      {
        id: 'ar-ratio-demystified',
        title: 'A/R Ratio Demystified',
        type: 'conceptmap',
        why: "A/R is one of the most discussed â€” and misunderstood â€” turbo parameters. It fundamentally controls the trade-off between response and top-end power. Understanding what A/R physically represents helps you make informed housing selections and explains VNT behavior.",
        pitfalls: [
          "Treating A/R as a single number without units â€” it has units of length (cm or inches) and must be compared with same units",
          "Assuming smaller A/R always means faster spool â€” there are diminishing returns, and too small creates excessive backpressure",
          "Comparing A/R across different frame sizes â€” A/R only makes sense within a housing family designed for a given wheel"
        ],
        content: {
          central: 'A/R Ratio',
          branches: [
            {
              id: 'definition',
              label: 'Physical Definition',
              color: '#3b82f6',
              details: "A/R = cross-sectional Area of the volute passage divided by the Radius from turbo centerline to that area's centroid. It's measured at a specific point (usually the tongue or minimum area). Units are area/length = length (cm or inches).",
              syntax: "A/R = Area / Radius\nUnits: cmÂ²/cm = cm, or inÂ²/in = in\nTypical turbine: 0.4 - 1.2 (varies by size)",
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
              syntax: "Velocity âˆ 1/A at constant flow\nSmaller A/R â†’ higher velocity â†’ more backpressure",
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
              syntax: "Rules of thumb:\nStreet priority â†’ err smaller\nTrack priority â†’ err larger\nVNT â†’ let controls optimize",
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
        why: "Wastegate, VNT, twin-scroll, and asymmetric turbines each solve the response/power trade-off differently. Understanding when each technology is appropriate â€” and why â€” helps you evaluate designs and make recommendations for different applications.",
        pitfalls: [
          "Assuming VNT is always better â€” it's more complex and expensive, and wastegate turbos with proper sizing work fine for many applications",
          "Ignoring the pulse separation benefit of twin-scroll â€” it's not just about A/R, it's about preserving exhaust pulse energy",
          "Forgetting durability considerations â€” VNT vanes see extreme temperatures and can be a reliability concern in some applications"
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
              details: "Divided turbine housing keeps exhaust pulses separated between cylinder groups (e.g., cyl 1&4 vs 2&3 on I4). Prevents pulse interference, preserving energy. Effectively two smaller turbines in one â€” good response without sacrificing flow capacity.",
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
    modules: [
      {
        id: 'bearing-fundamentals',
        title: 'Bearing System Fundamentals',
        type: 'conceptmap',
        why: "Bearings are the life-limiting component in most turbochargers. The bearing system choice drives durability, response characteristics, cost, and lubrication requirements. Understanding the trade-offs helps you evaluate designs and predict where problems will emerge.",
        pitfalls: [
          "Assuming ball bearings are universally better — they reduce friction but cost more and can be less tolerant of contamination",
          "Ignoring the thrust bearing as a separate system — radial and axial loads are handled differently",
          "Underestimating the oil film's role in journal bearings — it's not just lubrication, it's the actual load-carrying mechanism"
        ],
        content: {
          central: 'Bearing Systems',
          branches: [
            {
              id: 'journal-bearings',
              label: 'Journal Bearings (Radial)',
              color: '#8b5cf6',
              details: "Shaft rotates inside a stationary sleeve with a thin oil film (10-50 microns) carrying the load. The oil film develops hydrodynamic pressure from shaft rotation — no metal-to-metal contact in normal operation. Simple, robust, tolerant of some contamination.",
              syntax: "Oil film pressure ∝ (viscosity × speed × L/D) / clearance²\nSommerfeld number governs film behavior",
              children: [
                'Floating ring design allows ring to rotate at ~20-50% shaft speed',
                'Semi-floating fixes the ring but allows axial float',
                'Full-floating most common in automotive/commercial',
                'Damping from oil film helps suppress shaft whirl'
              ]
            },
            {
              id: 'ball-bearings',
              label: 'Ball Bearings (Radial)',
              color: '#3b82f6',
              details: "Angular contact ball bearings with rolling elements. Lower friction than journal bearings (especially at low speeds), enabling faster spool-up. Require tighter tolerances, more sensitive to contamination, higher cost.",
              syntax: "Friction torque: Ball ≈ 30-50% of Journal at low speed\nGap narrows at high speed",
              children: [
                'Ceramic (Si₃N₄) balls reduce inertia and handle higher temps',
                'Steel balls are lower cost but heavier',
                'Preload critical — too loose = noise/wear, too tight = heat/failure',
                'Often combined with squeeze film damper for stability'
              ]
            },
            {
              id: 'thrust-bearings',
              label: 'Thrust Bearings',
              color: '#f59e0b',
              details: "Handle axial loads from pressure differentials across compressor and turbine wheels. Typically a flat washer-style bearing with tapered land or tilting pad geometry to generate oil film pressure. Separate from radial support.",
              syntax: "Thrust load = (P₂ - P₁) × projected_area for each wheel",
              children: [
                'Tapered land design: fixed geometry, simple',
                'Tilting pad: self-adjusting, handles varying loads better',
                'Thrust load direction can reverse during transients',
                'Wear here shows up as increased shaft end-play'
              ]
            },
            {
              id: 'design-selection',
              label: 'Design Selection Factors',
              color: '#10b981',
              details: "The journal vs ball decision depends on application priorities. Commercial/heavy-duty favors journal for durability and contamination tolerance. Performance automotive favors ball for transient response. Cost pressure often keeps OEM passenger cars on journal.",
              syntax: null,
              children: [
                'Response priority → ball bearing',
                'Durability/cost priority → journal bearing',
                'High contamination risk → journal bearing',
                'Premium/performance segment → ball bearing becoming standard'
              ]
            },
            {
              id: 'materials-coatings',
              label: 'Materials & Coatings',
              color: '#ef4444',
              details: "Bearing surfaces see high loads and temperatures. Journal sleeves typically bronze or aluminum alloys. Thrust washers may be steel with babbitt or polymer coatings. Ball bearings use hardened steel races with ceramic or steel balls.",
              syntax: null,
              children: [
                'Bronze alloys: good wear resistance, thermal conductivity',
                'Aluminum-tin alloys: softer, embed contaminants better',
                'DLC coatings: reduce friction, improve wear resistance',
                'Ceramic balls: lighter, harder, handle higher temps'
              ]
            },
            {
              id: 'application-examples',
              label: 'Application Examples',
              color: '#ec4899',
              details: "Real-world examples help anchor the trade-offs in specific use cases.",
              syntax: null,
              children: [
                'Class 8 truck: journal bearings, 1M+ mile life target, rebuild-friendly',
                'Performance gasoline (BMW, Audi): ball bearing, sub-2s spool target',
                'Economy passenger car: journal bearing, cost-driven',
                'Racing: ball bearing with ceramic, max response, shorter service intervals OK'
              ]
            }
          ]
        }
      },
      {
        id: 'lubrication-cooling',
        title: 'Lubrication & Cooling',
        type: 'dataflow',
        why: "Oil is the lifeblood of the turbo — it carries away heat, supports the shaft on a pressurized film, and prevents metal-to-metal contact. Understanding the flow path helps you diagnose problems (low pressure, coking, leaks) and explains why oil spec and change intervals matter more on turbocharged engines.",
        pitfalls: [
          "Treating turbo oil supply as a simple pipe — flow rate, pressure, and temperature at the bearing all matter",
          "Ignoring drain line sizing — a restricted drain causes oil backup, seal leakage, and coking",
          "Forgetting heat soak after shutdown — oil stops flowing but heat keeps conducting from the turbine side"
        ],
        content: {
          description: 'Oil flow path through the turbocharger center housing with optional coolant circuit',
          nodes: [
            { id: 'oil-supply', label: 'Oil\nSupply', type: 'boundary', x: 60, y: 30 },
            { id: 'restrictor', label: 'Restrictor\nOrifice', type: 'process', x: 60, y: 110 },
            { id: 'housing-inlet', label: 'Center\nHousing', type: 'process', x: 60, y: 190 },
            { id: 'thrust-bearing', label: 'Thrust\nBearing', type: 'process', x: 60, y: 270 },
            { id: 'journal-bearing', label: 'Journal\nBearing(s)', type: 'process', x: 60, y: 350 },
            { id: 'oil-drain', label: 'Oil\nDrain', type: 'process', x: 60, y: 430 },
            { id: 'crankcase', label: 'To\nCrankcase', type: 'boundary', x: 60, y: 510 },
            { id: 'shaft-wheels', label: 'Shaft &\nWheels', type: 'flow', x: 220, y: 270 },
            { id: 'heat-to-oil', label: 'Heat to\nOil', type: 'boundary', x: 220, y: 350 },
            { id: 'water-jacket', label: 'Water\nJacket', type: 'process', x: 220, y: 110 },
            { id: 'coolant-circuit', label: 'Coolant\nCircuit', type: 'boundary', x: 220, y: 30 }
          ],
          edges: [
            { from: 'oil-supply', to: 'restrictor' },
            { from: 'restrictor', to: 'housing-inlet' },
            { from: 'housing-inlet', to: 'thrust-bearing' },
            { from: 'thrust-bearing', to: 'journal-bearing' },
            { from: 'journal-bearing', to: 'oil-drain' },
            { from: 'oil-drain', to: 'crankcase' },
            { from: 'shaft-wheels', to: 'thrust-bearing', style: 'dashed' },
            { from: 'shaft-wheels', to: 'journal-bearing', style: 'dashed' },
            { from: 'journal-bearing', to: 'heat-to-oil', style: 'dashed' },
            { from: 'coolant-circuit', to: 'water-jacket' },
            { from: 'water-jacket', to: 'housing-inlet', style: 'dashed' }
          ],
          reveals: {
            'oil-supply': "Engine oil pump provides pressurized oil, typically 30-60 psi at operating RPM. Supply line taps from main gallery, usually after the filter. Oil quality matters — turbo oil temps can exceed 150°C, demanding good thermal stability.",
            'restrictor': "Many systems use a restrictor orifice (0.040-0.060\" typical) to limit flow and control pressure at the bearing. Prevents over-pressurizing the bearing housing which could overwhelm seals. Sized to balance flow needs with pressure drop.",
            'housing-inlet': "Oil enters the center housing through a port and distributes to internal feed passages. Housing design routes oil to thrust bearing first (highest pressure need), then to journal bearings. Passages must avoid air traps.",
            'thrust-bearing': "Oil flows across thrust faces, carrying away heat and supporting axial loads. The tapered land or tilting pad geometry generates hydrodynamic pressure. Thrust bearing often fed first to ensure adequate pressure under all conditions.",
            'journal-bearing': "Oil fills the clearance between shaft and sleeve (10-50 microns). Shaft rotation drags oil into a converging wedge, creating hydrodynamic pressure that supports the shaft. Oil film carries radial load and absorbs heat conducted from wheels.",
            'oil-drain': "Oil gravity-drains to crankcase. Drain line must be large enough (typically -10 AN or 5/8\" ID minimum) and steep enough (>35° from horizontal) to prevent backup. A restricted drain causes oil to back up into the housing, overwhelm seals, and leak.",
            'crankcase': "Oil returns to the sump, carrying heat absorbed from the turbo. This heat must be rejected by the engine's oil cooler. Turbo adds 0.5-2 kW of heat load to the oil system depending on size and operating conditions.",
            'shaft-wheels': "Heat source: turbine wheel operates at 700-1050°C, conducts heat along the shaft toward the bearings. Compressor wheel adds some heat from compression inefficiency. This conducted heat is the primary thermal load on bearings.",
            'heat-to-oil': "Oil temperature rises 30-60°C across the turbo depending on heat load and flow rate. Temperature rise = Heat / (mass_flow × specific_heat). Higher flow = lower temp rise but more parasitic pump load.",
            'water-jacket': "Many modern turbos include coolant passages in the center housing. Water cooling reduces heat soak to bearings during operation and — critically — after hot shutdown when oil flow stops but heat keeps conducting.",
            'coolant-circuit': "Some systems include an auxiliary electric pump to circulate coolant after engine shutdown. This prevents the 'heat soak' spike that can coke oil and damage seals. Increasingly common on direct-injection gasoline turbos."
          }
        }
      },
      {
        id: 'thrust-loads-balancing',
        title: 'Thrust Loads & Balancing',
        type: 'conceptmap',
        why: "The turbo shaft experiences forces in both radial and axial directions. Axial (thrust) loads come from pressure acting on the wheel faces, and they must be reacted by the thrust bearing. Balancing minimizes vibration that would otherwise destroy bearings and seals at 100k+ RPM.",
        pitfalls: [
          "Assuming thrust is always in one direction — it can reverse during transients, and the bearing must handle both",
          "Ignoring the compressor's contribution — turbine usually dominates but compressor adds/subtracts depending on operating point",
          "Treating balance as 'done at the factory' — balance can shift with wear, deposit buildup, or damage"
        ],
        content: {
          central: 'Thrust & Balance',
          branches: [
            {
              id: 'thrust-sources',
              label: 'Sources of Thrust Load',
              color: '#ef4444',
              details: "Pressure differences across each wheel create net axial force. On the turbine, high inlet pressure pushes the wheel toward the outlet. On the compressor, the back-face pressure relative to the inlet creates an opposing force. Net thrust depends on operating point.",
              syntax: "F_thrust = Σ(P × A) across all wheel faces",
              children: [
                'Turbine: inlet pressure > outlet → pushes toward exhaust',
                'Compressor: back-face pressure vs inlet creates opposing load',
                'Net thrust is typically toward compressor (turbine dominates)',
                'Transients can momentarily reverse thrust direction'
              ]
            },
            {
              id: 'thrust-bearing-function',
              label: 'Thrust Bearing Function',
              color: '#f59e0b',
              details: "The thrust bearing reacts axial load to the housing. Oil film pressure on the bearing face equals the thrust load. Bearing must handle load in both directions since thrust can reverse.",
              syntax: "Thrust bearing load capacity ∝ area × oil film pressure",
              children: [
                'Tapered land generates pressure from oil wedge effect',
                'Both faces of thrust collar are active surfaces',
                'Load capacity limited by oil pressure and bearing area',
                'Excessive thrust = metal contact = rapid failure'
              ]
            },
            {
              id: 'backface-design',
              label: 'Wheel Back-Face Design',
              color: '#8b5cf6',
              details: "Engineers adjust wheel back-face geometry to manage thrust balance. Adding a back-face bore reduces the area exposed to high pressure, reducing thrust load. Seal geometry also affects pressure distribution.",
              syntax: null,
              children: [
                'Back-disk bore reduces effective pressure area',
                'Labyrinth seals can be tuned to affect pressure distribution',
                'Compressor back-face geometry is a key tuning parameter',
                'Goal: keep net thrust within bearing capacity at all conditions'
              ]
            },
            {
              id: 'rotor-balancing',
              label: 'Rotor Balancing',
              color: '#3b82f6',
              details: "At 100k+ RPM, even tiny imbalances create large centrifugal forces. The rotating assembly (shaft + turbine wheel + compressor wheel) must be balanced to tight tolerances. Two-plane balancing corrects both static and dynamic imbalance.",
              syntax: "Imbalance force = m × r × ω² — grows with speed squared",
              children: [
                'Static balance: equal mass distribution around axis',
                'Dynamic (couple) balance: mass distribution along axis',
                'Two-plane balance: correct at two axial locations',
                'Typical spec: < 0.5 g-mm residual imbalance'
              ]
            },
            {
              id: 'imbalance-consequences',
              label: 'Consequences of Imbalance',
              color: '#10b981',
              details: "Imbalance creates synchronous vibration at shaft speed. This loads bearings cyclically, accelerates wear, and can excite housing resonances. Severe imbalance causes shaft whirl, seal damage, and eventual failure.",
              syntax: null,
              children: [
                'Bearing wear from cyclic loading',
                'Seal rub from shaft orbit enlargement',
                'Housing vibration and noise',
                'Potential cascade failure from seal → oil leak → coking'
              ]
            },
            {
              id: 'field-balance-shifts',
              label: 'Field Balance Shifts',
              color: '#ec4899',
              details: "Balance can change over service life. Compressor deposits (oil, dirt) add mass unevenly. Blade erosion or FOD removes mass. Thermal growth differences between materials cause temporary imbalance. This is why turbo rebuilds include rebalancing.",
              syntax: null,
              children: [
                'Deposits on compressor blades: common on PCV-contaminated systems',
                'Blade tip erosion: gradual imbalance shift',
                'FOD: sudden imbalance, usually catastrophic',
                'Thermal transients: temporary imbalance during heat-up'
              ]
            }
          ]
        }
      },
      {
        id: 'mechanical-limits',
        title: 'Mechanical Limits',
        type: 'faulttree',
        why: "Every turbo has hard limits — exceed them and you get rapid, often catastrophic failure. Understanding what sets these limits (material strength, dynamics, thermal stability) helps you recognize when a system is being pushed too hard and why certain design choices were made.",
        pitfalls: [
          "Treating max speed as a single fixed number — it depends on temperature, duration, and cycle count",
          "Ignoring the difference between instantaneous limits and time-at-condition limits (creep is time-dependent)",
          "Assuming burst margin is the only overspeed concern — shaft dynamics can cause failure below burst speed"
        ],
        content: {
          root: 'Operating Beyond Mechanical Limits',
          branches: [
            {
              fault: 'Overspeed / Burst',
              icon: 'error',
              causes: [
                {
                  cause: 'Wastegate failure (stuck closed)',
                  detail: 'Exhaust energy keeps increasing with no bypass. Shaft accelerates uncontrolled. Usually results in compressor burst (larger diameter = higher tip speed = fails first).',
                  fix: 'Wastegate actuation monitoring, redundant control strategies on critical applications.'
                },
                {
                  cause: 'Control system fault',
                  detail: 'Boost control demands more than hardware can deliver. ECU target error, sensor failure reading low boost, or tune exceeds hardware limits.',
                  fix: 'Independent overspeed protection, shaft speed limiting where measured.'
                },
                {
                  cause: 'Turbine wheel liberation',
                  detail: 'If turbine fails first, unloaded compressor rapidly overspeeds. Turbine blade loss removes load; compressor speeds up instantly.',
                  fix: 'Contained housing design to catch fragments, shutdown on vibration detection.'
                },
                {
                  cause: 'Material degradation (creep, oxidation)',
                  detail: 'Long exposure at high temp weakens wheel. Creep reduces effective strength over time. Oxidation thins blade sections. Burst margin erodes.',
                  fix: 'Material selection for operating temps, life management, inspection intervals.'
                }
              ]
            },
            {
              fault: 'Shaft Dynamics',
              icon: 'warning',
              causes: [
                {
                  cause: 'Critical speed excitation',
                  detail: 'Operating near a rotor natural frequency causes resonance. Rigid-body modes typically below operating range; bending modes can be problematic on long shafts.',
                  fix: 'Design shaft to place criticals outside operating range. Oil film damping helps.'
                },
                {
                  cause: 'Shaft whirl / instability',
                  detail: 'Self-excited vibration from oil film dynamics. Sub-synchronous whirl at ~0.4-0.5× shaft speed can grow unbounded and transition to destructive whip.',
                  fix: 'Floating ring bearings are inherently more stable. Proper oil viscosity and clearance control.'
                },
                {
                  cause: 'Imbalance response',
                  detail: 'Synchronous vibration from residual imbalance grows with speed squared. Even well-balanced rotors have some residual; at high speed it matters.',
                  fix: 'Tight balance specs. Some systems use speed-dependent acceptable vibration limits.'
                },
                {
                  cause: 'External excitation',
                  detail: 'Engine vibration, pulsating exhaust flow, or road input excites rotor response. Blade-passing frequencies can excite wheel modes.',
                  fix: 'Isolation mounts, frequency separation from excitation sources, damping.'
                }
              ]
            },
            {
              fault: 'Thermal Limits',
              icon: 'warning',
              causes: [
                {
                  cause: 'Turbine inlet temperature exceedance',
                  detail: 'Exhaust temps beyond material capability (gas: 950-1050°C, diesel: 800-850°C typical). Over-temp accelerates creep and oxidation, can cause immediate yielding.',
                  fix: 'EGT monitoring, fuel cut protection, material upgrades (Inconel vs. low-Ni alloys).'
                },
                {
                  cause: 'Creep accumulation',
                  detail: 'Time at high stress and temperature causes permanent deformation. Creep is cumulative — each hour at high temp uses up "life budget." Larson-Miller parameter governs.',
                  fix: 'Life tracking based on operating history, time limits at high load, material selection.'
                },
                {
                  cause: 'Thermal fatigue (TMF)',
                  detail: 'Cyclic temperature changes cause expansion/contraction stress cycles. Turbine wheel hub, volute tongues are vulnerable. Each hot-cold cycle counts.',
                  fix: 'Design for compliance, controlled warm-up/cool-down procedures, ductile materials.'
                },
                {
                  cause: 'Heat soak damage',
                  detail: 'Hot shutdown without cooling circulation cokes oil in bearing area, damages seals. Temps spike above oil coking threshold after flow stops.',
                  fix: 'Turbo timer (idle before shutdown), electric coolant pump, driver education.'
                }
              ]
            },
            {
              fault: 'Fatigue (HCF/LCF)',
              icon: 'warning',
              causes: [
                {
                  cause: 'High-cycle fatigue (HCF)',
                  detail: 'Millions of low-amplitude stress cycles from vibration and flow excitation. Blade resonance, flow-induced vibration. Failure is sudden with little warning.',
                  fix: 'Frequency tuning to avoid resonance, damping, surface finish, shot peening.'
                },
                {
                  cause: 'Low-cycle fatigue (LCF)',
                  detail: 'Thousands of high-amplitude cycles from start-stop and accel-decel. Thermal and centrifugal load cycles. Turbine wheel bore and blade roots are critical.',
                  fix: 'Life prediction models, inspection intervals, design for strain compliance.'
                },
                {
                  cause: 'Fretting fatigue',
                  detail: 'Micro-motion at interfaces (wheel-to-shaft joint) nucleates cracks. Compressor nut, turbine weld are vulnerable. Cyclic loosening during thermal cycles.',
                  fix: 'Preload control, surface treatments, proper torque specs and procedures.'
                },
                {
                  cause: 'Foreign object damage (FOD)',
                  detail: 'Debris impact creates stress concentrators that nucleate fatigue cracks. A nick becomes a crack starter; subsequent HCF propagates to failure.',
                  fix: 'Inlet filtration, debris screens, inspection for damage after events.'
                }
              ]
            }
          ]
        }
      }
    ]
  },
  measurements: {
    id: 'measurements',
    title: 'Measurements & Environment',
    description: 'Testing, data interpretation, and environmental effects',
    color: '#06b6d4',
    modules: [
      {
        id: 'key-measurements',
        title: 'Key Turbo Measurements',
        type: 'conceptmap',
        why: "You can't optimize or troubleshoot what you can't measure. Turbo development and diagnostics rely on a handful of key measurements — shaft speed, pressures, temperatures, and flow. Knowing what each tells you (and what it doesn't) helps you interpret data correctly and specify instrumentation.",
        pitfalls: [
          "Confusing absolute and gauge pressure — maps use absolute, shop gauges read gauge. Forgetting to add atmospheric pressure throws off calculations",
          "Measuring in the wrong location — pressure and temperature vary significantly along the flow path",
          "Assuming steady-state measurements apply to transients — turbo response happens in milliseconds; 1 Hz logging misses the dynamics"
        ],
        content: {
          central: 'Turbo Measurements',
          branches: [
            {
              id: 'shaft-speed',
              label: 'Shaft Speed',
              color: '#06b6d4',
              details: "Rotational speed of the turbo shaft, typically 80,000–250,000+ RPM depending on frame size. The most direct indicator of turbo output capability. Usually measured by an eddy current or variable reluctance sensor reading blade pass frequency on the compressor nut.",
              syntax: "N (RPM) = (blade_pass_frequency × 60) / blade_count",
              children: [
                'Eddy current sensors: non-contact, high frequency response',
                'Variable reluctance: simpler, needs ferrous target',
                'OEM turbos rarely have speed sensors; aftermarket/development adds them',
                'Critical for overspeed protection and map validation'
              ]
            },
            {
              id: 'pressures',
              label: 'Pressures (P1, P2, P3, P4)',
              color: '#3b82f6',
              details: "Pressure at key stations defines the work being done. Standard notation: P1 = compressor inlet, P2 = compressor outlet, P3 = turbine inlet, P4 = turbine outlet. Pressure ratio = P2/P1 (compressor) or P3/P4 (turbine).",
              syntax: "PR_compressor = P2_abs / P1_abs — always use absolute pressures",
              children: [
                'Static pressure: measured perpendicular to flow',
                'Total pressure: includes velocity component (pitot probe)',
                'P2/P1 defines compressor operating point on map',
                'P3/P4 defines turbine expansion ratio'
              ]
            },
            {
              id: 'temperatures',
              label: 'Temperatures (T1, T2, T3, T4)',
              color: '#ef4444',
              details: "Temperature at each station, used to calculate efficiency and energy transfer. T1 = compressor inlet, T2 = compressor outlet (hot from compression), T3 = turbine inlet (EGT), T4 = turbine outlet. Thermocouples or RTDs depending on range.",
              syntax: "η_compressor = (T2_ideal - T1) / (T2_actual - T1)\nLower T2 = higher efficiency",
              children: [
                'T2 indicates compressor efficiency (lower is better for given PR)',
                'T3 (turbine inlet / EGT) is the key thermal limit parameter',
                'K-type thermocouples common for exhaust temps',
                'Response time matters for transient measurements'
              ]
            },
            {
              id: 'mass-flow-rate',
              label: 'Mass Flow Rate',
              color: '#10b981',
              details: "The mass of air (or exhaust) passing through per unit time. Fundamental to power calculations and map placement. Measured with laminar flow elements, hot-wire/hot-film sensors, or calculated from speed-density.",
              syntax: "ṁ = ρ × V̇ = (P / R × T) × V̇\nMass flow depends on density",
              children: [
                'Laminar flow element: lab-grade, pressure drop based',
                'MAF sensor: production, hot-wire or hot-film',
                'Speed-density calculation: derived from other measurements',
                'Corrected mass flow used for map comparison'
              ]
            },
            {
              id: 'boost-pressure',
              label: 'Boost Pressure',
              color: '#f59e0b',
              details: "The gauge pressure in the intake manifold above atmospheric — what most people mean when they say 'boost.' Related to but not the same as compressor pressure ratio. Boost = P2 - P_ambient (gauge), PR = P2 / P1 (ratio of absolutes).",
              syntax: "Boost (psig) = P2_abs - P_atm\nAt sea level, 15 psi boost ≈ PR of 2.0",
              children: [
                'Common shop/tuner metric, easy to measure',
                "Doesn't account for inlet restriction (P1 < P_atm)",
                'Same boost at altitude = higher PR (thinner air)',
                'MAP sensor measures absolute; subtract baro for boost'
              ]
            },
            {
              id: 'derived-quantities',
              label: 'Derived Quantities',
              color: '#8b5cf6',
              details: "Many useful parameters are calculated from primary measurements rather than measured directly. Efficiency, corrected speed, corrected flow, surge margin — all derived. Understanding inputs helps troubleshoot bad data.",
              syntax: null,
              children: [
                'Isentropic efficiency: from T and P measurements',
                'Corrected speed: N / √(T1/T_ref)',
                'Corrected flow: ṁ × √(T1/T_ref) / (P1/P_ref)',
                'Power: ṁ × cp × ΔT (approximate)'
              ]
            }
          ]
        }
      },
      {
        id: 'corrected-parameters',
        title: 'Corrected Parameters',
        type: 'dataflow',
        why: "A turbo tested in a cool Denver lab will flow differently than the same turbo in a hot Phoenix test cell — even though the hardware is identical. Corrected parameters remove the effect of varying inlet conditions so you can compare apples to apples. Every compressor map uses corrected values.",
        pitfalls: [
          "Using raw (uncorrected) data to plot on a corrected map — your operating point will appear in the wrong place",
          "Forgetting that 'standard' conditions vary by organization — SAE, ISO, and manufacturer references differ slightly",
          "Applying corrections incorrectly at altitude — the math is simple but the signs are easy to flip"
        ],
        content: {
          description: 'How actual measurements are corrected to standard reference conditions for map comparison',
          nodes: [
            { id: 'actual-conditions', label: 'Actual\nConditions', type: 'boundary', x: 60, y: 30 },
            { id: 'why-correction', label: 'Why\nCorrect?', type: 'process', x: 60, y: 120 },
            { id: 'reference-conditions', label: 'Reference\nConditions', type: 'boundary', x: 220, y: 75 },
            { id: 'corrected-speed', label: 'Corrected\nSpeed', type: 'process', x: 60, y: 220 },
            { id: 'corrected-flow', label: 'Corrected\nFlow', type: 'process', x: 60, y: 310 },
            { id: 'corrected-values', label: 'Corrected\nValues', type: 'flow', x: 60, y: 400 },
            { id: 'compressor-map', label: 'Compressor\nMap', type: 'boundary', x: 60, y: 490 },
            { id: 'practical-impact', label: 'Practical\nImpact', type: 'process', x: 220, y: 400 }
          ],
          edges: [
            { from: 'actual-conditions', to: 'why-correction' },
            { from: 'reference-conditions', to: 'corrected-speed', style: 'dashed' },
            { from: 'reference-conditions', to: 'corrected-flow', style: 'dashed' },
            { from: 'why-correction', to: 'corrected-speed' },
            { from: 'corrected-speed', to: 'corrected-flow' },
            { from: 'corrected-flow', to: 'corrected-values' },
            { from: 'corrected-values', to: 'compressor-map' },
            { from: 'corrected-values', to: 'practical-impact', style: 'dashed' }
          ],
          reveals: {
            'actual-conditions': "Real-world inlet temperature (T1) and pressure (P1) at the compressor inlet. These vary with weather, altitude, underhood heat soak, and inlet restriction. A hot day at altitude looks very different from a cool day at sea level.",
            'why-correction': "Compressor performance depends on inlet density and acoustic velocity, both functions of T and P. A hot, low-pressure inlet 'feels' different to the compressor than a cold, high-pressure inlet — even at the same actual shaft speed and mass flow.",
            'reference-conditions': "The standard conditions to which data is corrected. SAE J1826 uses 545°R (85°F / 29.4°C) and 14.7 psia (101.3 kPa). ISO and manufacturers may differ slightly. Always check which reference applies to your map.",
            'corrected-speed': "Shaft speed normalized to reference temperature. N_corr = N_actual / √(T1/T_ref). Correcting removes the effect of acoustic velocity variation. Higher T1 → lower corrected speed for same actual speed. This is why hot-day performance feels 'slower.'",
            'corrected-flow': "Mass flow normalized to reference T and P. ṁ_corr = ṁ_actual × √(T1/T_ref) / (P1/P_ref). Hot, thin air → higher corrected flow for same actual mass flow. The operating point shifts right on the map in hot/high-altitude conditions.",
            'corrected-values': "The normalized values that can now be compared across different test conditions and plotted on standard maps. Without correction, you'd be comparing apples to oranges — same turbo would appear to perform differently just because test conditions differed.",
            'compressor-map': "Maps are published in corrected parameters. Your corrected operating point can be plotted directly to assess surge margin, efficiency, and speed. Raw data plotted on a corrected map gives wrong answers.",
            'practical-impact': "Hot day: corrected flow increases, point shifts right. Altitude: lower P1 means higher corrected flow AND higher required PR for same boost target. Hot-and-high is the worst case — operating point moves toward upper right of map, eroding surge margin."
          }
        }
      },
      {
        id: 'environmental-effects',
        title: 'Environmental Effects on Performance',
        type: 'conceptmap',
        why: "The same engine and turbo produce different results in Denver vs. Miami, summer vs. winter, sea level vs. mountain pass. Environmental conditions shift the operating point on the map and change what the engine experiences. Understanding these effects helps you interpret variable test results.",
        pitfalls: [
          "Assuming altitude only affects naturally aspirated engines — turbos recover some power but not all, and the compressor works harder to do it",
          "Ignoring humidity — water vapor displaces oxygen, reducing effective air density beyond what T and P indicate",
          "Testing only at standard conditions — real-world extremes often reveal problems that benign conditions hide"
        ],
        content: {
          central: 'Environmental Effects',
          branches: [
            {
              id: 'altitude-effects',
              label: 'Altitude Effects',
              color: '#06b6d4',
              details: "Higher altitude = lower ambient pressure. The turbo must generate more pressure ratio to achieve the same manifold pressure. Operating point moves up and right on the compressor map. Turbine has less expansion ratio available (lower P4).",
              syntax: "P_atm ≈ 14.7 × (1 - 0.0000068 × altitude_ft)^5.26\nDrops ~4% per 1000 ft",
              children: [
                '5,000 ft: ~12.2 psia ambient (~17% less than sea level)',
                'Same boost target requires higher PR (harder on compressor)',
                'Surge margin decreases at altitude',
                'VNT can compensate by closing vanes to maintain spool'
              ]
            },
            {
              id: 'temperature-effects',
              label: 'Ambient Temperature Effects',
              color: '#ef4444',
              details: "Hot air is less dense, reducing mass flow into the engine and through the turbo. Compressor inlet temperature also affects efficiency and surge line position. Cold air is denser — more oxygen, more power potential, but watch for condensation.",
              syntax: "ρ = P / (R × T)\nDensity drops ~3% per 10°C increase",
              children: [
                'Hot day: less dense air, corrected flow increases, point shifts right',
                'Cold day: denser air, more power potential, intercooler less stressed',
                'Extreme cold: condensation, icing risk at compressor inlet',
                'Underhood heat soak adds to ambient — inlet temp ≠ weather temp'
              ]
            },
            {
              id: 'humidity-effects',
              label: 'Humidity Effects',
              color: '#10b981',
              details: "Water vapor displaces nitrogen and oxygen, reducing the effective oxygen content per unit mass of air. High humidity slightly reduces combustion energy available. The effect is smaller than T and P but measurable.",
              syntax: "Correction factor ≈ 1 - 0.006 × (humidity - ref)\n~1-3% power effect",
              children: [
                '~1-3% power reduction at high humidity vs. dry',
                'More significant for NA than turbo (turbo can compensate)',
                'SAE J1349 includes humidity correction for power ratings',
                'Often ignored in rough calculations, matters for precise testing'
              ]
            },
            {
              id: 'combined-effects',
              label: 'Combined Effects',
              color: '#f59e0b',
              details: "Real environments combine altitude, temperature, and humidity. A hot day at high altitude is the worst case — low density, high required PR, compressor working hard near surge. Testing must cover these corners.",
              syntax: "Density altitude combines T and P into equivalent altitude",
              children: [
                '"Density altitude" captures combined T and P effect',
                'Hot-and-high: most challenging for turbos',
                'Cold-and-low: best case for power',
                'OEM calibrations must cover the full envelope'
              ]
            },
            {
              id: 'map-shift',
              label: 'Map Shift Visualization',
              color: '#8b5cf6',
              details: "Environmental changes move the operating point on the compressor map. Altitude moves it up (more PR needed) and right (higher corrected flow). Heat moves it right. Visualizing this helps predict margin erosion.",
              syntax: null,
              children: [
                'Sea level, cool: lower left of operating envelope',
                'High altitude, hot: upper right, danger zone',
                'Surge margin shrinks as point moves up and right',
                'This is why altitude testing matters for validation'
              ]
            },
            {
              id: 'practical-implications',
              label: 'Practical Implications',
              color: '#ec4899',
              details: "Engineers must design for the worst expected environment, not just the test cell. Calibrations may need altitude/temperature compensation. Durability testing should include hot-and-high conditions.",
              syntax: null,
              children: [
                'Denver-based fleets see different turbo stress than Houston',
                'Altitude compensation tables in ECU',
                'Customer complaints often correlate with environmental extremes',
                'Aftermarket tunes often ignore environment — risky at altitude'
              ]
            }
          ]
        }
      },
      {
        id: 'measurement-pitfalls',
        title: 'Measurement Uncertainty & Pitfalls',
        type: 'faulttree',
        why: "Bad data leads to bad decisions. Every measurement has uncertainty, and common mistakes in instrumentation, installation, or interpretation can make data worthless — or worse, misleading. Recognizing these pitfalls helps you trust good data and question suspicious results.",
        pitfalls: [
          "Treating measurement error as negligible — even 'good' instrumentation has 1-2% uncertainty that propagates into derived quantities",
          "Assuming the data acquisition system is always right — sensor failures, wiring issues, and sampling problems are common",
          "Confusing precision with accuracy — a consistent measurement can still be consistently wrong"
        ],
        content: {
          root: "Measurement Data You Can't Trust",
          branches: [
            {
              fault: 'Sensor & Instrumentation Errors',
              icon: 'warning',
              causes: [
                {
                  cause: 'Calibration drift',
                  detail: "Sensors shift over time, especially thermocouples at high temperatures. Yesterday's calibration may not apply today. Thermocouples degrade; pressure transducers drift with thermal cycles.",
                  fix: 'Regular calibration checks. Pre/post-test zero checks. Replace sensors on schedule.'
                },
                {
                  cause: 'Wrong sensor range',
                  detail: 'A 0-100 psi sensor measuring 5 psi has poor resolution. A 0-30 psi sensor at 35 psi is railed. Sensors are most accurate in the middle of their range.',
                  fix: 'Match sensor range to expected measurement range. Use 25-75% of full scale.'
                },
                {
                  cause: 'Response time mismatch',
                  detail: "Slow sensor (1 Hz thermocouple) can't capture fast transients (100 ms turbo spool). TC time constants are 0.5-5 seconds; pressure transducers are much faster.",
                  fix: 'Use fast-response sensors for transient measurements. Exposed tip TCs, high-speed pressure transducers.'
                },
                {
                  cause: 'Electrical noise / grounding',
                  detail: 'Signal contaminated by EMI, ground loops, or poor shielding. Injector noise, ignition noise, alternator ripple corrupt signals. Common in vehicle testing.',
                  fix: 'Shielded cables, proper grounding, signal filtering, isolated inputs.'
                }
              ]
            },
            {
              fault: 'Installation Errors',
              icon: 'warning',
              causes: [
                {
                  cause: 'Wrong location',
                  detail: 'Measuring compressor outlet temp 2 feet downstream includes pipe heat loss. Pressure after a bend includes dynamic effects. Gradients exist along flow path.',
                  fix: 'Follow SAE J1826 or equivalent for station locations. Document actual installation.'
                },
                {
                  cause: 'Flow disturbance',
                  detail: 'Probe inserted into flow changes the flow. Pressure tap at wrong angle reads velocity component. Static taps should be perpendicular.',
                  fix: 'Use proper tap geometry. Account for blockage effects. Non-intrusive methods where possible.'
                },
                {
                  cause: 'Thermal conduction error',
                  detail: 'Thermocouple conducts heat along sheath, reading between gas temp and wall temp. Especially problematic for exhaust temps with large gradients.',
                  fix: 'Sufficient immersion length (10-15× sheath diameter). Radiation shielding for high temps.'
                },
                {
                  cause: 'Leaks and restrictions',
                  detail: "Pressure line leaks read low. Clogged lines don't respond. Loose fittings cause intermittent data. Small leaks cause systematic errors.",
                  fix: 'Leak check pressure lines. Keep lines short and clean. Verify response to known step change.'
                }
              ]
            },
            {
              fault: 'Data Interpretation Errors',
              icon: 'error',
              causes: [
                {
                  cause: 'Absolute vs. gauge confusion',
                  detail: 'Plotting gauge pressure on a map that uses absolute. Off by ~14.7 psi at sea level. One of the most common errors in turbo work.',
                  fix: 'Always label units clearly. Double-check pressure ratio calculations. PR uses absolutes.'
                },
                {
                  cause: 'Uncorrected data on corrected map',
                  detail: 'Plotting raw mass flow on a corrected flow axis. Operating point appears in wrong location. 45 lb/min actual in hot conditions might be 50 lb/min corrected.',
                  fix: 'Always correct to reference conditions before map plotting. Know which reference applies.'
                },
                {
                  cause: 'Steady-state assumption for transients',
                  detail: "Averaging data during a transient gives a point that never actually existed. During tip-in, flow and PR change at different rates. Average may be off-map.",
                  fix: "Use time-resolved data for transient analysis. Don't average across different operating states."
                },
                {
                  cause: 'Ignoring uncertainty propagation',
                  detail: 'Efficiency calculated from four measured quantities with 1% error each might have 3-4% error. Derived quantities compound uncertainties.',
                  fix: 'Calculate uncertainty propagation. Report efficiency as η = 74 ± 2%, not just 74%.'
                }
              ]
            },
            {
              fault: 'System & Process Errors',
              icon: 'info',
              causes: [
                {
                  cause: 'Sample rate too low',
                  detail: '1 Hz logging misses turbo dynamics entirely. Turbo spool is 500-2000 ms. Need 10-100 Hz minimum to capture shape of transients.',
                  fix: 'Match sample rate to event speed. 10× the fastest event frequency minimum.'
                },
                {
                  cause: 'Anti-alias filtering missing',
                  detail: 'High-frequency noise sampled at low rate creates phantom signals (aliasing). 500 Hz signal sampled at 100 Hz appears as wrong frequency.',
                  fix: 'Hardware anti-alias filters before A/D. Sample at 2× highest frequency of interest minimum.'
                },
                {
                  cause: 'Timestamp / synchronization errors',
                  detail: 'Pressure and temperature logged by different systems have offset timing. Correlating cause and effect requires sync. 100 ms offset misleads.',
                  fix: 'Single data system or hardware sync trigger. Verify synchronization with known event.'
                },
                {
                  cause: 'Transcription / unit errors',
                  detail: 'Data copied wrong, units mislabeled, conversion factors misapplied. °F vs °C, psia vs kPa, lb/min vs kg/s. Embarrassingly common.',
                  fix: 'Automated data pipelines. Unit labels at every step. Sanity checks on reasonable ranges.'
                }
              ]
            }
          ]
        }
      }
    ]
  },
  matching: {
    id: 'matching',
    title: 'System Matching & Sizing',
    description: 'Putting compressor + turbine + engine together',
    color: '#ec4899',
    modules: [
      {
        id: 'matching-process',
        title: 'The Matching Process',
        type: 'dataflow',
        why: "Turbo matching is a systematic process, not guesswork. Starting from engine requirements and working through to hardware selection ensures the turbo actually fits the application. Skipping steps or working backwards from 'I want this turbo' leads to mismatches — surge at part throttle, lag that kills driveability, or a turbo that can't hit the power target.",
        pitfalls: [
          "Starting with a turbo and trying to make the engine fit — work from requirements to hardware, not the reverse",
          "Ignoring part-throttle operating points — full-load peak power is one point; the engine spends most of its time elsewhere",
          "Treating compressor and turbine selection as independent — they're coupled through shaft speed and must be matched together"
        ],
        content: {
          description: 'Systematic workflow from engine requirements to validated turbo selection',
          nodes: [
            { id: 'engine-requirements', label: 'Engine\nRequirements', type: 'boundary', x: 60, y: 30 },
            { id: 'airflow-calc', label: 'Airflow\nCalculation', type: 'process', x: 60, y: 120 },
            { id: 'pr-target', label: 'Pressure Ratio\nTarget', type: 'process', x: 60, y: 210 },
            { id: 'operating-points', label: 'Operating\nPoints', type: 'flow', x: 60, y: 300 },
            { id: 'compressor-selection', label: 'Compressor\nSelection', type: 'process', x: 60, y: 390 },
            { id: 'turbine-sizing', label: 'Turbine\nSizing', type: 'process', x: 60, y: 480 },
            { id: 'match-validation', label: 'Match\nValidation', type: 'process', x: 60, y: 570 },
            { id: 'iterate', label: 'Iterate if\nNeeded', type: 'boundary', x: 220, y: 480 }
          ],
          edges: [
            { from: 'engine-requirements', to: 'airflow-calc' },
            { from: 'airflow-calc', to: 'pr-target' },
            { from: 'pr-target', to: 'operating-points' },
            { from: 'operating-points', to: 'compressor-selection' },
            { from: 'compressor-selection', to: 'turbine-sizing' },
            { from: 'engine-requirements', to: 'turbine-sizing', style: 'dashed' },
            { from: 'turbine-sizing', to: 'match-validation' },
            { from: 'match-validation', to: 'iterate' },
            { from: 'iterate', to: 'compressor-selection', style: 'dashed' }
          ],
          reveals: {
            'engine-requirements': "The starting point: displacement, RPM range, power/torque targets, response expectations, emissions constraints. Everything flows from here. If requirements are wrong or incomplete, the match will be wrong. Write them down before touching a turbo catalog.",
            'airflow-calc': "Convert power target to required airflow. The engine is fundamentally an air pump — power = (air × fuel × efficiency). Calculate mass flow at key operating points: peak power, peak torque, typical cruise. Use realistic BSFC and AFR assumptions.",
            'pr-target': "Determine boost needed to achieve airflow at each operating point. Account for altitude if relevant. PR = (P_manifold + losses) / P_inlet. Don't forget intercooler pressure drop (2-4 psi) and piping losses. The manifold doesn't see full compressor outlet pressure.",
            'operating-points': "Plot the calculated PR and corrected flow for each key condition. These points define where the compressor must operate efficiently. Typically 3-6 points spanning idle, cruise, part-throttle, peak torque, and peak power. All must fit on the map.",
            'compressor-selection': "Find a compressor map where all operating points fall within the efficiency islands with adequate surge margin. No single point should be near surge or choke. Peak efficiency should align with most-used conditions, not just peak power.",
            'turbine-sizing': "Size turbine to provide required shaft power at each condition while meeting response targets. A/R selection balances spool speed against backpressure and top-end flow. This is where response requirements (from engine requirements) directly influence selection. VNT expands the usable range.",
            'match-validation': "Check that compressor and turbine work together at the coupled shaft speed. The shaft ties them together — turbine power must equal compressor power plus losses at steady state. Verify surge margin across transients. Confirm turbine can swallow exhaust flow without excessive backpressure.",
            'iterate': "If validation fails, revisit earlier steps. Compressor too big? Surge issues at part throttle. Turbine A/R too small? Excessive backpressure hurts top-end. A/R too large? Poor response. Sometimes requirements themselves need adjustment — you can't always have everything."
          }
        }
      },
      {
        id: 'tradeoff-matrix',
        title: 'Engine Trade-off Matrix',
        type: 'conceptmap',
        why: "Every turbo choice involves trade-offs — you can't maximize everything simultaneously. Understanding which trade-offs matter for your application helps you make intentional compromises rather than stumbling into problems. A street car, a race car, and a commercial truck make different trade-offs even at similar power levels.",
        pitfalls: [
          "Trying to optimize everything — accepting that some parameters will be 'good enough' rather than 'best' is necessary",
          "Applying race car priorities to a street car — ultimate power matters less than driveability in daily driving",
          "Ignoring emissions constraints in modern applications — turbo sizing directly affects ability to meet regulatory targets"
        ],
        content: {
          central: 'Turbo Trade-offs',
          branches: [
            {
              id: 'power-vs-response',
              label: 'Power vs. Response',
              color: '#ec4899',
              details: "Larger compressors flow more air (more power potential) but have more inertia (slower spool). This is the fundamental trade-off. Peak power and instant response are competing goals.",
              syntax: "Inertia ∝ D⁵ (roughly)\n20% larger wheel ≈ 50% more inertia",
              children: [
                'Larger compressor = more peak power potential',
                'Larger compressor = slower transient response',
                'Ball bearings help but don\'t eliminate inertia penalty',
                'Two-stage or electric assist can break the trade-off (at cost)'
              ]
            },
            {
              id: 'response-vs-efficiency',
              label: 'Response vs. Efficiency',
              color: '#f59e0b',
              details: "Small turbine A/R improves spool but increases backpressure (pumping loss = reduced efficiency). Optimal efficiency often requires a larger turbine than optimal response. VNT helps by adjusting effective A/R with operating condition.",
              syntax: "Pumping loss = ∫(P_exhaust - P_intake) dV",
              children: [
                'Small A/R = fast spool, high backpressure, more pumping work',
                'Large A/R = slower spool, better efficiency at high load',
                'VNT can optimize both by adjusting with condition',
                'Trade-off is sharpest in fixed-geometry systems'
              ]
            },
            {
              id: 'efficiency-vs-emissions',
              label: 'Efficiency vs. Emissions',
              color: '#10b981',
              details: "Turbo sizing affects exhaust temperatures, EGR capability, and aftertreatment performance. A very efficient turbine might cool exhaust too much for catalyst light-off or DPF regen. Emissions compliance sometimes requires sacrificing thermodynamic efficiency.",
              syntax: null,
              children: [
                'Cold exhaust = slow catalyst light-off = higher cold-start emissions',
                'EGR requires pressure differential (turbine backpressure helps)',
                'DPF regen needs exhaust heat — too efficient = too cold',
                'Emissions calibration drives turbo sizing on modern engines'
              ]
            },
            {
              id: 'surge-margin-vs-coverage',
              label: 'Surge Margin vs. Map Coverage',
              color: '#3b82f6',
              details: "Conservative sizing (smaller compressor, more surge margin) leaves performance on the table. Aggressive sizing (larger compressor, tighter margins) risks surge during transients. The right balance depends on how the engine is used.",
              syntax: "Surge margin = (Flow_op - Flow_surge) / Flow_op × 100%",
              children: [
                'Street cars need more margin (unpredictable transients)',
                'Race cars can run tighter (controlled conditions)',
                'Throttle lift, backfires push operating point toward surge',
                'VNT/blow-off valves provide active surge management'
              ]
            },
            {
              id: 'cost-vs-capability',
              label: 'Cost vs. Capability',
              color: '#8b5cf6',
              details: "Advanced technologies (ball bearings, VNT, electric assist, two-stage) improve performance but add cost. The right choice depends on application value. A $100k vehicle can justify $2k in turbo upgrades; a $25k vehicle probably can't.",
              syntax: null,
              children: [
                'Journal bearings: lowest cost, adequate for many applications',
                'Ball bearings: ~2× cost, meaningful response improvement',
                'VNT: ~2-3× cost, dramatically expanded operating range',
                'Electric assist: ~5× cost, eliminates lag entirely'
              ]
            },
            {
              id: 'application-priorities',
              label: 'Application-Specific Priorities',
              color: '#ef4444',
              details: "Different applications weight these trade-offs differently. Knowing your priority ranking helps navigate the choices.",
              syntax: null,
              children: [
                'Performance street: Response > Power > Efficiency > Cost',
                'Racing: Power > Response > Cost > Efficiency',
                'Commercial truck: Efficiency > Durability > Emissions > Response',
                'Economy passenger: Cost > Emissions > Efficiency > Response'
              ]
            }
          ]
        }
      },
      {
        id: 'transient-response',
        title: 'Transient Response & Lag',
        type: 'dataflow',
        why: "Turbo lag is the delay between demanding power and getting it. It's determined by physics — the rotor must accelerate, which requires torque, which requires exhaust energy. Understanding what drives lag helps you design for response and diagnose sluggish systems.",
        pitfalls: [
          "Blaming 'lag' when the real issue is compressor surge (they feel different but both feel slow)",
          "Assuming lag is fixed — it varies dramatically with operating point, altitude, and temperature",
          "Treating lag as purely a turbo problem — engine airpath, fueling response, and controls all contribute"
        ],
        content: {
          description: 'The physics of turbo lag: from driver demand to boost delivery',
          nodes: [
            { id: 'driver-demand', label: 'Driver\nDemand', type: 'boundary', x: 60, y: 30 },
            { id: 'exhaust-energy', label: 'Exhaust\nEnergy', type: 'process', x: 60, y: 120 },
            { id: 'turbine-torque', label: 'Turbine\nTorque', type: 'flow', x: 60, y: 210 },
            { id: 'rotor-inertia', label: 'Rotor\nInertia', type: 'process', x: 60, y: 300 },
            { id: 'shaft-accel', label: 'Shaft\nAcceleration', type: 'flow', x: 60, y: 390 },
            { id: 'compressor-delivery', label: 'Compressor\nDelivery', type: 'process', x: 60, y: 480 },
            { id: 'boost-achieved', label: 'Boost\nAchieved', type: 'boundary', x: 60, y: 570 },
            { id: 'design-levers', label: 'Design\nLevers', type: 'process', x: 220, y: 255 }
          ],
          edges: [
            { from: 'driver-demand', to: 'exhaust-energy' },
            { from: 'exhaust-energy', to: 'turbine-torque' },
            { from: 'turbine-torque', to: 'rotor-inertia' },
            { from: 'rotor-inertia', to: 'shaft-accel' },
            { from: 'shaft-accel', to: 'compressor-delivery' },
            { from: 'compressor-delivery', to: 'boost-achieved' },
            { from: 'compressor-delivery', to: 'exhaust-energy', style: 'dashed' },
            { from: 'design-levers', to: 'rotor-inertia', style: 'dashed' },
            { from: 'design-levers', to: 'turbine-torque', style: 'dashed' }
          ],
          reveals: {
            'driver-demand': "Tip-in: throttle opens, more air requested. The engine control system commands higher boost. The turbo must accelerate from its current state to a higher speed. The gap between current and target speed determines how much acceleration is needed.",
            'exhaust-energy': "Turbine power comes from exhaust enthalpy. At tip-in, exhaust flow and temperature are still low because the engine was at light load. Available energy limits how fast the turbine can accelerate the rotor. This is why lag is worse from low RPM.",
            'turbine-torque': "Torque on the shaft = turbine power / shaft speed. This torque must overcome compressor load (back-pressure from compression work) and bearing friction, leaving net torque to accelerate the rotor. Small A/R extracts more torque at low flow.",
            'rotor-inertia': "The rotating assembly (shaft + turbine wheel + compressor wheel) has rotational inertia. Angular acceleration = Net torque / Inertia. Lower inertia = faster acceleration. This is why smaller wheels and lighter materials (titanium, aluminum) improve response.",
            'shaft-accel': "The rotor speeds up according to Newton's second law (rotational form): α = τ/I. This is the fundamental physics of lag — the rotor takes time to accelerate because it has mass. No technology eliminates this; technologies just reduce inertia or increase torque.",
            'compressor-delivery': "As shaft speed increases, compressor pressure ratio and flow increase. The engine receives more air, makes more power, produces more exhaust energy — a positive feedback loop. Once spinning, the turbo helps itself accelerate faster.",
            'boost-achieved': "Eventually the rotor reaches the speed needed for target boost. The transient is complete. Time from demand to delivery is 'turbo lag.' Typical values: 0.5-3 seconds depending on turbo size, engine, and initial conditions.",
            'design-levers': "What can be changed to reduce lag: smaller/lighter wheels (less inertia), smaller turbine A/R (more energy extraction at low flow), ball bearings (less friction loss), electric assist (adds torque directly to shaft). Each has trade-offs."
          }
        }
      },
      {
        id: 'sizing-workflow',
        title: 'Sizing Estimation Workflow',
        type: 'dataflow',
        why: "Before diving into detailed matching, you need a starting point — a rough frame size and map family to evaluate. This workflow gets you from engine specs to a reasonable first estimate, avoiding the trap of random map browsing or copying someone else's build without understanding why it works.",
        pitfalls: [
          "Using displacement alone to size — power target matters more than displacement. A 2.0L making 400hp needs a different turbo than a 2.0L making 250hp",
          "Ignoring volumetric efficiency — turbo engines often exceed 100% VE due to boost. Use realistic values for the boost level",
          "Forgetting to account for intercooler and piping losses — intake manifold pressure isn't the same as compressor outlet pressure"
        ],
        content: {
          description: 'From engine specs to initial frame size estimate',
          nodes: [
            { id: 'engine-specs', label: 'Engine\nSpecs', type: 'boundary', x: 60, y: 30 },
            { id: 'bsfc-assumption', label: 'BSFC\nAssumption', type: 'process', x: 60, y: 110 },
            { id: 'afr', label: 'Air-Fuel\nRatio', type: 'process', x: 60, y: 190 },
            { id: 'mass-flow-calc', label: 'Mass Flow\nCalculation', type: 'flow', x: 60, y: 270 },
            { id: 'pr-estimate', label: 'Pressure Ratio\nEstimate', type: 'process', x: 60, y: 350 },
            { id: 'corrected-flow', label: 'Corrected\nFlow', type: 'process', x: 60, y: 430 },
            { id: 'frame-selection', label: 'Frame Size\nSelection', type: 'process', x: 60, y: 510 },
            { id: 'map-evaluation', label: 'Map\nEvaluation', type: 'boundary', x: 60, y: 590 }
          ],
          edges: [
            { from: 'engine-specs', to: 'bsfc-assumption' },
            { from: 'bsfc-assumption', to: 'afr' },
            { from: 'afr', to: 'mass-flow-calc' },
            { from: 'mass-flow-calc', to: 'pr-estimate' },
            { from: 'pr-estimate', to: 'corrected-flow' },
            { from: 'corrected-flow', to: 'frame-selection' },
            { from: 'frame-selection', to: 'map-evaluation' },
            { from: 'map-evaluation', to: 'frame-selection', style: 'dashed' }
          ],
          reveals: {
            'engine-specs': "Gather the inputs: displacement (liters), target peak power (hp/kW), power RPM, target peak torque, torque RPM, fuel type (affects AFR). These define the air demand. Be honest about targets — overstating power leads to oversized turbos.",
            'bsfc-assumption': "Brake Specific Fuel Consumption links power to fuel flow. Typical values: 0.50-0.60 lb/hp-hr for gasoline, 0.35-0.45 for diesel, 0.65-0.75 for E85. Conservative (higher) assumptions are safer for initial sizing — they give you margin.",
            'afr': "Air-Fuel Ratio links fuel flow to air flow. Stoichiometric is 14.7:1 for gasoline, ~14.5:1 for diesel, 9.8:1 for E85. Performance targets often run richer: 12-13:1 for gasoline, 8.5-9.5:1 for E85. Richer = more fuel = more air needed.",
            'mass-flow-calc': "From power and BSFC, calculate fuel flow. From fuel flow and AFR, calculate air mass flow: ṁ_air = (Power × BSFC × AFR) / 60. Example: 350hp × 0.55 × 12.5 / 60 = 40 lb/min. This is what the compressor must deliver.",
            'pr-estimate': "Estimate required PR from boost target. Account for pressure losses: intercooler (2-4 psi), piping (1-2 psi), filter (0.5-1 psi). PR = (P_manifold + losses) / (P_ambient - restriction). At sea level with 22 psi boost and 3 psi losses: PR ≈ 2.8.",
            'corrected-flow': "Correct the mass flow for reference conditions if inlet conditions differ from standard (85°F, 14.7 psia). At altitude or high ambient temp, corrected flow is higher than actual flow. This is the X-axis value for map plotting.",
            'frame-selection': "With target PR and corrected flow, identify compressor families where this point lands in a good efficiency region. Rule of thumb: inducer diameter ≈ target HP / 8 to HP / 12 mm. For 350hp: roughly 44-29mm inducer, so look at 38-45mm class.",
            'map-evaluation': "Pull candidate maps and plot the operating point. Check that peak power point has surge margin (>15%) and part-throttle points don't choke. If the point lands poorly, iterate on frame/trim selection. This is why it's called estimation — expect to refine."
          }
        }
      }
    ]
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
                        <span style={{ color: branch.color }}>â€¢</span>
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
    warning: 'âš ï¸',
    error: 'âŒ',
    info: 'â„¹ï¸'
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
        setFeedback({ type: 'hint', message: `Not quite. SM = (Flow_op - Flow_surge) / Flow_op Ã— 100. The surge flow at PR=2.0 is about 18 lb/min.` });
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
            <p className="text-sm text-gray-400">SAE J1826 Format â€¢ Interactive Exercises</p>
          </div>
          <button 
            onClick={onClose} 
            className="text-gray-400 hover:text-white text-2xl w-10 h-10 flex items-center justify-center rounded-lg hover:bg-gray-700"
          >
            Ã—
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
                <p className="text-green-300 text-lg font-semibold mb-2">ðŸŽ‰ All challenges completed!</p>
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
    { id: 2, type: 'identify', prompt: 'Identify where efficiency is highest (BSR â‰ˆ 0.7)', target: 'peakEff', completed: false, difficulty: 'easy' },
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
    
    // Peak efficiency at BSR â‰ˆ 0.7
    if (challenge.target === 'peakEff' && x > mapWidth * 0.5 && x < mapWidth * 0.7) {
      setFeedback({ type: 'success', message: 'Correct! Peak turbine efficiency occurs at BSR â‰ˆ 0.7 for radial turbines.' });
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
          mfp: 'MFP = á¹âˆšT / P = 0.15 Ã— âˆš900 / 2.5 = 0.15 Ã— 30 / 2.5 = 1.8',
          lowBsrEff: 'At BSR = 0.5, efficiency drops significantly from peak. Around 65% is typical.'
        };
        setFeedback({ type: 'success', message: `Correct! ${explanations[challenge.target]}` });
        markComplete(challenge.id);
      } else {
        const hints = {
          mfp: 'Remember: MFP = á¹âˆšT / P. Make sure units are consistent (kg/s, K, bar).',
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
            Ã—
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
                <text x={bsrScale(0.7)} y={effScale(80) - 10} textAnchor="middle" fill="#10b981" fontSize="9" fontWeight="bold">Peak Î·</text>
                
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
                <p className="text-green-300 text-lg font-semibold">ðŸŽ‰ All turbine map challenges completed!</p>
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

// Sizing Estimator Component
const SizingEstimator = ({ onClose }) => {
  // Input state
  const [displacement, setDisplacement] = useState(2.0);
  const [targetPower, setTargetPower] = useState(350);
  const [powerRPM, setPowerRPM] = useState(6500);
  const [fuelType, setFuelType] = useState('gasoline');
  const [targetBoost, setTargetBoost] = useState(20);
  const [altitude, setAltitude] = useState(0);
  
  // Results state
  const [results, setResults] = useState(null);
  const [showMath, setShowMath] = useState(false);
  
  // Challenge mode state
  const [showChallenges, setShowChallenges] = useState(false);
  const [currentChallenge, setCurrentChallenge] = useState(null);
  const [challengeCompleted, setChallengeCompleted] = useState([]);
  const [feedback, setFeedback] = useState(null);
  
  // Challenges pool
  const challenges = [
    { id: 1, difficulty: 'easy', prompt: 'Size a turbo for a 2.0L street car making 300hp at 6500 RPM on gasoline, 18 psi boost at sea level.', expected: { power: 300, displacement: 2.0, rpm: 6500, fuel: 'gasoline', boost: 18, alt: 0 }, tolerance: { flow: 5, pr: 0.2 } },
    { id: 2, difficulty: 'easy', prompt: 'What flow rate does a 400hp diesel engine need? Use 22 psi boost.', expected: { power: 400, fuel: 'diesel', boost: 22, alt: 0 }, tolerance: { flow: 4, pr: 0.15 } },
    { id: 3, difficulty: 'medium', prompt: 'A 3.5L V6 targets 450hp at 6000 RPM on gasoline. It will be driven at 5000ft altitude with 20 psi boost. Calculate the corrected flow and PR.', expected: { power: 450, displacement: 3.5, rpm: 6000, fuel: 'gasoline', boost: 20, alt: 5000 }, tolerance: { flow: 5, pr: 0.25 } },
    { id: 4, difficulty: 'medium', prompt: 'Compare: same 2.5L engine at 350hp vs 500hp on gasoline, 24 psi boost. How much more airflow does the higher power need?', expected: { power: 500, displacement: 2.5, fuel: 'gasoline', boost: 24, alt: 0 }, tolerance: { flow: 6, pr: 0.2 } },
    { id: 5, difficulty: 'medium', prompt: 'Size for an E85 build: 2.0L making 400hp at 7000 RPM, 26 psi boost.', expected: { power: 400, displacement: 2.0, rpm: 7000, fuel: 'e85', boost: 26, alt: 0 }, tolerance: { flow: 6, pr: 0.2 } },
    { id: 6, difficulty: 'hard', prompt: 'A 6.7L diesel needs 600hp at 3200 RPM for a heavy-duty truck application. 35 psi boost, operating frequently at 8000ft altitude.', expected: { power: 600, displacement: 6.7, rpm: 3200, fuel: 'diesel', boost: 35, alt: 8000 }, tolerance: { flow: 8, pr: 0.3 } },
    { id: 7, difficulty: 'hard', prompt: 'Performance build: 2.0L on E85 targeting 550hp at 7500 RPM, 32 psi boost, sea level. What frame size range?', expected: { power: 550, displacement: 2.0, rpm: 7500, fuel: 'e85', boost: 32, alt: 0 }, tolerance: { flow: 7, pr: 0.25 } }
  ];
  
  // Fuel-specific parameters
  const fuelParams = {
    gasoline: { bsfc: 0.55, afr: 12.5, stoich: 14.7, label: 'Gasoline' },
    diesel: { bsfc: 0.40, afr: 22.0, stoich: 14.5, label: 'Diesel' },
    e85: { bsfc: 0.70, afr: 9.0, stoich: 9.8, label: 'E85' }
  };
  
  // Altitude pressure lookup (approximate)
  const getAltitudePressure = (alt) => {
    // Pressure drops roughly 0.5 psi per 1000 ft
    return Math.max(14.7 - (alt / 1000) * 0.5, 8.0);
  };
  
  // Calculate sizing
  const calculateSizing = useCallback(() => {
    const fuel = fuelParams[fuelType];
    const pAmbient = getAltitudePressure(altitude);
    
    // Mass flow calculation
    const fuelFlow = targetPower * fuel.bsfc; // lb/hr
    const airFlow = fuelFlow * fuel.afr; // lb/hr
    const massFlow = airFlow / 60; // lb/min
    
    // Pressure ratio calculation (account for losses)
    const pManifold = pAmbient + targetBoost;
    const pCompressorOut = pManifold + 3; // IC + piping losses
    const pCompressorIn = pAmbient - 0.5; // filter restriction
    const pressureRatio = pCompressorOut / pCompressorIn;
    
    // Corrected flow (for non-standard conditions)
    const tInlet = 85 + 460; // °R (assume 85°F inlet)
    const tRef = 545; // °R reference
    const pRef = 14.7;
    const correctedFlow = massFlow * Math.sqrt(tInlet / tRef) / (pCompressorIn / pRef);
    
    // Frame size estimation (inducer diameter in mm)
    const inducerMin = targetPower / 12; // aggressive
    const inducerMax = targetPower / 8;  // conservative
    
    // Determine frame recommendation
    let frameRec = '';
    let frameClass = '';
    const avgInducer = (inducerMin + inducerMax) / 2;
    if (avgInducer < 40) { frameRec = 'GT25 / GTX2860 class'; frameClass = 'small'; }
    else if (avgInducer < 50) { frameRec = 'GT30 / GTX3071 class'; frameClass = 'medium-small'; }
    else if (avgInducer < 58) { frameRec = 'GT35 / GTX3576 class'; frameClass = 'medium'; }
    else if (avgInducer < 68) { frameRec = 'GT37-40 / GTX4088 class'; frameClass = 'medium-large'; }
    else if (avgInducer < 80) { frameRec = 'GT42-45 class'; frameClass = 'large'; }
    else { frameRec = 'GT47+ / Two-stage system'; frameClass = 'very-large'; }
    
    // Warnings
    const warnings = [];
    if (pressureRatio > 3.5) warnings.push('PR > 3.5: Consider two-stage system for efficiency');
    if (pressureRatio > 4.0) warnings.push('PR > 4.0: Single-stage will have poor efficiency');
    if (massFlow > 80) warnings.push('Very high flow: May need parallel twins or large frame');
    if (altitude > 5000 && pressureRatio > 3.0) warnings.push('High altitude + high PR: Compressor will work hard');
    if (fuelType === 'e85' && targetPower > 500) warnings.push('High-power E85: Ensure fuel system can deliver volume');
    
    // Assess operating point quality
    let pointQuality = 'good';
    if (pressureRatio > 3.5 || massFlow > 70) pointQuality = 'marginal';
    if (pressureRatio > 4.0 || massFlow > 90) pointQuality = 'problematic';
    
    setResults({
      massFlow: massFlow.toFixed(1),
      correctedFlow: correctedFlow.toFixed(1),
      pressureRatio: pressureRatio.toFixed(2),
      inducerMin: Math.round(inducerMin),
      inducerMax: Math.round(inducerMax),
      frameRec,
      frameClass,
      warnings,
      pointQuality,
      // For math display
      fuelFlow: fuelFlow.toFixed(1),
      airFlowHr: airFlow.toFixed(0),
      pAmbient: pAmbient.toFixed(1),
      pManifold: pManifold.toFixed(1),
      pCompressorOut: pCompressorOut.toFixed(1),
      pCompressorIn: pCompressorIn.toFixed(1),
      bsfc: fuel.bsfc,
      afr: fuel.afr
    });
  }, [displacement, targetPower, powerRPM, fuelType, targetBoost, altitude]);
  
  // Auto-calculate on input change
  useEffect(() => {
    calculateSizing();
  }, [calculateSizing]);
  
  // Check challenge answer
  const checkChallenge = () => {
    if (!currentChallenge || !results) return;
    
    const expected = currentChallenge.expected;
    const tol = currentChallenge.tolerance;
    
    // Calculate expected results
    const fuel = fuelParams[expected.fuel || fuelType];
    const expFuelFlow = expected.power * fuel.bsfc;
    const expAirFlow = expFuelFlow * fuel.afr / 60;
    const expPAmbient = getAltitudePressure(expected.alt || 0);
    const expPR = (expPAmbient + expected.boost + 3) / (expPAmbient - 0.5);
    
    const flowMatch = Math.abs(parseFloat(results.massFlow) - expAirFlow) < tol.flow;
    const prMatch = Math.abs(parseFloat(results.pressureRatio) - expPR) < tol.pr;
    
    if (flowMatch && prMatch) {
      setFeedback({ type: 'success', message: `Correct! Mass flow ≈ ${expAirFlow.toFixed(1)} lb/min, PR ≈ ${expPR.toFixed(2)}. Your sizing approach is solid.` });
      setChallengeCompleted(prev => [...prev, currentChallenge.id]);
    } else {
      let hint = 'Check your inputs: ';
      if (!flowMatch) hint += `Expected flow around ${expAirFlow.toFixed(0)} lb/min. `;
      if (!prMatch) hint += `Expected PR around ${expPR.toFixed(1)}. `;
      setFeedback({ type: 'hint', message: hint });
    }
  };
  
  const startChallenge = (challenge) => {
    setCurrentChallenge(challenge);
    setFeedback(null);
    // Reset inputs to defaults
    setDisplacement(2.0);
    setTargetPower(350);
    setPowerRPM(6500);
    setFuelType('gasoline');
    setTargetBoost(20);
    setAltitude(0);
  };
  
  // Map visualization scales
  const mapWidth = 280;
  const mapHeight = 200;
  const margin = { top: 20, right: 20, bottom: 35, left: 45 };
  const plotWidth = mapWidth - margin.left - margin.right;
  const plotHeight = mapHeight - margin.top - margin.bottom;
  
  const flowScale = (flow) => margin.left + (flow / 100) * plotWidth;
  const prScale = (pr) => mapHeight - margin.bottom - ((pr - 1) / 3.5) * plotHeight;
  
  const completedCount = challengeCompleted.length;
  
  return (
    <div 
      className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4 overflow-y-auto"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-gray-800 rounded-lg max-w-5xl w-full my-4 flex flex-col max-h-[95vh]">
        {/* Header */}
        <div className="p-4 border-b border-gray-700 flex justify-between items-center sticky top-0 bg-gray-800 rounded-t-lg z-10">
          <div>
            <h2 className="text-xl font-bold text-white">Sizing Estimator</h2>
            <p className="text-sm text-gray-400">From engine specs to frame size estimate</p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowChallenges(!showChallenges)}
              className={`px-3 py-1.5 rounded text-sm font-medium transition-colors ${
                showChallenges ? 'bg-pink-600 text-white' : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              }`}
            >
              Challenges {completedCount > 0 && `(${completedCount}/${challenges.length})`}
            </button>
            <button 
              onClick={onClose} 
              className="text-gray-400 hover:text-white text-2xl w-10 h-10 flex items-center justify-center rounded-lg hover:bg-gray-700"
            >
              ×
            </button>
          </div>
        </div>
        
        {/* Content */}
        <div className="p-4 overflow-y-auto flex-1">
          {showChallenges ? (
            /* Challenge Mode */
            <div className="space-y-4">
              {currentChallenge ? (
                <div className="space-y-4">
                  <div className="bg-gray-700 rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <span className={`px-2 py-0.5 rounded text-xs ${
                        currentChallenge.difficulty === 'easy' ? 'bg-green-600' : 
                        currentChallenge.difficulty === 'medium' ? 'bg-yellow-600' : 'bg-red-600'
                      }`}>
                        {currentChallenge.difficulty}
                      </span>
                      <span className="text-gray-400 text-sm">Challenge {currentChallenge.id}</span>
                    </div>
                    <p className="text-white">{currentChallenge.prompt}</p>
                  </div>
                  
                  {/* Show inputs and results in challenge mode */}
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                    {/* Inputs */}
                    <div className="bg-gray-900 rounded-lg p-4">
                      <h3 className="text-sm font-semibold text-gray-400 mb-3">YOUR INPUTS</h3>
                      <div className="space-y-3">
                        <div>
                          <label className="text-xs text-gray-500">Displacement (L)</label>
                          <input type="number" step="0.1" value={displacement} onChange={e => setDisplacement(parseFloat(e.target.value) || 0)}
                            className="w-full bg-gray-800 rounded px-3 py-2 text-white mt-1" />
                        </div>
                        <div>
                          <label className="text-xs text-gray-500">Target Power (hp)</label>
                          <input type="number" value={targetPower} onChange={e => setTargetPower(parseInt(e.target.value) || 0)}
                            className="w-full bg-gray-800 rounded px-3 py-2 text-white mt-1" />
                        </div>
                        <div>
                          <label className="text-xs text-gray-500">Fuel Type</label>
                          <select value={fuelType} onChange={e => setFuelType(e.target.value)}
                            className="w-full bg-gray-800 rounded px-3 py-2 text-white mt-1">
                            <option value="gasoline">Gasoline</option>
                            <option value="diesel">Diesel</option>
                            <option value="e85">E85</option>
                          </select>
                        </div>
                        <div>
                          <label className="text-xs text-gray-500">Target Boost (psi)</label>
                          <input type="number" value={targetBoost} onChange={e => setTargetBoost(parseInt(e.target.value) || 0)}
                            className="w-full bg-gray-800 rounded px-3 py-2 text-white mt-1" />
                        </div>
                        <div>
                          <label className="text-xs text-gray-500">Altitude (ft)</label>
                          <input type="number" value={altitude} onChange={e => setAltitude(parseInt(e.target.value) || 0)}
                            className="w-full bg-gray-800 rounded px-3 py-2 text-white mt-1" />
                        </div>
                      </div>
                    </div>
                    
                    {/* Results */}
                    <div className="bg-gray-900 rounded-lg p-4">
                      <h3 className="text-sm font-semibold text-gray-400 mb-3">CALCULATED RESULTS</h3>
                      {results && (
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between"><span className="text-gray-400">Mass Flow:</span><span className="text-white font-mono">{results.massFlow} lb/min</span></div>
                          <div className="flex justify-between"><span className="text-gray-400">Pressure Ratio:</span><span className="text-white font-mono">{results.pressureRatio}</span></div>
                          {altitude > 0 && <div className="flex justify-between"><span className="text-gray-400">Corrected Flow:</span><span className="text-white font-mono">{results.correctedFlow} lb/min</span></div>}
                          <div className="flex justify-between"><span className="text-gray-400">Inducer Range:</span><span className="text-white font-mono">{results.inducerMin}-{results.inducerMax}mm</span></div>
                          <div className="pt-2 border-t border-gray-700">
                            <span className="text-gray-400">Frame:</span>
                            <span className="text-pink-400 ml-2">{results.frameRec}</span>
                          </div>
                        </div>
                      )}
                    </div>
                    
                    {/* Map */}
                    <div className="bg-gray-900 rounded-lg p-4">
                      <h3 className="text-sm font-semibold text-gray-400 mb-3">OPERATING POINT</h3>
                      <svg width={mapWidth} height={mapHeight} className="w-full">
                        {/* Grid */}
                        {[1.5, 2.0, 2.5, 3.0, 3.5, 4.0].map(pr => (
                          <g key={pr}>
                            <line x1={margin.left} y1={prScale(pr)} x2={mapWidth - margin.right} y2={prScale(pr)} stroke="#374151" strokeWidth="1" />
                            <text x={margin.left - 5} y={prScale(pr)} textAnchor="end" fill="#6b7280" fontSize="9" dominantBaseline="middle">{pr}</text>
                          </g>
                        ))}
                        {[20, 40, 60, 80].map(flow => (
                          <g key={flow}>
                            <line x1={flowScale(flow)} y1={margin.top} x2={flowScale(flow)} y2={mapHeight - margin.bottom} stroke="#374151" strokeWidth="1" />
                            <text x={flowScale(flow)} y={mapHeight - margin.bottom + 12} textAnchor="middle" fill="#6b7280" fontSize="9">{flow}</text>
                          </g>
                        ))}
                        
                        {/* Generic efficiency region */}
                        <ellipse cx={flowScale(45)} cy={prScale(2.2)} rx={plotWidth * 0.35} ry={plotHeight * 0.35} fill="#10b981" opacity="0.15" />
                        <ellipse cx={flowScale(45)} cy={prScale(2.2)} rx={plotWidth * 0.25} ry={plotHeight * 0.25} fill="#10b981" opacity="0.15" />
                        
                        {/* Surge line indication */}
                        <path d={`M ${flowScale(8)} ${prScale(1.2)} Q ${flowScale(15)} ${prScale(2.0)}, ${flowScale(25)} ${prScale(3.0)} L ${flowScale(35)} ${prScale(4.5)}`} 
                          fill="none" stroke="#ef4444" strokeWidth="2" strokeDasharray="4,4" />
                        
                        {/* Operating point */}
                        {results && (
                          <g>
                            <circle 
                              cx={flowScale(parseFloat(results.massFlow))} 
                              cy={prScale(parseFloat(results.pressureRatio))}
                              r="8"
                              fill={results.pointQuality === 'good' ? '#10b981' : results.pointQuality === 'marginal' ? '#f59e0b' : '#ef4444'}
                              stroke="#fff"
                              strokeWidth="2"
                            />
                          </g>
                        )}
                        
                        {/* Labels */}
                        <text x={mapWidth / 2} y={mapHeight - 3} textAnchor="middle" fill="#9ca3af" fontSize="10">Flow (lb/min)</text>
                        <text x={12} y={mapHeight / 2} textAnchor="middle" fill="#9ca3af" fontSize="10" transform={`rotate(-90, 12, ${mapHeight / 2})`}>PR</text>
                      </svg>
                    </div>
                  </div>
                  
                  {/* Submit / Feedback */}
                  <div className="flex items-center gap-4">
                    <button onClick={checkChallenge} className="px-4 py-2 bg-pink-600 hover:bg-pink-500 rounded text-white font-medium">
                      Check Answer
                    </button>
                    <button onClick={() => { setCurrentChallenge(null); setFeedback(null); }} className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded text-gray-300">
                      Back to Challenges
                    </button>
                  </div>
                  
                  {feedback && (
                    <div className={`p-3 rounded-lg ${feedback.type === 'success' ? 'bg-green-900/50 border border-green-600' : 'bg-yellow-900/50 border border-yellow-600'}`}>
                      <p className={feedback.type === 'success' ? 'text-green-300' : 'text-yellow-300'}>{feedback.message}</p>
                    </div>
                  )}
                </div>
              ) : (
                /* Challenge list */
                <div className="space-y-3">
                  <p className="text-gray-400 text-sm">Practice sizing calculations with these scenarios:</p>
                  {challenges.map(c => (
                    <button
                      key={c.id}
                      onClick={() => startChallenge(c)}
                      className={`w-full text-left p-3 rounded-lg border transition-colors ${
                        challengeCompleted.includes(c.id) 
                          ? 'bg-green-900/20 border-green-600' 
                          : 'bg-gray-700 border-gray-600 hover:border-pink-500'
                      }`}
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <span className={`px-2 py-0.5 rounded text-xs ${
                          c.difficulty === 'easy' ? 'bg-green-600' : c.difficulty === 'medium' ? 'bg-yellow-600' : 'bg-red-600'
                        }`}>
                          {c.difficulty}
                        </span>
                        {challengeCompleted.includes(c.id) && <span className="text-green-400">✓</span>}
                      </div>
                      <p className="text-sm text-gray-300">{c.prompt}</p>
                    </button>
                  ))}
                </div>
              )}
            </div>
          ) : (
            /* Normal calculator mode */
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Inputs Panel */}
              <div className="bg-gray-900 rounded-lg p-4">
                <h3 className="text-sm font-semibold text-pink-400 uppercase tracking-wide mb-4">Engine Specifications</h3>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm text-gray-400">Displacement</label>
                    <div className="flex items-center gap-2 mt-1">
                      <input type="number" step="0.1" min="0.5" max="15" value={displacement} 
                        onChange={e => setDisplacement(parseFloat(e.target.value) || 0)}
                        className="flex-1 bg-gray-800 rounded px-3 py-2 text-white" />
                      <span className="text-gray-500 text-sm">L</span>
                    </div>
                  </div>
                  
                  <div>
                    <label className="text-sm text-gray-400">Target Power</label>
                    <div className="flex items-center gap-2 mt-1">
                      <input type="number" min="50" max="2000" value={targetPower}
                        onChange={e => setTargetPower(parseInt(e.target.value) || 0)}
                        className="flex-1 bg-gray-800 rounded px-3 py-2 text-white" />
                      <span className="text-gray-500 text-sm">hp</span>
                    </div>
                  </div>
                  
                  <div>
                    <label className="text-sm text-gray-400">Power RPM</label>
                    <input type="number" min="2000" max="10000" value={powerRPM}
                      onChange={e => setPowerRPM(parseInt(e.target.value) || 0)}
                      className="w-full bg-gray-800 rounded px-3 py-2 text-white mt-1" />
                  </div>
                  
                  <div>
                    <label className="text-sm text-gray-400">Fuel Type</label>
                    <select value={fuelType} onChange={e => setFuelType(e.target.value)}
                      className="w-full bg-gray-800 rounded px-3 py-2 text-white mt-1">
                      <option value="gasoline">Gasoline (BSFC ~0.55, AFR ~12.5)</option>
                      <option value="diesel">Diesel (BSFC ~0.40, AFR ~22)</option>
                      <option value="e85">E85 (BSFC ~0.70, AFR ~9.0)</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="text-sm text-gray-400">Target Boost</label>
                    <div className="flex items-center gap-2 mt-1">
                      <input type="number" min="5" max="50" value={targetBoost}
                        onChange={e => setTargetBoost(parseInt(e.target.value) || 0)}
                        className="flex-1 bg-gray-800 rounded px-3 py-2 text-white" />
                      <span className="text-gray-500 text-sm">psi</span>
                    </div>
                  </div>
                  
                  <div>
                    <label className="text-sm text-gray-400">Altitude (optional)</label>
                    <div className="flex items-center gap-2 mt-1">
                      <input type="number" min="0" max="12000" value={altitude}
                        onChange={e => setAltitude(parseInt(e.target.value) || 0)}
                        className="flex-1 bg-gray-800 rounded px-3 py-2 text-white" />
                      <span className="text-gray-500 text-sm">ft</span>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Results Panel */}
              <div className="space-y-4">
                <div className="bg-gray-900 rounded-lg p-4">
                  <h3 className="text-sm font-semibold text-pink-400 uppercase tracking-wide mb-4">Calculated Results</h3>
                  {results && (
                    <div className="space-y-3">
                      <div className="grid grid-cols-2 gap-3">
                        <div className="bg-gray-800 rounded p-3">
                          <p className="text-xs text-gray-500 uppercase">Mass Flow</p>
                          <p className="text-xl font-bold text-white">{results.massFlow} <span className="text-sm font-normal text-gray-400">lb/min</span></p>
                        </div>
                        <div className="bg-gray-800 rounded p-3">
                          <p className="text-xs text-gray-500 uppercase">Pressure Ratio</p>
                          <p className="text-xl font-bold text-white">{results.pressureRatio}</p>
                        </div>
                      </div>
                      
                      {altitude > 0 && (
                        <div className="bg-gray-800 rounded p-3">
                          <p className="text-xs text-gray-500 uppercase">Corrected Flow (at {altitude}ft)</p>
                          <p className="text-lg font-bold text-white">{results.correctedFlow} <span className="text-sm font-normal text-gray-400">lb/min</span></p>
                        </div>
                      )}
                      
                      <div className="bg-gray-800 rounded p-3">
                        <p className="text-xs text-gray-500 uppercase">Inducer Diameter Range</p>
                        <p className="text-lg font-bold text-white">{results.inducerMin} - {results.inducerMax} <span className="text-sm font-normal text-gray-400">mm</span></p>
                      </div>
                      
                      <div className="bg-pink-900/30 border border-pink-600 rounded p-3">
                        <p className="text-xs text-pink-400 uppercase">Recommended Frame</p>
                        <p className="text-lg font-semibold text-white">{results.frameRec}</p>
                      </div>
                      
                      {results.warnings.length > 0 && (
                        <div className="bg-amber-900/30 border border-amber-600 rounded p-3">
                          <p className="text-xs text-amber-400 uppercase mb-1">Warnings</p>
                          {results.warnings.map((w, i) => (
                            <p key={i} className="text-sm text-amber-200">⚠ {w}</p>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
                
                {/* Show Math Toggle */}
                <button
                  onClick={() => setShowMath(!showMath)}
                  className="w-full text-left bg-gray-900 rounded-lg p-3 text-sm text-gray-400 hover:text-white transition-colors"
                >
                  {showMath ? '▼' : '▶'} Show calculation details
                </button>
                
                {showMath && results && (
                  <div className="bg-gray-900 rounded-lg p-4 text-sm font-mono space-y-2">
                    <p className="text-gray-500"># Fuel flow</p>
                    <p className="text-green-400">fuel = {targetPower} hp × {results.bsfc} = {results.fuelFlow} lb/hr</p>
                    <p className="text-gray-500"># Air flow</p>
                    <p className="text-green-400">air = {results.fuelFlow} × {results.afr} = {results.airFlowHr} lb/hr</p>
                    <p className="text-green-400">air = {results.airFlowHr} / 60 = {results.massFlow} lb/min</p>
                    <p className="text-gray-500"># Pressure ratio</p>
                    <p className="text-green-400">PR = ({results.pCompressorOut}) / ({results.pCompressorIn})</p>
                    <p className="text-green-400">PR = {results.pressureRatio}</p>
                    <p className="text-gray-500"># Frame size (rule of thumb)</p>
                    <p className="text-green-400">inducer = {targetPower}/8 to {targetPower}/12</p>
                    <p className="text-green-400">inducer = {results.inducerMin} to {results.inducerMax} mm</p>
                  </div>
                )}
              </div>
              
              {/* Map Visualization */}
              <div className="bg-gray-900 rounded-lg p-4">
                <h3 className="text-sm font-semibold text-pink-400 uppercase tracking-wide mb-4">Operating Point (Generic Map)</h3>
                <svg width={mapWidth} height={mapHeight} className="w-full">
                  {/* Grid */}
                  {[1.5, 2.0, 2.5, 3.0, 3.5, 4.0].map(pr => (
                    <g key={pr}>
                      <line x1={margin.left} y1={prScale(pr)} x2={mapWidth - margin.right} y2={prScale(pr)} stroke="#374151" strokeWidth="1" />
                      <text x={margin.left - 5} y={prScale(pr)} textAnchor="end" fill="#6b7280" fontSize="9" dominantBaseline="middle">{pr}</text>
                    </g>
                  ))}
                  {[20, 40, 60, 80].map(flow => (
                    <g key={flow}>
                      <line x1={flowScale(flow)} y1={margin.top} x2={flowScale(flow)} y2={mapHeight - margin.bottom} stroke="#374151" strokeWidth="1" />
                      <text x={flowScale(flow)} y={mapHeight - margin.bottom + 12} textAnchor="middle" fill="#6b7280" fontSize="9">{flow}</text>
                    </g>
                  ))}
                  
                  {/* Generic efficiency region */}
                  <ellipse cx={flowScale(45)} cy={prScale(2.2)} rx={plotWidth * 0.4} ry={plotHeight * 0.4} fill="#10b981" opacity="0.1" />
                  <ellipse cx={flowScale(45)} cy={prScale(2.2)} rx={plotWidth * 0.3} ry={plotHeight * 0.3} fill="#10b981" opacity="0.1" />
                  <ellipse cx={flowScale(45)} cy={prScale(2.2)} rx={plotWidth * 0.2} ry={plotHeight * 0.2} fill="#10b981" opacity="0.15" />
                  <text x={flowScale(45)} y={prScale(2.2)} textAnchor="middle" fill="#10b981" fontSize="9" dominantBaseline="middle">Peak η</text>
                  
                  {/* Surge line indication */}
                  <path d={`M ${flowScale(8)} ${prScale(1.2)} Q ${flowScale(15)} ${prScale(2.0)}, ${flowScale(25)} ${prScale(3.0)} L ${flowScale(35)} ${prScale(4.5)}`} 
                    fill="none" stroke="#ef4444" strokeWidth="2" />
                  <text x={flowScale(18)} y={prScale(1.8)} fill="#ef4444" fontSize="8">SURGE</text>
                  
                  {/* Choke region */}
                  <rect x={flowScale(75)} y={margin.top} width={mapWidth - margin.right - flowScale(75)} height={plotHeight} fill="#3b82f6" opacity="0.1" />
                  <text x={flowScale(85)} y={prScale(3.5)} fill="#3b82f6" fontSize="8">CHOKE</text>
                  
                  {/* Operating point */}
                  {results && (
                    <g>
                      <circle 
                        cx={flowScale(Math.min(parseFloat(results.massFlow), 95))} 
                        cy={prScale(Math.min(parseFloat(results.pressureRatio), 4.4))}
                        r="10"
                        fill={results.pointQuality === 'good' ? '#10b981' : results.pointQuality === 'marginal' ? '#f59e0b' : '#ef4444'}
                        stroke="#fff"
                        strokeWidth="2"
                      />
                      <text 
                        x={flowScale(Math.min(parseFloat(results.massFlow), 95)) + 14} 
                        y={prScale(Math.min(parseFloat(results.pressureRatio), 4.4))}
                        fill="#fff"
                        fontSize="9"
                        dominantBaseline="middle"
                      >
                        Your point
                      </text>
                    </g>
                  )}
                  
                  {/* Labels */}
                  <text x={mapWidth / 2} y={mapHeight - 3} textAnchor="middle" fill="#9ca3af" fontSize="10">Corrected Mass Flow (lb/min)</text>
                  <text x={12} y={mapHeight / 2} textAnchor="middle" fill="#9ca3af" fontSize="10" transform={`rotate(-90, 12, ${mapHeight / 2})`}>Pressure Ratio</text>
                </svg>
                
                {/* Legend */}
                <div className="mt-4 grid grid-cols-3 gap-2 text-xs">
                  <div className="flex items-center gap-1">
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                    <span className="text-gray-400">Good</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <div className="w-3 h-3 rounded-full bg-amber-500"></div>
                    <span className="text-gray-400">Marginal</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <span className="text-gray-400">Problematic</span>
                  </div>
                </div>
                
                <p className="mt-3 text-xs text-gray-500 italic">
                  This is a generic map for visualization. Actual compressor maps vary by manufacturer and model.
                </p>
              </div>
            </div>
          )}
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
            <span className="text-gray-300">Data Flow â€” trace how things move</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded bg-green-600" />
            <span className="text-gray-300">Concept Map â€” understand relationships</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded bg-amber-600" />
            <span className="text-gray-300">Fault Tree â€” diagnose problems</span>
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
  const hasMapTrainer = category.id === 'compressor' || category.id === 'turbine';
  const hasSizingEstimator = category.id === 'matching';
  
  return (
    <div className="max-w-4xl mx-auto">
      <button onClick={onBack} className="flex items-center gap-2 text-gray-400 hover:text-white mb-6 transition-colors">
        <span>â†</span> Back to Dashboard
      </button>
      
      <div className="mb-6 flex justify-between items-start">
        <div>
          <h2 className="text-2xl font-bold text-white mb-1">{category.title}</h2>
          <p className="text-gray-400">{category.description}</p>
        </div>
        {hasMapTrainer && (
          <button
            onClick={() => onOpenTrainer(category.id)}
            className="px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 rounded-lg text-white font-medium flex items-center gap-2 transition-all"
          >
            <span>ðŸ“Š</span>
            Map Trainer
          </button>
        )}
        {hasSizingEstimator && (
          <button
            onClick={() => onOpenTrainer('sizing')}
            className="px-4 py-2 bg-gradient-to-r from-pink-600 to-rose-600 hover:from-pink-500 hover:to-rose-500 rounded-lg text-white font-medium flex items-center gap-2 transition-all"
          >
            <span>🔧</span>
            Sizing Estimator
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
                    <span className="text-green-400 text-lg">âœ“</span>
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
        <span>â†</span> Back to {category.title}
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
            <span className="text-green-400">âœ“</span>
            <span className="text-sm text-green-300">Completed â€” Reference Mode</span>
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
              <span className="text-amber-500 mt-0.5">âš </span>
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
            âœ“ Complete &amp; Freeze as Reference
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
        <button onClick={onClose} className="text-gray-400 hover:text-white">âœ•</button>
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
      
      {activeTrainer === 'sizing' && (
        <SizingEstimator onClose={() => setActiveTrainer(null)} />
      )}
    </div>
  );
}
