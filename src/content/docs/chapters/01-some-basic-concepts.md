---
title: "Chapter 01 · Some Basic Concepts of Chemistry"
description: "Complete original notes, formulas, traps, 7 verified diagrams, and self-check strategy guides for all 6 patterns of Chapter 1 (82/82 items verified)."
sidebar:
  order: 1
---

<span class="status-pill status-complete">Status: Complete</span> &nbsp; **82 / 82 items verified** (`73` Must-Do PYQs + `9` 99%ile Boosters · Patterns 1–6 · `0` disputed · `0` missing keys).

> **Copyright Note:** This page publishes only original notes, formulas, traps, and diagrams. Questions are referenced strictly by ID (`Ch01-Q01`–`Ch01-Q73`, `Ch01-B01`–`Ch01-B09`); full prompts, options, and worked solutions live locally in the gitignored `private/ch01_complete_solutions_all82.md`.

## Complete Concept Map (All 6 Patterns)

![Complete Chapter 1 concept map covering all 6 patterns: measurement/SF, mole hub, empirical/molecular formulas, stoichiometry/LR/yield, concentration terms, and volumetric analysis](../../../assets/diagrams/ch01-concept-map.png)

*All six Chapter 1 patterns route through either **moles** ($n$) or **equivalents** ($n_f \cdot n$). Jump straight to any pattern from the right-hand outline.*

---

## Pattern 1 · Measurement, Significant Figures & Atomic Postulates

*Referenced IDs: `Ch01-Q01`, `Ch01-Q02`, `Ch01-Q03`, `Ch01-Q04`, `Ch01-B01` (5 items)*

### Core Theory & Notes

1. **Mass vs. Weight & Core Quantities** (`Ch01-Q01`):
   - **Mass** is the quantity of matter ($\mathrm{kg}$, invariant); **weight** is gravitational force ($W = mg$, $\mathrm{N}$, depends on $g$).
   - **Volume** is 3D space occupied ($1\ \mathrm{L} = 1\ \mathrm{dm^3} = 1000\ \mathrm{cm^3} = 1000\ \mathrm{mL}$).
   - **Kelvin scale** starts at absolute zero ($0\ \mathrm{K} = -273.15\ ^\circ\mathrm{C}$), so negative equilibrium Kelvin temperatures do not exist (Celsius allows negative values).
   - **Precision** = repeatability (closeness among repeated measurements); **Accuracy** = closeness to the true value.

2. **Classical Dalton Postulates vs. Modern Theory** (`Ch01-Q02`):
   - Dalton (1808) proposed: indivisible atoms, identical mass/properties for all atoms of an element, different masses for different elements, fixed whole-number ratios in compounds, and reorganisation of atoms in reactions.
   - Subatomic particles and isotopes later revised the first two — always verify whether a question asks about *Dalton's actual postulates* or *modern physics*.

3. **Significant Figures (SF)** (`Ch01-Q03`, `Ch01-Q04`, `Ch01-B01`):
   - Non-zero digits and captive zeros are always significant.
   - **Leading zeros** are never significant (placeholders only).
   - **Trailing zeros after a decimal point** are always significant.
   - Scientific notation check: $0.03080 = 3.080 \times 10^{-2} \Rightarrow 4\text{ SF}$.
   - **Multiplication / division:** keep the **fewest SF**. **Addition / subtraction:** keep the **fewest decimal places**.

<div class="note-box">

**Pattern 1 Traps:** Swapped *mass*/*weight* wording (`Q01`) · Judging Dalton by modern atomic theory (`Q02`) · Counting leading zeros or dropping trailing zeros after a decimal (`Q03`, `B01`) · Using decimal-place rounding on multiplication/division (`Q04`).

</div>

---

## Pattern 2 · Mole Concept, Avogadro Constant & Molar Volume

*Referenced IDs: `Ch01-Q05`–`Ch01-Q12`, `Ch01-B02`, `Ch01-B03` (10 items)*

### Core Theory & Notes

$$n = \frac{m}{M} = \frac{N}{N_A} = \frac{V_{\text{gas, STP}}}{V_m} = M_{\text{conc}} \cdot V_{\text{sol}}(\mathrm{L})$$

- **Atomicity & electron counts** (`Q05`, `Q10`, `B02`): Total atoms $= n \cdot a \cdot N_A$; neutral-molecule electrons $= n \cdot (\sum Z) \cdot N_A$.
- **Equal-mass ranking** (`Q07`): At fixed mass $m$, $N \propto 1/M$ — the lightest element (lowest molar mass) contains the most atoms.
- **Conservation of moles on removal** (`Q08`): $n_{\text{initial}} = n_{\text{left}} + n_{\text{removed}}$; convert particles to moles first and track $\mathrm{g} \leftrightarrow \mathrm{mg}$ ($\times 10^3$).
- **STP molar volume switch** (`Q05`, `Q06`, `Q10`, `Q11`): Classic STP ($0\ ^\circ\mathrm{C}, 1\ \mathrm{atm}$) uses $V_m = 22.414\ \mathrm{L\ mol^{-1}}$; IUPAC STP ($0\ ^\circ\mathrm{C}, 1\ \mathrm{bar}$) uses $22.71\ \mathrm{L\ mol^{-1}}$. Always check the prompt or options.
- **Geometry, density & aliquot scaling** (`Q09`, `Q12`): For thin uniform coatings, $V = A \cdot h = m/d$ with $1\ \mathrm{m^2} = 10^4\ \mathrm{cm^2}$ and $1\ \mathrm{cm} = 10^{-2}\ \mathrm{m}$. For aliquots, scale mass by $V_{\text{added}}/V_{\text{stock}}$ before dividing by density and area.
- **Single-molecule mass** (`B03`): $m_1 = M / N_A$ (in $\mathrm{g}$ when $M$ is in $\mathrm{g\ mol^{-1}}$).

![Atomicity scaling bar chart showing atoms per molecule for H2, CO2, SO2, H2O, CH4, H2SO4, C6H12, and C12H22O11](../../../assets/diagrams/ch01-atomicity-scaling.png)

![Cross-section schematic of a fatty acid monolayer on a circular water surface showing polar heads, hydrophobic tails, radius r, and thickness h = V/A](../../../assets/diagrams/ch01-monolayer-concept.png)

![RDKit 2D structures with explicit hydrogens for cyclohexane, sulfuric acid, methane, sulfur dioxide, carbon dioxide, and water, with lone-pair and VSEPR angle notes](../../../assets/diagrams/ch01-molecular-structures.png)

<div class="note-box">

**Pattern 2 Traps:** Reporting *molecules* instead of *atoms* (`Q05`, `B02`) · Ignoring internal consistency $N = n \cdot N_A$ in paired options (`Q06`) · Using $22.4$ when $22.7$ is stated (`Q11`) · Subtracting instead of adding removed moles (`Q08`) · Writing $1\ \mathrm{m^2} = 10^2\ \mathrm{cm^2}$ instead of $10^4\ \mathrm{cm^2}$ (`Q09`) · Forgetting aliquot fraction or $\mathrm{cm} \to \mathrm{m}$ (`Q12`) · Exponent slip to $10^{-24}$ instead of $10^{-23}$ (`B03`).

</div>

---

## Pattern 3 · Percentage Composition, Empirical & Molecular Formula

*Referenced IDs: `Ch01-Q13`–`Ch01-Q22`, `Ch01-B04` (11 items)*

### Core Theory & Notes

1. **Empirical Formula (EF) → Molecular Formula (MF)** (`Q15`, `Q16`, `Q20`, `B04`):
   - Step 1: If percentages do not sum to $100\%$, assign the remainder to **oxygen** (`Q15`).
   - Step 2: Divide each element's mass (or $\%$) by its atomic mass $A_r$ to obtain mole ratios.
   - Step 3: Divide every mole ratio by the smallest ratio; if fractional (e.g., $1.5$), multiply all entries by the smallest integer ($2$) (`Q15`).
   - Step 4: Find $n = M / M_{\text{EF}}$ and write $\text{MF} = (\text{EF})_n$ (`Q16`, `B04`).
   - **Data-matching check** (`Q20`): Two distinct molecules share the same mass percentage composition whenever they share the same empirical formula (e.g., $\ce{CH3COOH}$ and $\ce{HCHO}$ both reduce to $\ce{CH2O}$).

2. **Mass Percentage from a Known Structure** (`Q14`):
   - Count every atom carefully from the skeletal drawing — for **Thyroxine ($\mathrm{T_4}$)**, the verified connectivity gives $\ce{C15H11I4NO4}$ ($M = 777\ \mathrm{g\ mol^{-1}}$, four iodine atoms).
   - $$\%\text{I} = \frac{4 \times 127}{777} \times 100 \approx 65.4\%$$

3. **Hydrocarbon Combustion & Eudiometry** (`Q13`, `Q19`, `Q21`):
   - General balanced combustion for $\ce{C_xH_yO_z}$:
     $$\ce{C_xH_yO_z + \left(x + \frac{y}{4} - \frac{z}{2}\right) O2 -> x CO2 + \frac{y}{2} H2O}$$
   - In **eudiometry** cooled to room/standard temperature (`Q13`): water condenses to liquid (negligible volume), so the residual gas is $\ce{CO2 + excess\ O2}$. Passing through **aqueous $\ce{KOH}$** selectively absorbs **$\ce{CO2}$**:
     $$V_{\ce{CO2}} = V_{\text{after cooling}} - V_{\text{after KOH}}, \qquad V_{\ce{O2, used}} = V_{\ce{O2, initial}} - V_{\text{after KOH}}$$
   - For a **saturated acyclic** organic compound (`Q21`), check the degree of unsaturation ($\mathrm{DoU} = 0$, i.e., $y = 2x + 2$) to double the empirical formula when needed.

4. **Determining Molar Mass & Formula of Salts/Chlorides** (`Q17`, `Q18`, `Q22`):
   - **Metal carbonate decomposition** (`Q17`): $\ce{M2CO3 + 2HCl -> 2MCl + H2O + CO2}$ gives a $1:1$ mole ratio between carbonate and $\ce{CO2}$, so $M = m / n_{\ce{CO2}}$.
   - **Vapour volume to molar mass** (`Q18`): At STP ($22.4\ \mathrm{L\ mol^{-1}}$), $M = m \cdot (22400 / V_{\mathrm{mL}})$. Multiply $M$ by the mass fraction of chlorine and divide by $35.5$ to obtain the integer subscript in $\ce{MCl_x}$.
   - **Simultaneous mass equations** (`Q22`): From two compounds of elements A and B (e.g., $\ce{AB2}$ and $\ce{A2B2}$), compute each molar mass ($m/n$) and solve the $2 \times 2$ linear system for $M_A$ and $M_B$.

![RDKit 2D structures for Thyroxine (C15H11I4NO4), Aniline, Acetanilide, Phenol, 2,4,6-Tribromophenol, and Benzoyl chloride](../../../assets/diagrams/ch01-thyroxine-rdkit.png)

*RDKit skeletal redraws of key organic molecules in Patterns 3 & 4 — including **Thyroxine ($\mathrm{T_4}$)** from `Ch01-Q14` (which appears as a raster image in the source PDF).*

### Collapsible Self-Check Guides (Pattern 3)

<details>
<summary>Ch01-Q13 & Q19 · Eudiometry & Combustion Unknowns</summary>

For `Q13`, compute $V_{\ce{CO2}}$ from the $\ce{KOH}$ drop ($x = V_{\ce{CO2}}/V_{\text{HC}}$) and $V_{\ce{O2, used}} = V_{\ce{O2, init}} - V_{\text{left}}$ to solve $x + y/4$. For `Q19`, find $y$ directly from $\ce{H2O}$ equivalents ($y/2$), then subtract $y/4$ from total $\ce{O2}$ equivalents to get $x$.
</details>

<details>
<summary>Ch01-Q14 · Thyroxine Structure Counting Strategy</summary>

Trace both benzene rings ($6 + 6 = 12$ C), the side chain ($\ce{-CH2-CH(NH2)-COOH} \Rightarrow 3$ C), four iodine substituents, one phenolic $\ce{-OH}$, one ether bridge $\ce{-O-}$, and one $\ce{-COOH}$ to confirm $\ce{C15H11I4NO4}$ ($M = 777$).
</details>

<details>
<summary>Ch01-Q15, Q16, Q20, Q21, B04 · Empirical / Molecular Formula Checks</summary>

Always calculate missing oxygen `%` first (`Q15`), remember integer scaling when a mole ratio lands near `1.5` (`Q15`), verify `EF` matches *multiple* candidates if they share identical mass ratios (`Q20`), and enforce $\mathrm{DoU} = 0$ for saturated acyclic species (`Q21`).
</details>

<details>
<summary>Ch01-Q17, Q18, Q22 · Molar Mass & Simultaneous Equations</summary>

Check stoichiometry ($1\ \ce{M2CO3} : 1\ \ce{CO2}$ in `Q17`), convert STP vapour mass to molar mass before multiplying by `% Cl` (`Q18`), and convert $\mathrm{kg}$ to $\mathrm{g}$ only if options require it — watch units carefully in `Q22` ($\mathrm{kg\ mol^{-1}}$).
</details>

<div class="note-box">

**Pattern 3 Traps:** Forgetting "rest is O" (`Q15`) · Stopping at `1 : 1.5` instead of scaling to whole numbers (`Q15`) · Missing a hydrogen or carbon on the Thyroxine aromatic rings (`Q14`) · Using total residual gas instead of the $\ce{KOH}$ *decrease* for $\ce{CO2}$ (`Q13`) · Confusing *empirical formula mass* with $\times 10^{-1}$ formatting (`Q15`) · Forgetting to double $\ce{CH3O}$ to saturated acyclic $\ce{C2H6O2}$ (`Q21`).

</div>

---

## Pattern 4 · Stoichiometry, Limiting Reagent, Yield & Gas Volumes

*Referenced IDs: `Ch01-Q23`–`Ch01-Q43`, `Ch01-B05`, `Ch01-B06` (23 items)*

### Core Theory & Notes

![Stoichiometry, limiting reagent, and sequential yield decision workflow](../../../assets/diagrams/ch01-stoichiometry-workflow.png)

1. **Limiting Reagent (LR) & Excess Remaining** (`Q25`, `Q27`, `Q28`, `Q29`, `Q32`, `Q39`, `B06`):
   - Compute extent $\xi_i = n_i / \nu_i$ for every reactant; the **smallest $\xi$** defines the **limiting reagent**.
   - Product formed: $n_p = \nu_p \cdot \xi_{\text{LR}}$.
   - Excess reactant remaining: $n_{\text{left}} = n_e - \nu_e \cdot \xi_{\text{LR}}$.
   - Watch **compound molar mass traps** (`Q27`: for $\ce{A + 2B -> AB2}$, $M_{\ce{AB2}} = M_A + 2M_B$, never $M_A + M_B$!).

2. **Thermal Decomposition & Impure Samples** (`Q23`, `Q30`, `Q35`, `B05`):
   - **Silver carbonate** decomposes completely to **metallic silver** (because $\ce{Ag2O}$ is unstable at high temperature):
     $$\ce{Ag2CO3(s) -> 2Ag(s) + CO2(g) + \frac{1}{2}O2(g)}$$
   - **Impurity scaling** (`Q30`): multiply sample mass by purity fraction *before* computing moles of $\ce{CaCO3} \to \ce{CaO}$.
   - **Carbonate mixtures** (`Q35`): set $m(\ce{CaCO3}) = x$, $m(\ce{MgCO3}) = m_{\text{tot}} - x$, and equate total oxide residue mass $\frac{56}{100}x + \frac{40}{84}(m_{\text{tot}} - x) = m_{\text{residue}}$.
   - **Equimolar mixtures** (`Q40`): assign equal moles $a$ to both components: $a(M_1 + M_2) = m_{\text{tot}}$.

3. **Percentage Yield & Sequential Reactions** (`Q26`, `Q37`, `Q42`):
   - Single-step yield: $\%\text{yield} = \dfrac{m_{\text{actual}}}{m_{\text{theoretical}}} \times 100$.
   - Multi-step overall yield (`Q37`): multiply decimal yields together ($\text{Overall} = y_1 \cdot y_2 \cdot \dots$).
   - **Image-verified schemes:**
     - `Ch01-Q37`: $\ce{C6H6 ->[Oleum][I] C6H5SO3H ->[NaOH(excess), H+][II] C6H5OH}$ ($0.60 \times 0.50 = 30\%$).
     - `Ch01-Q42`: $\ce{PhCOCl + Ph2NH -> PhCONPh2}$ (verify LR between benzoyl chloride $M = 140.5$ and diphenylamine $M = 169$ before calculating theoretical amide mass with $M = 273$).

4. **Gas-Phase Stoichiometry, Total Pressure & Back-Titration** (`Q24`, `Q31`, `Q34`, `Q38`, `Q39`):
   - At constant $T$ and $P$, Gay-Lussac's law makes **volume ratios equal mole ratios** (`Q38`).
   - At constant $T$ and $V$, **partial pressure ratios equal mole ratios** (`Q24`, `Q39`). For $2\mathrm{A(g)} \to 4\mathrm{B(g)} + \mathrm{C(g)}$, $P_{\text{tot}}(t) = P_0 + 3p_C$ and $P_\infty = 2.5 P_0$.
   - **Neutralised aliquot + strong acid** (`Q31`): verify if the initial acid-base mix is already neutral before computing final flask molarity.
   - **Back-titration** (`Q34`): work backward from the $\ce{HCl}$ titrant to unreacted $\ce{Ca(OH)2}$ — notice when only *half* the initial base reacted with $\ce{CO2}$, unreacted base equals reacted base directly.

5. **Organic Stoichiometry Examples** (`Q26`, `Q33`, `Q41`, `Q43`):
   - Aniline ($M = 93$) $\to$ acetanilide ($M = 135$) is $1:1$ (`Q26`).
   - Phenol ($M = 94$) $\to$ 2,4,6-tribromophenol consumes **$3\ \mathrm{equiv}\ \ce{Br2}$** (`Q33`).
   - Ethane combustion gives $3\ \ce{H2O}$ per $\ce{C2H6}$ (`Q41`).
   - Tristearin ($\ce{C57H110O6}$, $M = 890$) yields $55\ \mathrm{mol}\ \ce{H2O}$ per mole of fat (`Q43`).

<div class="note-box">

**Pattern 4 Traps:** Assuming $\ce{Ag2CO3}$ stops at $\ce{Ag2O}$ instead of $\ce{Ag}$ (`Q23`) · Adding yields instead of multiplying them (`Q37`) · Forgetting $M_{\ce{AB2}} = M_A + 2M_B$ (`Q27`) · Missing $1:3$ stoichiometry for phenol tribromination (`Q33`) · Forgetting to divide by stoichiometric coefficient when finding LR (`Q25`, `Q29`, `Q39`) · Using `100%` purity when `% purity` is specified (`Q30`).

</div>

---

## Pattern 5 · Concentration Terms & Interconversions

*Referenced IDs: `Ch01-Q44`–`Ch01-Q66`, `Ch01-B07`, `Ch01-B08` (25 items — highest-frequency pattern in Ch 01!)*

### Core Theory & Notes

![Concentration terms interconversion bridge showing temperature-dependent vs temperature-independent terms and density bridge formulas](../../../assets/diagrams/ch01-concentration-bridge.png)

1. **Temperature Dependence** (`Q58`):
   - **T-dependent** (contain volume $V$): Molarity ($M$), Normality ($N$), $\%w/v$.
   - **T-independent** (mass or mole ratios only): Molality ($m$), Mole fraction ($\chi$), $\%w/w$, ppm (by mass).

2. **Core Interconversion Identities** (`Q48`, `Q50`, `Q62`, `B07`, `B08`):
   $$M = \frac{10 \cdot (\%w/w) \cdot d}{M_w} \qquad\qquad m = \frac{1000\,M}{1000\,d - M \cdot M_w}$$
   $$M = \frac{1000\,d\,\chi_2}{M_1 + \chi_2(M_2 - M_1)} \qquad\qquad \mathrm{ppm} = \frac{m_{\text{solute}}}{m_{\text{solution}}} \times 10^6$$
   *(where $d$ is solution density in $\mathrm{g\ mL^{-1}}$ and $M_w$ is solute molar mass in $\mathrm{g\ mol^{-1}}$).*

3. **Mixing & Dilution** (`Q45`, `Q49`, `Q52`, `Q55`, `Q57`, `Q59`):
   - Non-reacting dilution/mixing of molar solutions: $M_{\text{final}} = \dfrac{\sum M_i V_i}{\sum V_i}$.
   - Mass-percent mixing: $\%w/w_{\text{final}} = \dfrac{\sum m_i (\%_i)}{\sum m_i}$.
   - On heating/evaporation (`Q57`), subtract both evaporated solute moles and evaporated solvent volume carefully.

4. **Special Cases to Memorise:**
   - **Solvent mass subtraction in concentrated salts** (`Q46`): In a $6\ M\ \ce{NaCl}$ seawater model, subtract dissolved $\ce{NaCl}$ mass ($351\ \mathrm{g}$) from total mass ($1000d$) before computing molality of trace $\ce{O2}$!
   - **Elemental ppm from a hydrated salt** (`Q47`): Scale desired elemental mass (e.g., $\ce{Fe}$) by $M_{\text{hydrate}} / M_{\text{element}}$ (`278/56` for $\ce{FeSO4.7H2O}`).
   - **Carbon `%` to glucose `%`** (`Q56`): In $\ce{C6H12O6}$, carbon is $72/180 = 40\%$ of glucose mass — scale up before finding solvent water mass.
   - **Ion molality** (`Q66`): Divide mass of the specific ion ($\ce{Na^+}$) per $\mathrm{kg}$ water directly by its atomic mass ($23$).

<div class="note-box">

**Pattern 5 Traps:** Using *solution mass* instead of *solvent mass* in molality (`Q46`, `Q50`, `Q56`, `Q64`, `B08`) · Mixing up *mass of hydrate* vs *mass of anhydrous salt / element* (`Q47`, `Q60`, `Q61`) · Forgetting volume contraction/halving on evaporation (`Q57`) · Confusing *molality* (per kg solvent) with *molarity* (per L solution) when comparing equal totals (`Q54`).

</div>

---

## Pattern 6 · Neutralisation & Volumetric Analysis (Equivalents)

*Referenced IDs: `Ch01-Q67`–`Ch01-Q73`, `Ch01-B09` (8 items)*

### Core Theory & Notes

1. **Law of Equivalence:**
   $$N_1 V_1 = N_2 V_2 \qquad\text{where } N = n_f \cdot M$$
   - Common **$n$-factors** (acid-base): $\ce{HCl}, \ce{HNO3}, \ce{NaOH} \Rightarrow 1$; $\ce{H2SO4}, \ce{H2C2O4}$ (oxalic acid), $\ce{Ca(OH)2}, \ce{M(OH)2}, \ce{Na2CO3} \Rightarrow 2$; triprotic acid $\Rightarrow 3$.
   - Use milliequivalents ($\mathrm{meq} = N \cdot V_{\mathrm{mL}}$) directly to avoid unnecessary $\mathrm{mL} \leftrightarrow \mathrm{L}$ conversions (`Q68`, `Q69`, `Q72`, `B09`).

2. **Properties of a Primary Standard** (`Q67`):
   - **Must** be: high purity, chemically stable in air (non-hygroscopic / non-efflorescent), **readily soluble in water**, undergo fast stoichiometric reactions, and preferably have a **high molar mass** (reduces weighing error).
   - Pure hydrated salts like oxalic acid dihydrate ($\ce{H2C2O4.2H2O}$) can serve as primary standards.

3. **Volume Strength of Hydrogen Peroxide ($\ce{H2O2}$)** (`Q70`):
   - Reaction: $\ce{2H2O2 -> 2H2O + O2}$.
   - An **"$x$ volume" $\ce{H2O2}$** solution releases $x\ \mathrm{L}$ of $\ce{O2}$ at STP per $1\ \mathrm{L}$ of solution:
     $$M = \frac{x}{11.2}, \qquad N = \frac{x}{5.6}, \qquad \text{mass conc. } (\mathrm{g\ L^{-1}}) = \frac{2x}{22.4} \times 34 \approx 3x$$

4. **Water of Crystallisation via Normality** (`Q73`):
   - From $\mathrm{eq} = N \cdot V(\mathrm{L})$, divide by $n$-factor ($2$ for $\ce{Na2CO3.xH2O}$) to get moles, compute $M = m/n$, then solve $106 + 18x = M$.

5. **Density-Based Acid Volume** (`Q71`):
   - Note $1.21\ \mathrm{kg\ L^{-1}} = 1.21\ \mathrm{g\ mL^{-1}}$ numerically. Find required acid mass from meq $\times M$, then divide by density in $\mathrm{g\ mL^{-1}}$.

<div class="note-box">

**Pattern 6 Traps:** Forgetting $n$-factor ($2$) for oxalic acid, $\ce{H2SO4}$, $\ce{Ca(OH)2}$, or $\ce{Na2CO3}$ (`Q68`, `Q69`, `Q72`, `Q73`, `B09`) · Marking primary standards as *insoluble* or *low molar mass* (`Q67`) · Confusing `"25 volume"` with `"25 g/L"` or `"25% w/v"` (`Q70`) · Mixing $\mathrm{kg\ L^{-1}}$ and $\mathrm{g\ mL^{-1}}$ (they are numerically equal, **not** off by $10^3$!) (`Q71`).

</div>
