---
title: "PREN pitting resistance of 167 steel grades | Steel Demo"
source: "pitting-resistance/index.htm"
description: "PREN computed at the specified minima and maxima for 167 stainless grades, with the formula, its source and what the number does not predict."
---
# Pitting resistance

The industry's single-number ranking of a stainless grade's resistance to chloride pitting, computed for every stainless grade in the reference at the composition each one actually guarantees.

## What is the pitting resistance equivalent number?

The pitting resistance equivalent number is an empirical relationship between a stainless steel's composition and its relative resistance to pitting in chloride-bearing solutions. Chromium, molybdenum and nitrogen are the elements that contribute. Tungsten also contributes and is treated as about half as effective as molybdenum on a weight percent basis.

Every figure on this page is computed as **PREN = Cr + 3.3Mo + 16N**, where each symbol is that element's content in weight percent. The relationship is published in *Practical Guidelines for the Fabrication of Duplex Stainless Steels* (International Molybdenum Association, third edition, 2014) in its tungsten-bearing form, **PREW = Cr + 3.3(Mo + 0.5W) + 16N**, which is the same arithmetic for the great majority of grades because they specify no tungsten at all. The two grades in this reference that do specify tungsten carry both figures, the second labelled PREW, because a supplier quoting one and a buyer reading the other are looking at different numbers for the same steel.

The published source gives the relationship for austenitic and duplex stainless steels. The table below covers all 167 stainless grades in the reference, across five families, which extends it past the scope its publisher claims. The same source says the number is “useful for ranking grades within a single family of steels”, so read the table that way: down a family, not across the whole list.

## What the figures are computed at, and why it matters

A grade is a composition window, not a composition. Computing the number at the maximum permitted chromium, molybdenum and nitrogen flatters every grade and describes a heat a buyer has no right to expect. Both columns are given: the first uses the **minimum specified** value of each element, so it is the floor for any conforming heat, and the second uses the maxima, so the pair is the width of the band one compliant grade allows.

An element the grade does not specify contributes nothing, and an element specified only as a maximum contributes nothing to the floor. Neither is a substituted guess: a grade with no molybdenum requirement can be supplied with no molybdenum in it, and a grade with no chromium requirement at all gets no figure rather than a zero.

The gap is not academic. AISI 316 spans 22.6 to 29.5 within one compliant grade, and the low end of that band sits below where most people assume 316 sits. The newsroom article [PREN: what your grade guarantees](../pren-stainless-steel-what-your-grade-guarantees/index.htm) works that case through in full.

## What this number does not predict

It ranks resistance to chloride pitting. It does not predict crevice corrosion, stress corrosion cracking, general corrosion, oxidation, weld behaviour or service life, carbon does not appear in it at all, and it is not a substitute for a critical pitting temperature test in the actual medium.

The published source is explicit about the limits of its own relationship. It states that the coefficient for nitrogen “varies among investigators and 16, 22, and 30 are commonly used”, that the number “is useful for ranking grades within a single family of steels” but that “care must be taken to avoid inappropriate over-reliance on this relationship”, and that the relationships “are not linear” and ignore cross relationships such as the synergies of chromium and molybdenum. It also warns that “a composition modified to meet a specific PREN does not necessarily lead to correct metallurgical balance”, because the formula implies that chromium and molybdenum are substitutable with nitrogen while metallurgically they do opposite things to the structure.

### A high number on a lean grade is not a better grade

AISI 202 computes to 23.0 at the maxima against AISI 304's 21.6, because 202 is allowed nitrogen up to a quarter of a percent and the formula pays 16 times the weight for it. At the minima the order reverses: 202 floors at 17.0 and 304 at 18.0. Acting on the first pair would be a mistake. The 200-series grades reach those numbers on nitrogen with manganese standing in for nickel, and the formula has no term for nickel at all.

### Super duplex 2507 does not clear 40 at its minima

The convention that a super duplex grade carries a pitting resistance equivalent number of 40 or more comes from the same source, which describes super duplex as “approximately 25% Cr and 3% Mo, with PREN of 40 to 45, such as 2507”. Computed at the specified minima, 2507 in this reference starts at 37.7 and reaches 47.6 at the maxima. Both statements are true and they are not in conflict: the convention describes the grade as it is normally made, and 37.7 at specified minima is what the specification actually guarantees. A project that needs 40 has to put it on the purchase order as a certified minimum on the heat analysis.

### The bands overlap, so ranking by a single figure misleads

AISI 904 L runs 32.2 to 39.5 and duplex 2205 runs 34.1 to 37.8. The two overlap across most of their range, so which one scores higher depends entirely on which end of each window the heats actually land in. They are also different materials in every other respect: 2205 has roughly twice the yield strength and far more resistance to chloride stress corrosion cracking, neither of which this number describes.

## Pitting resistance of every stainless grade in the reference

PREN = Cr + 3.3Mo + 16N, weight percent, computed at the specified minima and maxima, sorted by the floor. PREW where the grade specifies tungsten.

| Grade | Family | At minima | At maxima | Cr % | Mo % | N % | W % | PREW band |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [654 SMO / S32654](index.htm#654-smo-s32654) | Austenitic | 54.3 | 60.2 | 24.0-25.0 | 7.0-8.0 | 0.45-0.55 |  |  |
| [AL-6XN / N08367](index.htm#al-6xn-n08367) | Austenitic | 42.7 | 49.1 | 20.0-22.0 | 6.0-7.0 | 0.18-0.25 |  |  |
| [SMO 254](index.htm#smo-254) | Austenitic | 42.2 | 45.5 | 19.5-20.5 | 6.0-6.5 | 0.18-0.22 |  |  |
| [S 44735](index.htm#s-44735) | Ferritic | 39.9 | 44.6 | 28.0-30.0 | 3.6-4.2 | ≤0.045 |  |  |
| [S 44700](index.htm#s-44700) | Ferritic | 39.5 | 44.2 | 28.0-30.0 | 3.5-4.2 | ≤0.02 |  |  |
| [S 32906](index.htm#s-32906) | Duplex | 37.8 | 45.0 | 28.0-30.0 | 1.5-2.6 | 0.3-0.4 |  |  |
| [2507 / S32750 / F53](super-duplex-2507/index.htm) | Duplex | 37.7 | 47.6 | 24.0-26.0 | 3.0-5.0 | 0.24-0.32 |  |  |
| [F - 59](index.htm#f-59) | Duplex | 37.1 | 48.1 | 24.0-26.0 | 3.0-5.0 | 0.2-0.35 |  |  |
| [S32760 / F55](index.htm#s32760-f55) | Duplex | 37.1 | 44.0 | 24.0-26.0 | 3.0-4.0 | 0.2-0.3 | 0.5-1.0 | 37.9-45.6 |
| [F - 61](index.htm#f-61) | Duplex | 35.2 | 43.9 | 24.0-27.0 | 2.9-3.9 | 0.1-0.25 |  |  |
| [S 44660](index.htm#s-44660) | Ferritic | 34.9 | 41.8 | 25.0-28.0 | 3.0-4.0 | ≤0.04 |  |  |
| [2205 / S32205 / F60](duplex-2205/index.htm) | Duplex | 34.1 | 37.8 | 22.0-23.0 | 3.0-3.5 | 0.14-0.2 |  |  |
| [AISI 904 L](aisi-904l/index.htm) | Austenitic | 32.2 | 39.5 | 19.0-23.0 | 4.0-5.0 |  |  |  |
| [AISI 317 LMN](index.htm#aisi-317-lmn) | Austenitic | 31.8 | 39.7 | 17.0-20.0 | 4.0-5.0 | 0.1-0.2 |  |  |
| [DIN 1.4462](index.htm#din-1-4462) | Duplex | 30.9 | 38.1 | 21.0-23.0 | 2.5-3.5 | 0.1-0.22 |  |  |
| [F - 51](index.htm#f-51) | Duplex | 30.5 | 37.8 | 21.0-23.0 | 2.5-3.5 | 0.08-0.2 |  |  |
| [F - 50](index.htm#f-50) | Duplex | 30.2 | 35.8 | 24.0-26.0 | 1.2-2.0 | 0.14-0.2 |  |  |
| [XM 19](index.htm#xm-19) | Austenitic | 28.6 | 39.8 | 20.5-23.5 | 1.5-3.0 | 0.2-0.4 |  |  |
| [AISI 317](index.htm#aisi-317) | Austenitic | 27.9 | 34.8 | 18.0-20.0 | 3.0-4.0 | ≤0.1 |  |  |
| [AISI 317 L](index.htm#aisi-317-l) | Austenitic | 27.9 | 34.8 | 18.0-20.0 | 3.0-4.0 | ≤0.1 |  |  |
| [XM 27 / S44627](index.htm#xm-27-s44627) | Ferritic | 27.5 | 32.7 | 25.0-27.5 | 0.75-1.5 | ≤0.015 |  |  |
| [S 32003](index.htm#s-32003) | Duplex | 26.7 | 32.3 | 19.5-22.5 | 1.5-2.0 | 0.14-0.2 |  |  |
| [AISI 329](index.htm#aisi-329) | Duplex | 26.3 | 34.6 | 23.0-28.0 | 1.0-2.0 |  |  |  |
| [ALLOY 20](index.htm#alloy-20) | Austenitic | 25.6 | 30.9 | 19.0-21.0 | 2.0-3.0 |  |  |  |
| [DIN 1.4435](index.htm#din-1-4435) | Austenitic | 25.2 | 28.4 | 17.0-18.5 | 2.5-3.0 |  |  |  |
| [S 32101](index.htm#s-32101) | Duplex | 24.5 | 28.6 | 21.0-22.0 | 0.1-0.8 | 0.2-0.25 |  |  |
| [S 32202](index.htm#s-32202) | Duplex | 24.4 | 29.6 | 21.5-24.0 | ≤0.45 | 0.18-0.26 |  |  |
| [AISI 316 LN](index.htm#aisi-316-ln) | Austenitic | 24.2 | 30.5 | 16.0-18.0 | 2.0-3.0 | 0.1-0.16 |  |  |
| [AISI 316 N](index.htm#aisi-316-n) | Austenitic | 24.2 | 30.5 | 16.0-18.0 | 2.0-3.0 | 0.1-0.16 |  |  |
| [AISI 310](index.htm#aisi-310) | Austenitic | 24.0 | 26.0 | 24.0-26.0 |  |  |  |  |
| [AISI 310 H](index.htm#aisi-310-h) | Austenitic | 24.0 | 26.0 | 24.0-26.0 |  |  |  |  |
| [AISI 310 S](aisi-310s/index.htm) | Austenitic | 24.0 | 26.0 | 24.0-26.0 |  |  |  |  |
| [AISI 444](index.htm#aisi-444) | Ferritic | 23.3 | 28.3 | 17.5-19.5 | 1.75-2.5 | ≤0.035 |  |  |
| [DIN 1.4362](index.htm#din-1-4362) | Duplex | 23.1 | 29.2 | 22.0-24.0 | 0.1-0.6 | 0.05-0.2 |  |  |
| [DIN 1.4401](index.htm#din-1-4401) | Austenitic | 23.1 | 28.4 | 16.5-18.5 | 2.0-2.5 | ≤0.1 |  |  |
| [DIN 1.4404](index.htm#din-1-4404) | Austenitic | 23.1 | 28.4 | 16.5-18.5 | 2.0-2.5 | ≤0.1 |  |  |
| [DIN 1.4571](index.htm#din-1-4571) | Austenitic | 23.1 | 26.8 | 16.5-18.5 | 2.0-2.5 |  |  |  |
| [AISI 314](index.htm#aisi-314) | Austenitic | 23.0 | 26.0 | 23.0-26.0 |  |  |  |  |
| [AISI 446](index.htm#aisi-446) | Ferritic | 23.0 | 31.0 | 23.0-27.0 |  | ≤0.25 |  |  |
| [10Kh17N13M2T](index.htm#10kh17n13m2t) | Austenitic | 22.6 | 27.9 | 16.0-18.0 | 2.0-3.0 |  |  |  |
| [AISI 316](aisi-316/index.htm) | Austenitic | 22.6 | 29.5 | 16.0-18.0 | 2.0-3.0 | ≤0.1 |  |  |
| [AISI 316 H](index.htm#aisi-316-h) | Austenitic | 22.6 | 27.9 | 16.0-18.0 | 2.0-3.0 |  |  |  |
| [AISI 316 L](aisi-316l/index.htm) | Austenitic | 22.6 | 29.5 | 16.0-18.0 | 2.0-3.0 | ≤0.1 |  |  |
| [AISI 316 Ti](aisi-316ti/index.htm) | Austenitic | 22.6 | 29.5 | 16.0-18.0 | 2.0-3.0 | ≤0.1 |  |  |
| [SUS 316L](index.htm#sus-316l) | Austenitic | 22.6 | 27.9 | 16.0-18.0 | 2.0-3.0 |  |  |  |
| [S 32304](duplex-2304/index.htm) | Duplex | 22.5 | 29.7 | 21.5-24.5 | 0.05-0.6 | 0.05-0.2 |  |  |
| [253 MA / S30815](index.htm#253-ma-s30815) | Austenitic | 22.2 | 25.2 | 20.0-22.0 |  | 0.14-0.2 |  |  |
| [AISI 309](index.htm#aisi-309) | Austenitic | 22.0 | 24.0 | 22.0-24.0 |  |  |  |  |
| [AISI 309 H](index.htm#aisi-309-h) | Austenitic | 22.0 | 24.0 | 22.0-24.0 |  |  |  |  |
| [AISI 309 S](index.htm#aisi-309-s) | Austenitic | 22.0 | 24.0 | 22.0-24.0 |  |  |  |  |
| [XM 11 / S21904](index.htm#xm-11-s21904) | Austenitic | 21.4 | 27.9 | 19.0-21.5 |  | 0.15-0.4 |  |  |
| [15/7-Mo PH](index.htm#15-7-mo-ph) | Precipitation Hardening | 20.6 | 25.9 | 14.0-16.0 | 2.0-3.0 |  |  |  |
| [XM 29 / S24000](index.htm#xm-29-s24000) | Austenitic | 20.2 | 25.4 | 17.0-19.0 |  | 0.2-0.4 |  |  |
| [AISI 304 LN](index.htm#aisi-304-ln) | Austenitic | 19.6 | 22.6 | 18.0-20.0 |  | 0.1-0.16 |  |  |
| [AISI 304 N](index.htm#aisi-304-n) | Austenitic | 19.6 | 22.6 | 18.0-20.0 |  | 0.1-0.16 |  |  |
| [AISI 308](index.htm#aisi-308) | Austenitic | 19.0 | 21.0 | 19.0-21.0 |  |  |  |  |
| [DIN 1.4828](index.htm#din-1-4828) | Austenitic | 19.0 | 22.8 | 19.0-21.0 |  | ≤0.11 |  |  |
| [13/8-Mo PH](index.htm#13-8-mo-ph) | Precipitation Hardening | 18.9 | 21.7 | 12.25-13.25 | 2.0-2.5 | ≤0.01 |  |  |
| [AISI 434](index.htm#aisi-434) | Ferritic | 18.5 | 22.1 | 16.0-18.0 | 0.75-1.25 |  |  |  |
| [AISI 436](index.htm#aisi-436) | Ferritic | 18.5 | 22.1 | 16.0-18.0 | 0.75-1.25 |  |  |  |
| [XM 2 / S30345](index.htm#xm-2-s30345) | Austenitic | 18.3 | 21.0 | 17.0-19.0 | 0.4-0.6 |  |  |  |
| [DIN 1.2316](index.htm#din-1-2316) | Martensitic | 18.1 | 21.8 | 15.5-17.5 | 0.8-1.3 |  |  |  |
| [DIN 1.4122](index.htm#din-1-4122) | Martensitic | 18.1 | 21.8 | 15.5-17.5 | 0.8-1.3 |  |  |  |
| [AISI 304](aisi-304/index.htm) | Austenitic | 18.0 | 21.6 | 18.0-20.0 |  | ≤0.1 |  |  |
| [AISI 304 H](aisi-304h/index.htm) | Austenitic | 18.0 | 20.0 | 18.0-20.0 |  |  |  |  |
| [AISI 304 L](aisi-304l/index.htm) | Austenitic | 18.0 | 21.6 | 18.0-20.0 |  | ≤0.1 |  |  |
| [AISI 442](index.htm#aisi-442) | Ferritic | 18.0 | 23.0 | 18.0-23.0 |  |  |  |  |
| [SUS 304](index.htm#sus-304) | Austenitic | 18.0 | 20.0 | 18.0-20.0 |  |  |  |  |
| [DIN 1.4418](index.htm#din-1-4418) | Martensitic | 17.6 | 22.3 | 15.0-17.0 | 0.8-1.5 | ≤0.02 |  |  |
| [DIN 1.4301](index.htm#din-1-4301) | Austenitic | 17.5 | 21.3 | 17.5-19.5 |  | ≤0.11 |  |  |
| [DIN 1.4307](index.htm#din-1-4307) | Austenitic | 17.5 | 21.3 | 17.5-19.5 |  | ≤0.11 |  |  |
| [NITRONIC 60](index.htm#nitronic-60) | Austenitic | 17.3 | 23.4 | 16.0-18.0 | ≤0.75 | 0.08-0.18 |  |  |
| [AISI 301 LN](index.htm#aisi-301-ln) | Austenitic | 17.1 | 21.2 | 16.0-18.0 |  | 0.07-0.2 |  |  |
| [08Kh18N10](index.htm#08kh18n10) | Austenitic | 17.0 | 19.0 | 17.0-19.0 |  |  |  |  |
| [08Kh18N10T](index.htm#08kh18n10t) | Austenitic | 17.0 | 19.0 | 17.0-19.0 |  |  |  |  |
| [12Kh18N10T](index.htm#12kh18n10t) | Austenitic | 17.0 | 19.0 | 17.0-19.0 |  |  |  |  |
| [302 HQ / S30430](index.htm#302-hq-s30430) | Austenitic | 17.0 | 19.0 | 17.0-19.0 |  |  |  |  |
| [95Kh18](index.htm#95kh18) | Martensitic | 17.0 | 19.0 | 17.0-19.0 |  |  |  |  |
| [AISI 202](index.htm#aisi-202) | Austenitic | 17.0 | 23.0 | 17.0-19.0 |  | ≤0.25 |  |  |
| [AISI 302](index.htm#aisi-302) | Austenitic | 17.0 | 20.6 | 17.0-19.0 |  | ≤0.1 |  |  |
| [AISI 302 B](index.htm#aisi-302-b) | Austenitic | 17.0 | 19.0 | 17.0-19.0 |  |  |  |  |
| [AISI 303](aisi-303/index.htm) | Austenitic | 17.0 | 19.0 | 17.0-19.0 |  |  |  |  |
| [AISI 303 SE](index.htm#aisi-303-se) | Austenitic | 17.0 | 19.0 | 17.0-19.0 |  |  |  |  |
| [AISI 305](index.htm#aisi-305) | Austenitic | 17.0 | 19.0 | 17.0-19.0 |  |  |  |  |
| [AISI 321](aisi-321/index.htm) | Austenitic | 17.0 | 20.6 | 17.0-19.0 |  | ≤0.1 |  |  |
| [AISI 321 H](index.htm#aisi-321-h) | Austenitic | 17.0 | 19.0 | 17.0-19.0 |  |  |  |  |
| [AISI 347](aisi-347/index.htm) | Austenitic | 17.0 | 19.0 | 17.0-19.0 |  |  |  |  |
| [AISI 347 H](index.htm#aisi-347-h) | Austenitic | 17.0 | 19.0 | 17.0-19.0 |  |  |  |  |
| [AISI 348](index.htm#aisi-348) | Austenitic | 17.0 | 19.0 | 17.0-19.0 |  |  |  |  |
| [AISI 439](index.htm#aisi-439) | Ferritic | 17.0 | 19.5 | 17.0-19.0 |  | ≤0.03 |  |  |
| [AISI 441](index.htm#aisi-441) | Ferritic | 17.0 | 19.5 | 17.0-19.0 |  | ≤0.03 |  |  |
| [ALLOY 330 / N08330](index.htm#alloy-330-n08330) | Austenitic | 17.0 | 20.0 | 17.0-20.0 |  |  |  |  |
| [DIN 1.4541](index.htm#din-1-4541) | Austenitic | 17.0 | 19.0 | 17.0-19.0 |  |  |  |  |
| [DIN 1.4550](index.htm#din-1-4550) | Austenitic | 17.0 | 19.0 | 17.0-19.0 |  |  |  |  |
| [XM 5 / S30310](index.htm#xm-5-s30310) | Austenitic | 17.0 | 19.0 | 17.0-19.0 |  |  |  |  |
| [A 286 / S66286](index.htm#a-286-s66286) | Precipitation Hardening | 16.8 | 20.9 | 13.5-16.0 | 1.0-1.5 |  |  |  |
| [DIN 1.4104](index.htm#din-1-4104) | Martensitic | 16.7 | 20.0 | 16.0-18.0 | 0.2-0.6 |  |  |  |
| [AISI 204 Cu](index.htm#aisi-204-cu) | Austenitic | 16.3 | 21.5 | 15.5-17.5 |  | 0.05-0.25 |  |  |
| [08Kh17T](index.htm#08kh17t) | Ferritic | 16.0 | 18.0 | 16.0-18.0 |  |  |  |  |
| [14Kh17N2](index.htm#14kh17n2) | Martensitic | 16.0 | 18.0 | 16.0-18.0 |  |  |  |  |
| [17/7-PH](index.htm#17-7-ph) | Precipitation Hardening | 16.0 | 18.0 | 16.0-18.0 |  |  |  |  |
| [AISI 201](index.htm#aisi-201) | Austenitic | 16.0 | 22.0 | 16.0-18.0 |  | ≤0.25 |  |  |
| [AISI 201 L](index.htm#aisi-201-l) | Austenitic | 16.0 | 22.0 | 16.0-18.0 |  | ≤0.25 |  |  |
| [AISI 301](index.htm#aisi-301) | Austenitic | 16.0 | 19.6 | 16.0-18.0 |  | ≤0.1 |  |  |
| [AISI 301 L](index.htm#aisi-301-l) | Austenitic | 16.0 | 21.2 | 16.0-18.0 |  | ≤0.2 |  |  |
| [AISI 430](aisi-430/index.htm) | Ferritic | 16.0 | 18.0 | 16.0-18.0 |  |  |  |  |
| [AISI 430 F](index.htm#aisi-430-f) | Ferritic | 16.0 | 20.0 | 16.0-18.0 | ≤0.6 |  |  |  |
| [AISI 430 F Se](index.htm#aisi-430-f-se) | Ferritic | 16.0 | 18.0 | 16.0-18.0 |  |  |  |  |
| [AISI 440 A](index.htm#aisi-440-a) | Martensitic | 16.0 | 20.5 | 16.0-18.0 | ≤0.75 |  |  |  |
| [AISI 440 B](index.htm#aisi-440-b) | Martensitic | 16.0 | 20.5 | 16.0-18.0 | ≤0.75 |  |  |  |
| [AISI 440 C](index.htm#aisi-440-c) | Martensitic | 16.0 | 20.5 | 16.0-18.0 | ≤0.75 |  |  |  |
| [AISI 440 F](index.htm#aisi-440-f) | Martensitic | 16.0 | 18.0 | 16.0-18.0 |  |  |  |  |
| [AISI 440 F Se](index.htm#aisi-440-f-se) | Martensitic | 16.0 | 18.0 | 16.0-18.0 |  |  |  |  |
| [DIN 1.4016](index.htm#din-1-4016) | Ferritic | 16.0 | 18.0 | 16.0-18.0 |  |  |  |  |
| [XM 1 / S20300](index.htm#xm-1-s20300) | Austenitic | 16.0 | 18.0 | 16.0-18.0 |  |  |  |  |
| [Custom 450 / S45000](index.htm#custom-450-s45000) | Precipitation Hardening | 15.7 | 19.3 | 14.0-16.0 | 0.5-1.0 |  |  |  |
| [DIN 1.4116](index.htm#din-1-4116) | Martensitic | 15.7 | 17.6 | 14.0-15.0 | 0.5-0.8 |  |  |  |
| [EN 57](index.htm#en-57) | Martensitic | 15.5 | 20.0 | 15.5-20.0 |  |  |  |  |
| [17/4-PH](17-4-ph/index.htm) | Precipitation Hardening | 15.0 | 17.5 | 15.0-17.5 |  |  |  |  |
| [AISI 384](index.htm#aisi-384) | Austenitic | 15.0 | 17.0 | 15.0-17.0 |  |  |  |  |
| [AISI 431](aisi-431/index.htm) | Martensitic | 15.0 | 17.0 | 15.0-17.0 |  |  |  |  |
| [DIN 1.4057](index.htm#din-1-4057) | Martensitic | 15.0 | 17.0 | 15.0-17.0 |  |  |  |  |
| [DIN 1.4542](index.htm#din-1-4542) | Precipitation Hardening | 15.0 | 19.0 | 15.0-17.0 | ≤0.6 |  |  |  |
| [15/5-PH](15-5-ph/index.htm) | Precipitation Hardening | 14.0 | 15.5 | 14.0-15.5 |  |  |  |  |
| [AISI 429](index.htm#aisi-429) | Ferritic | 14.0 | 16.0 | 14.0-16.0 |  |  |  |  |
| [AISI 422](index.htm#aisi-422) | Martensitic | 13.5 | 17.1 | 11.0-13.0 | 0.75-1.25 |  | 0.75-1.25 | 14.7-19.2 |
| [DIN 1.4313](index.htm#din-1-4313) | Martensitic | 13.3 | 16.6 | 12.0-14.0 | 0.3-0.7 | ≥0.02 |  |  |
| [F - 6NM](index.htm#f-6nm) | Martensitic | 13.2 | 17.3 | 11.5-14.0 | 0.5-1.0 |  |  |  |
| [DIN 1.4034](index.htm#din-1-4034) | Martensitic | 12.5 | 14.5 | 12.5-14.5 |  |  |  |  |
| [08Kh13](index.htm#08kh13) | Ferritic | 12.0 | 14.0 | 12.0-14.0 |  |  |  |  |
| [12Kh13](index.htm#12kh13) | Martensitic | 12.0 | 14.0 | 12.0-14.0 |  |  |  |  |
| [20Kh13](index.htm#20kh13) | Martensitic | 12.0 | 14.0 | 12.0-14.0 |  |  |  |  |
| [30Kh13](index.htm#30kh13) | Martensitic | 12.0 | 14.0 | 12.0-14.0 |  |  |  |  |
| [40Kh13](index.htm#40kh13) | Martensitic | 12.0 | 14.0 | 12.0-14.0 |  |  |  |  |
| [AISI 416](aisi-416/index.htm) | Martensitic | 12.0 | 14.0 | 12.0-14.0 |  |  |  |  |
| [AISI 416 SE](index.htm#aisi-416-se) | Martensitic | 12.0 | 14.0 | 12.0-14.0 |  |  |  |  |
| [AISI 420](aisi-420/index.htm) | Martensitic | 12.0 | 14.0 | 12.0-14.0 |  |  |  |  |
| [AISI 420 F](index.htm#aisi-420-f) | Martensitic | 12.0 | 16.0 | 12.0-14.0 | ≤0.6 |  |  |  |
| [AISI 420 F Se](index.htm#aisi-420-f-se) | Martensitic | 12.0 | 14.0 | 12.0-14.0 |  |  |  |  |
| [DIN 1.4000](index.htm#din-1-4000) | Ferritic | 12.0 | 14.0 | 12.0-14.0 |  |  |  |  |
| [DIN 1.4021](index.htm#din-1-4021) | Martensitic | 12.0 | 14.0 | 12.0-14.0 |  |  |  |  |
| [DIN 1.4028](index.htm#din-1-4028) | Martensitic | 12.0 | 14.0 | 12.0-14.0 |  |  |  |  |
| [EN 56 A](index.htm#en-56-a) | Martensitic | 12.0 | 14.0 | 12.0-14.0 |  |  |  |  |
| [EN 56 AM](index.htm#en-56-am) | Martensitic | 12.0 | 14.0 | 12.0-14.0 |  |  |  |  |
| [EN 56 B](index.htm#en-56-b) | Martensitic | 12.0 | 14.0 | 12.0-14.0 |  |  |  |  |
| [EN 56 BM](index.htm#en-56-bm) | Martensitic | 12.0 | 14.0 | 12.0-14.0 |  |  |  |  |
| [EN 56 C](index.htm#en-56-c) | Martensitic | 12.0 | 14.0 | 12.0-14.0 |  |  |  |  |
| [EN 56 CM](index.htm#en-56-cm) | Martensitic | 12.0 | 14.0 | 12.0-14.0 |  |  |  |  |
| [EN 56 D](index.htm#en-56-d) | Martensitic | 12.0 | 14.0 | 12.0-14.0 |  |  |  |  |
| [S 41603](index.htm#s-41603) | Ferritic | 12.0 | 14.0 | 12.0-14.0 |  |  |  |  |
| [SUS 420J1](index.htm#sus-420j1) | Martensitic | 12.0 | 14.0 | 12.0-14.0 |  |  |  |  |
| [SUS 420J2](index.htm#sus-420j2) | Martensitic | 12.0 | 14.0 | 12.0-14.0 |  |  |  |  |
| [XM 6 / S41610](index.htm#xm-6-s41610) | Martensitic | 12.0 | 14.0 | 12.0-14.0 |  |  |  |  |
| [AISI 385](index.htm#aisi-385) | Austenitic | 11.5 | 13.5 | 11.5-13.5 |  |  |  |  |
| [AISI 403](index.htm#aisi-403) | Martensitic | 11.5 | 13.0 | 11.5-13.0 |  |  |  |  |
| [AISI 405](index.htm#aisi-405) | Ferritic | 11.5 | 14.5 | 11.5-14.5 |  |  |  |  |
| [AISI 410](aisi-410/index.htm) | Martensitic | 11.5 | 13.5 | 11.5-13.5 |  |  |  |  |
| [AISI 410 S](index.htm#aisi-410-s) | Ferritic | 11.5 | 13.5 | 11.5-13.5 |  |  |  |  |
| [AISI 414](index.htm#aisi-414) | Martensitic | 11.5 | 13.5 | 11.5-13.5 |  |  |  |  |
| [F - 6](index.htm#f-6) | Martensitic | 11.5 | 13.5 | 11.5-13.5 |  |  |  |  |
| [F - 6A](index.htm#f-6a) | Martensitic | 11.5 | 13.5 | 11.5-13.5 |  |  |  |  |
| [Custom 455 / S45500](index.htm#custom-455-s45500) | Precipitation Hardening | 11.0 | 14.2 | 11.0-12.5 | ≤0.5 |  |  |  |
| [3CR12 / 1.4003](index.htm#3cr12-1-4003) | Ferritic | 10.5 | 13.0 | 10.5-12.5 |  | ≤0.03 |  |  |
| [AISI 409](index.htm#aisi-409) | Ferritic | 10.5 | 12.2 | 10.5-11.75 |  | ≤0.03 |  |  |
| [DIN 1.4512](index.htm#din-1-4512) | Ferritic | 10.5 | 12.5 | 10.5-12.5 |  |  |  |  |
| [DIN 1.4713](index.htm#din-1-4713) | Ferritic | 6.0 | 8.0 | 6.0-8.0 |  |  |  |  |
| [AISI 501](index.htm#aisi-501) | Martensitic | 5.3 | 8.1 | 4.0-6.0 | 0.4-0.65 |  |  |  |

Computed by Steel Demo from [its own grade reference](index.htm) of 500+ grades. Formula from International Molybdenum Association, Practical Guidelines for the Fabrication of Duplex Stainless Steels, third edition, 2014. This table is part of the [open grade dataset](data/index.htm).
