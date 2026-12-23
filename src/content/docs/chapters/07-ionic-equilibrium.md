---
title: "Chapter 07 · Ionic Equilibrium"
description: "Complete original notes, pH calculations, salt hydrolysis, Henderson buffers, indicators, and solubility product Ksp (45/45 items)."
sidebar:
  order: 7
---

<span class="status-pill status-complete">Status: Complete</span> &nbsp; **45 / 45 items covered** (`36` Must-Do PYQs + `9` 99%ile Boosters · Patterns 1–5).

![Chapter 07 Ionic Equilibrium concept map covering pH, salt hydrolysis, buffers, titrations, and Ksp](../../../assets/diagrams/ch07-ionic-map.png)

## Pattern 1 · pH of Strong/Weak Acids & Bases, $K_w$ & Polyprotic Acids
- At $298\ \mathrm{K}$: $K_w = [\mathrm{H^+}][\mathrm{OH^-}] = 10^{-14}$ ($\mathrm{pH + pOH = 14}$). Neutral point shifts lower as $T$ rises (water dissociation is endothermic).
- Weak acid ($\ce{HA}$): $[\mathrm{H^+}] = \sqrt{K_a C}$ (valid when $\alpha = \sqrt{K_a/C} < 0.05$); otherwise solve exact quadratic $C\alpha^2/(1-\alpha) = K_a$.
- Very dilute strong acid (e.g., $10^{-8}\ M\ \ce{HCl}$): include water's $10^{-7}\ M\ \mathrm{H^+}$ contribution ($\mathrm{pH} \approx 6.98$, **never $> 7$**!).
- Conjugate pair identity: $K_a \cdot K_b = K_w$ ($\mathrm{p}K_a + \mathrm{p}K_b = \mathrm{p}K_w = 14$).

## Pattern 2 · Acid–Base Concepts & Salt Hydrolysis
- **SA + SB** (e.g., $\ce{NaCl}$): no hydrolysis, $\mathrm{pH} = 7$.
- **WA + SB** (e.g., $\ce{CH3COONa}$): basic, $K_h = K_w / K_a$, $\mathrm{pH} = 7 + \frac{1}{2}(\mathrm{p}K_a + \log C)$.
- **SA + WB** (e.g., $\ce{NH4Cl}$): acidic, $K_h = K_w / K_b$, $\mathrm{pH} = 7 - \frac{1}{2}(\mathrm{p}K_b + \log C)$.
- **WA + WB** (e.g., $\ce{CH3COONH4}$): $\mathrm{pH} = 7 + \frac{1}{2}(\mathrm{p}K_a - \mathrm{p}K_b)$ (**independent of concentration $C$!**).

## Pattern 3 · Buffer Solutions (Henderson–Hasselbalch)
- Acidic buffer (WA + salt with SB): $\mathrm{pH} = \mathrm{p}K_a + \log\dfrac{[\text{Salt}]}{[\text{Acid}]}$.
- Basic buffer (WB + salt with SA): $\mathrm{pOH} = \mathrm{p}K_b + \log\dfrac{[\text{Salt}]}{[\text{Base}]}$.
- Maximum buffer capacity occurs when $[\text{Salt}] = [\text{Acid}]$ ($\mathrm{pH} = \mathrm{p}K_a$). Effective range: $\mathrm{p}K_a \pm 1$.

## Pattern 4 · Titrations, Indicators & Primary Standards
- Phenolphthalein ($\mathrm{pH}\ 8.2\text{–}10$): suitable for SA–SB and WA–SB.
- Methyl orange ($\mathrm{pH}\ 3.1\text{–}4.4$): suitable for SA–SB and SA–WB.
- Half-equivalence point of a weak acid titration: $\mathrm{pH} = \mathrm{p}K_a$.

## Pattern 5 · Solubility Product ($K_{sp}$) & Common Ion Effect
- For $\ce{A_xB_y(s) <=> xA^{y+} + yB^{x-}}$: $K_{sp} = x^x y^y s^{x+y}$ (`AB`: $s^2$; `AB2`: $4s^3$; `AB3`: $27s^4$; `A2B3`: $108s^5$).
- Precipitation occurs iff ionic product **$Q_{sp} > K_{sp}$**.
- Common ion suppresses solubility sharply (e.g., adding $\ce{HCl}$ suppresses $\ce{S^{2-}}$ in Group II qualitative analysis).

<div class="note-box">

**High-Yield Traps:** Giving $\mathrm{pH} = 8$ for $10^{-8}\ M\ \ce{HCl}$ (it is $\approx 6.98$!) · Forgetting to include $x^x y^y$ stoichiometric factors in $K_{sp}$ · Using `WA+WB` formula with a $\log C$ term (it is $C$-independent!) · Comparing $K_{sp}$ values directly for salts of *different stoichiometries* (always compare molar solubility $s$!).

</div>

## Additional Drive Shift Insights (2026 Apr S1)
- **Cross-stoichiometry solubility ratio:** If $K_{sp}(\ce{Ag2CrO4}) = 4s_1^3 = 32x$ and $K_{sp}(\ce{AgBr}) = s_2^2 = 4y$, solve each molar solubility *separately* ($s_1 = 2x^{1/3}$, $s_2 = 2y^{1/2}$) before taking $s_1 / s_2$.
