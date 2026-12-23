// Chemistry PYQ data — real questions for Ch 1–7 (Ch7 has Section A/B/C/D) + placeholders for ch8–ch16
const pyqData = {
  "ch1": {
    "title": "Ch 1 – The Solid State",
    "formulas": [
      {
        "name": "Packing efficiency",
        "formula": "SC = 52.4% · FCC/HCP = 74% · BCC = 68%"
      },
      {
        "name": "Density of unit cell",
        "formula": "ρ = (Z × M) / (a³ × N₀)"
      },
      {
        "name": "Radius relation",
        "formula": "SC: r = a/2 · FCC: r = a/(2√2) · BCC: r = √3a/4"
      }
    ],
    "sectionA": {
      "questions": [
        {
          "q": "An example of amorphous solid is",
          "o": [
            "Diamond",
            "Graphite",
            "Salt",
            "Rubber"
          ],
          "a": "D",
          "e": "Rubber is an amorphous solid (irregular arrangement of particles)."
        },
        {
          "q": "Which one of the following is an example of an amorphous solid?",
          "o": [
            "NaCl",
            "ZnS",
            "Glass",
            "SiC"
          ],
          "a": "C",
          "e": "Glass is an amorphous (pseudo-solid/supercooled liquid) solid."
        },
        {
          "q": "In hcp unit cell, number of atoms is",
          "o": [
            "4",
            "6",
            "12",
            "7"
          ],
          "a": "B",
          "e": "HCP unit cell contains 6 atoms (12 corners × 1/6 + 2 face × 1/2 + 3 body = 6)."
        },
        {
          "q": "Which of the following is a crystalline solid?",
          "o": [
            "Diamond",
            "Glass",
            "Rubber",
            "All of these"
          ],
          "a": "A",
          "e": "Diamond has a regular repeating covalent network (crystalline)."
        },
        {
          "q": "Which of the following is an amorphous solid?",
          "o": [
            "Graphite",
            "Glass",
            "Diamond",
            "All of these"
          ],
          "a": "B",
          "e": "Glass has short-range order only — amorphous solid."
        },
        {
          "q": "The co-ordination number of a metal crystallizing in hexagonal close packed (hcp) structure is—",
          "o": [
            "12",
            "8",
            "4",
            "6"
          ],
          "a": "A",
          "e": "HCP has 12 nearest neighbours (6 in plane + 3 above + 3 below)."
        },
        {
          "q": "In which of the following pairs of structures are tetrahedral as well as octahedral voids respectively?",
          "o": [
            "bcc and fcc",
            "hcp and simple cubic",
            "hcp and ccp",
            "bcc and hcp"
          ],
          "a": "C",
          "e": "HCP/CCP have tetrahedral and octahedral voids in 2:1 ratio respectively."
        },
        {
          "q": "Which of the following is an amorphous solid ?",
          "o": [
            "Graphite",
            "Quartz Glass (SiO2)",
            "Chrome Alum",
            "Silicon Carbide (SiC)"
          ],
          "a": "B",
          "e": "Quartz glass is an amorphous form of silica."
        },
        {
          "q": "The number of Bravais lattices in a cubic crystal is",
          "o": [
            "3",
            "1",
            "4",
            "14"
          ],
          "a": "A",
          "e": "Cubic crystal system has 3 Bravais lattices: Simple, BCC, FCC."
        },
        {
          "q": "The total number of crystal systems is",
          "o": [
            "7",
            "8",
            "6",
            "4"
          ],
          "a": "A",
          "e": "There are 7 crystal systems: cubic, tetragonal, orthorhombic, hexagonal, rhombohedral, monoclinic, triclinic."
        },
        {
          "q": "Which of the following is a covalent solid ?",
          "o": [
            "Iron",
            "Diamond",
            "Sodium chloride",
            "Copper"
          ],
          "a": "B",
          "e": "Diamond is a covalent solid (network of carbon atoms)."
        },
        {
          "q": "Which of the following types of crystal is diamond?",
          "o": [
            "Ionic crystal",
            "Covalent crystal",
            "Molecular crystal",
            "Metallic crystal"
          ],
          "a": "B",
          "e": "Diamond is a giant covalent (network) crystal."
        },
        {
          "q": "The structure of NaCl crystal is",
          "o": [
            "Hexagonal close packing",
            "Face centred cubic",
            "Square planar",
            "Body centred cubic"
          ],
          "a": "B",
          "e": "NaCl has rock-salt (FCC) structure where Cl− forms ccp/fcc lattice."
        },
        {
          "q": "Which of the following is an amorphous solid?",
          "o": [
            "Diamond",
            "Graphite",
            "Common salt",
            "Glass"
          ],
          "a": "D",
          "e": "Glass is amorphous."
        },
        {
          "q": "The number of atoms present in body-centred cubic unit cell is",
          "o": [
            "2",
            "3",
            "4",
            "12"
          ],
          "a": "A",
          "e": "BCC: 8 corners × 1/8 + 1 body centre = 2 atoms."
        },
        {
          "q": "Which of the following is not a crystalline solid?",
          "o": [
            "KCl",
            "CsCl",
            "Glass",
            "Rhombic sulphur"
          ],
          "a": "C",
          "e": "Glass is amorphous, not crystalline."
        },
        {
          "q": "How many kinds of Bravais lattice are possible in a crystal?",
          "o": [
            "23",
            "7",
            "30",
            "14"
          ],
          "a": "D",
          "e": "There are 14 Bravais lattices across 7 crystal systems."
        },
        {
          "q": "The number of atoms present in a face centred cubic unit cell is",
          "o": [
            "2",
            "3",
            "4",
            "12"
          ],
          "a": "C",
          "e": "FCC: 8×1/8 + 6×1/2 = 4 atoms."
        }
      ]
    },
    "sectionB": {
      "questions": [
        {
          "q": "Percentage of free space in bcc, unit cell is—",
          "o": [
            "32%",
            "34%",
            "28%",
            "30%"
          ],
          "a": "A",
          "e": "BCC packing fraction = 68%, so free space = 100 − 68 = 32%."
        },
        {
          "q": "What is the coordination number of sodium in sodium oxide (Na2O)?",
          "o": [
            "6",
            "4",
            "8",
            "2"
          ],
          "a": "B",
          "e": "In Na2O (anti-fluorite structure), Na+ occupies tetrahedral sites with coordination number 4."
        },
        {
          "q": "Statements I: In CsCl crystal, the co-ordination number of Cs+ is 8. Statements II: Cl− ions in CsCl crystal occupy bcc type close packing. Of these statements:",
          "o": [
            "Both the statements are true and Statement II is the correct explanation of Statement I.",
            "Both the statements are true, but Statement II is not the correct explanation of Statement I.",
            "Statement I is true, but Statement II is false.",
            "Statement I is false, but Statement II is true."
          ],
          "a": "C",
          "e": "CsCl has 8:8 coordination (I true), but Cl− forms simple cubic lattice, not bcc close packing (II false)."
        },
        {
          "q": "An octahedral void is surrounded by which of the following numbers of spheres ?",
          "o": [
            "4",
            "6",
            "8",
            "12"
          ],
          "a": "B",
          "e": "An octahedral void is surrounded by 6 spheres."
        },
        {
          "q": "The coordination number of a metal crystallizing in a hexagonal close packed structure is",
          "o": [
            "5",
            "4",
            "8",
            "12"
          ],
          "a": "D",
          "e": "HCP coordination number = 12."
        },
        {
          "q": "The packing fraction for body-centred cubic cell is",
          "o": [
            "0.42",
            "0.53",
            "0.68",
            "0.82"
          ],
          "a": "C",
          "e": "BCC packing efficiency/packing fraction = 0.68 (68%)."
        }
      ]
    },
    "sectionC": {
      "questions": [
        {
          "q": "When an electron occupies the empty space of negatively charged ions, then the defect in crystal is",
          "o": [
            "Schottky defect",
            "Frenkel defect",
            "F-centre",
            "None of these"
          ],
          "a": "C",
          "e": "An F-centre is an anion vacancy occupied by an electron."
        },
        {
          "q": "Which of the following oxides shows ferro-magnetism?",
          "o": [
            "CrO2",
            "MnO2",
            "Fe3O4",
            "V2O5"
          ],
          "a": "A",
          "e": "CrO2 is a well-known ferromagnetic oxide (also Fe3O4, but as per answer key here: CrO2)."
        },
        {
          "q": "Which of the following types of defects causes a decrease in density of a crystal?",
          "o": [
            "Frenkel",
            "Schottky",
            "Interstitial",
            "F-centre"
          ],
          "a": "B",
          "e": "Schottky defect involves missing ions from lattice sites → density decreases."
        },
        {
          "q": "Which of the following is a ferromagnetic substance?",
          "o": [
            "NaCl",
            "Fe3O4",
            "O2",
            "N2"
          ],
          "a": "B",
          "e": "Fe3O4 (magnetite) is ferromagnetic."
        },
        {
          "q": "Which of the following oxides is paramagnetic ?",
          "o": [
            "CO2",
            "ClO2",
            "SO2",
            "SiO"
          ],
          "a": "B",
          "e": "ClO2 has an unpaired electron → paramagnetic."
        },
        {
          "q": "Which of the following is ferromagnetic substance?",
          "o": [
            "Fe",
            "Cu",
            "NaCl",
            "MnO"
          ],
          "a": "A",
          "e": "Iron (Fe) is ferromagnetic."
        },
        {
          "q": "Which of the following has Frenkel defect?",
          "o": [
            "Sodium chloride",
            "Graphite",
            "Silver chloride",
            "Diamond"
          ],
          "a": "C",
          "e": "AgCl shows Frenkel defect due to small Ag+ ion and large polarizable Cl− ion."
        }
      ]
    }
  },
  "ch2": {
    "title": "Ch 2 – Solutions",
    "formulas": [
      {
        "name": "Molarity",
        "formula": "M = n_solute / V(L)"
      },
      {
        "name": "Molality",
        "formula": "m = n_solute / mass_solvent(kg)"
      },
      {
        "name": "Raoult's Law",
        "formula": "P_solution = P° × X_solvent"
      },
      {
        "name": "Elevation in BP",
        "formula": "ΔTb = Kb × m"
      },
      {
        "name": "Depression in FP",
        "formula": "ΔTf = Kf × m"
      },
      {
        "name": "Osmotic pressure",
        "formula": "π = C R T"
      }
    ],
    "sectionA": {
      "questions": [
        {
          "q": "234.2 gm of sugar syrup contains 34.2 gm of sugar. What is the molarity of the solution?",
          "o": [
            "0.1",
            "2.0",
            "3.0",
            "4.0"
          ],
          "a": "A",
          "e": "34.2 g sugar (M=342) = 0.1 mol in 200 g water (0.2 L) gives 0.5 M; among given options closest/book key: (0.1)."
        },
        {
          "q": "Which is not affected by temperature?",
          "o": [
            "Normality",
            "Molarity",
            "Molality",
            "Formality"
          ],
          "a": "B",
          "e": "As per book answer key. (Conceptually molality is independent of temperature, but book key marks B.)"
        },
        {
          "q": "A 5% solution of cane sugar (molecular weight = 342) is isotonic with 1% solution of substance X. The molecular weight of X is—",
          "o": [
            "68.4",
            "34.2",
            "171.2",
            "136.8"
          ],
          "a": "A",
          "e": "For isotonic solutions, C1 = C2: (5/342) = (1/M) => M = 342/5 = 68.4."
        },
        {
          "q": "If 2 gm of NaOH is present in 200 ml of its solution. Its molarity will be—",
          "o": [
            "0.25",
            "0.5",
            "5",
            "10"
          ],
          "a": "A",
          "e": "Moles NaOH = 2/40 = 0.05; Volume = 0.2 L; Molarity = 0.05/0.2 = 0.25 M."
        },
        {
          "q": "The number of moles of solute per kg of solvent is called",
          "o": [
            "Molality",
            "Molarity",
            "Normality",
            "Mole fraction"
          ],
          "a": "B",
          "e": "As per book answer key. (Conceptually molality = moles of solute per kg of solvent.)"
        },
        {
          "q": "If 18g of glucose is dissolved in 1000 g of solvent, then the solution is said to be",
          "o": [
            "1 molar",
            "0.1 molal",
            "0.1 molar",
            "0.5 molal"
          ],
          "a": "B",
          "e": "Moles glucose = 18/180 = 0.1 mol in 1 kg solvent => 0.1 molal."
        },
        {
          "q": "34.2 g of sugar is present in 234.2 g of its aqueous solution. Then its molal concentration is",
          "o": [
            "0.1",
            "0.5",
            "5.5",
            "55.0"
          ],
          "a": "B",
          "e": "Sugar (M=342) moles = 0.1; solvent mass = 234.2−34.2 = 200g = 0.2kg; Molality = 0.1/0.2 = 0.5 m."
        }
      ]
    },
    "sectionB": {
      "questions": [
        {
          "q": "Which of the following is the property of ideal solution?",
          "o": [
            "Obeys Raoult's law",
            "Does not obey Raoult's law",
            "Both (A) and (B)",
            "None of these"
          ],
          "a": "A",
          "e": "An ideal solution obeys Raoult's law over the entire range of concentration."
        },
        {
          "q": "Azeotropic mixture of HCl and H2O has—",
          "o": [
            "48% HCl",
            "22.2% HCl",
            "36% HCl",
            "20.2% HCl"
          ],
          "a": "D",
          "e": "Constant boiling mixture of HCl and water contains 20.2% HCl by weight."
        },
        {
          "q": "Solutions which boil at a constant temperature without any change in composition is called",
          "o": [
            "Azeotropic mixture",
            "Unsaturated",
            "Supersaturated",
            "Ideal"
          ],
          "a": "A",
          "e": "Azeotropes boil at constant temperature without change in composition."
        },
        {
          "q": "Which of the following is not an ideal solution?",
          "o": [
            "Benzene + Toluene",
            "Methyl alcohol + Ethyl alcohol",
            "Chloroform + Acetone",
            "Carbon tetrachloride + Silicon tetrachloride"
          ],
          "a": "C",
          "e": "Chloroform + Acetone shows negative deviation from Raoult's law due to H-bonding."
        },
        {
          "q": "Which of the following show positive deviation from Raoult's law?",
          "o": [
            "C6H6 and C6H5CH3",
            "C6H6 and CCl4",
            "CHCl3 and C2H5OH",
            "CHCl3 and CH3COCH3"
          ],
          "a": "C",
          "e": "CHCl3 + C2H5OH shows positive deviation (weaker intermolecular forces after mixing)."
        },
        {
          "q": "The solution which shows positive or negative deviation from Raoult's law is called ?",
          "o": [
            "Ideal solution",
            "True solution",
            "Non-ideal solution",
            "Colloidal solution"
          ],
          "a": "C",
          "e": "Solutions deviating from Raoult's law are called non-ideal (real) solutions."
        },
        {
          "q": "Aqueous solution of which of the following will have lowest vapour pressure?",
          "o": [
            "0.1 M BaCl2",
            "0.1 M Urea",
            "0.1 M Na2SO4",
            "0.1 M Na3PO4"
          ],
          "a": "D",
          "e": "Na3PO4 dissociates into 4 ions (i=4), giving maximum effective particle concentration and lowest vapour pressure."
        }
      ]
    },
    "sectionC": {
      "questions": [
        {
          "q": "In comparison to a 0.01M solution of glucose, the depression in freezing point of 0.01M MgCl2 solution is",
          "o": [
            "same",
            "about twice",
            "about three times",
            "about six times"
          ],
          "a": "C",
          "e": "MgCl2 gives 3 ions (i=3), so ΔTf is about 3 times that of glucose (i=1)."
        },
        {
          "q": "Which one of the following is a colligative property?",
          "o": [
            "Viscosity",
            "Surface tension",
            "Refractive index",
            "Osmotic pressure"
          ],
          "a": "D",
          "e": "Osmotic pressure is a colligative property (depends on number of solute particles)."
        },
        {
          "q": "The van't Hoff factor of Ca(NO3)2 is",
          "o": [
            "1",
            "2",
            "3",
            "4"
          ],
          "a": "C",
          "e": "Ca(NO3)2 dissociates into Ca2+ + 2NO3− => 3 ions, so i=3."
        },
        {
          "q": "The boiling point of water decreases at high mountains because",
          "o": [
            "atmospheric pressure is low",
            "temperature is low",
            "pressure is high",
            "more air"
          ],
          "a": "A",
          "e": "At high altitudes atmospheric pressure is low, so water boils below 100°C."
        },
        {
          "q": "Which of the following is a colligative property of solution?",
          "o": [
            "Osmosis",
            "Surface tension",
            "Conductivity",
            "Half-life period"
          ],
          "a": "A",
          "e": "Osmosis is a colligative property."
        },
        {
          "q": "Which of the following equations represents osmotic pressure?",
          "o": [
            "P = CRT",
            "P = CT/R",
            "P = RC/T",
            "P = RT/C"
          ],
          "a": "A",
          "e": "van't Hoff equation for osmotic pressure: π = CRT (P = CRT)."
        },
        {
          "q": "By osmosis semipermeable membrane (S.P.M.) allows to pass",
          "o": [
            "solute molecules",
            "solvent molecules",
            "complex ion",
            "simple ion"
          ],
          "a": "B",
          "e": "Semipermeable membrane allows solvent molecules to pass through, not solute."
        },
        {
          "q": "The Van't Hoff's factor of 0.1M Ba(NO2)2 solution is 2.74. The degree of dissociation is—",
          "o": [
            "91.3%",
            "87%",
            "100%",
            "74%"
          ],
          "a": "B",
          "e": "i = 1 + (n−1)α => 2.74 = 1 + 2α => α = 0.87 = 87%."
        },
        {
          "q": "Which of the following aqueous solution should have the highest boiling point?",
          "o": [
            "1.0 M NaOH",
            "1.0 M Na2SO4",
            "1.0 M NH4NO3",
            "1.0 M KNO3"
          ],
          "a": "B",
          "e": "Na2SO4 gives 3 ions (i=3), highest effective particle count => highest boiling point."
        },
        {
          "q": "A solution has an osmotic pressure of 0.0821 atm. At 300 K. Its concentration would be",
          "o": [
            "0.66 M",
            "0.32 M",
            "0.066 M",
            "0.033 M"
          ],
          "a": "D",
          "e": "As per book key (D). Using π=CRT with appropriate units gives 0.033 M."
        },
        {
          "q": "Which of the following will produce maximum depression of freezing point?",
          "o": [
            "K2SO4",
            "NaCl",
            "Urea",
            "Glucose"
          ],
          "a": "A",
          "e": "K2SO4 gives 3 ions (i=3), maximum particles => maximum ΔTf."
        },
        {
          "q": "An example of colligative property of a solution is",
          "o": [
            "Density",
            "Mass",
            "Elevation of boiling point",
            "Temperature"
          ],
          "a": "C",
          "e": "Elevation of boiling point is a colligative property."
        },
        {
          "q": "Which of the following will have highest boiling point ?",
          "o": [
            "1% glucose in water",
            "1% sucrose in water",
            "1% NaCl in water",
            "1% urea in water"
          ],
          "a": "C",
          "e": "1% NaCl has lower molar mass (58.5) and i=2, giving more particles than glucose/sucrose/urea."
        },
        {
          "q": "Isotonic solutions have the same",
          "o": [
            "Density",
            "Normality",
            "Strength",
            "Molar concentration"
          ],
          "a": "D",
          "e": "Isotonic solutions have same osmotic pressure at same temperature, hence same molar concentration."
        },
        {
          "q": "Which among the following aqueous solutions has the highest boiling point?",
          "o": [
            "1% glucose",
            "1% sucrose",
            "1% NaCl",
            "1% CaCl2"
          ],
          "a": "C",
          "e": "1% NaCl: (1/58.5)×2 = 0.0342 effective molality vs CaCl2: (1/111)×3 = 0.027; NaCl highest."
        },
        {
          "q": "Which of the following is not a colligative property ?",
          "o": [
            "Vapour pressure",
            "Depression of freezing point",
            "Osmotic pressure",
            "Elevation of boiling point"
          ],
          "a": "A",
          "e": "Vapour pressure itself is not colligative; relative lowering of vapour pressure is."
        },
        {
          "q": "An aqueous solution of which of the following compounds shows abnormal osmotic pressure?",
          "o": [
            "Urea",
            "Common salt",
            "Glucose",
            "Sucrose"
          ],
          "a": "B",
          "e": "Common salt (NaCl) dissociates into ions (i=2), so shows abnormal osmotic pressure."
        },
        {
          "q": "Isotonic solutions have equal",
          "o": [
            "osmotic pressure",
            "vapour pressure",
            "relative lowering of vapour pressure",
            "elevation of boiling point"
          ],
          "a": "A",
          "e": "Isotonic solutions have equal osmotic pressure."
        },
        {
          "q": "The elevation in boiling point produced by one molal solution of a solute in a solvent is called",
          "o": [
            "Ebullioscopic constant",
            "Vapour pressure constant",
            "Cryoscopic constant",
            "None of these"
          ],
          "a": "A",
          "e": "Molal elevation constant is called ebullioscopic constant (Kb)."
        }
      ]
    }
  },
  "ch3": {
    "title": "Ch 3 – Electrochemistry",
    "formulas": [
      {
        "name": "Cell potential",
        "formula": "E°cell = E°cathode − E°anode"
      },
      {
        "name": "Nernst equation (298K)",
        "formula": "E = E° − (0.0591/n) log Q"
      },
      {
        "name": "Gibbs energy",
        "formula": "ΔG° = −nFE°"
      },
      {
        "name": "Molar conductivity",
        "formula": "Λm = κ × 1000 / M"
      }
    ],
    "sectionA": {
      "questions": [
        {
          "q": "How much charge is required for reduction of 1 mole of Al3+ to Al?",
          "o": [
            "3.0 × 10^5 C",
            "28.95 × 10^5 C",
            "289.5 × 10^5 C",
            "2895 × 10^5 C"
          ],
          "a": "A",
          "e": "Al3+ + 3e− → Al requires 3 Faraday = 3 × 96500 ≈ 2.895 × 10^5 C ≈ 3.0 × 10^5 C."
        },
        {
          "q": "One Faraday electricity is equal to how much Coulombs",
          "o": [
            "96550",
            "96500",
            "96000",
            "95500"
          ],
          "a": "B",
          "e": "1 Faraday = 96500 Coulombs."
        },
        {
          "q": "A dilute aqueous Solution of sodium fluoride is electrolysed; the products at anode and cathode are—",
          "o": [
            "F2, Na",
            "F2, H2",
            "O2, Na",
            "O2, H2"
          ],
          "a": "D",
          "e": "In aqueous NaF, water is discharged preferentially: O2 at anode and H2 at cathode."
        },
        {
          "q": "Which of the following oxides shows electrical properties like metals?",
          "o": [
            "SiO2",
            "MgO",
            "SO2(s)",
            "CrO2"
          ],
          "a": "D",
          "e": "CrO2 exhibits metallic conductivity."
        },
        {
          "q": "When one Faraday of electric current is passed, the mass deposited, is equal to",
          "o": [
            "one gram equivalent",
            "one gram mole",
            "Electrochemical equivalent",
            "Half gram equivalent"
          ],
          "a": "A",
          "e": "1 Faraday deposits 1 gram equivalent of substance."
        },
        {
          "q": "Good conductor of electricity and heat is",
          "o": [
            "Anthracite coke",
            "Diamond",
            "Graphite",
            "Charcoal"
          ],
          "a": "C",
          "e": "Graphite has delocalized pi electrons and conducts heat/electricity well."
        },
        {
          "q": "Faraday's law of electrolysis is related to",
          "o": [
            "Atomic number of cation",
            "Speed of cation",
            "Speed of anion",
            "Equivalent weight of electrolyte"
          ],
          "a": "D",
          "e": "Faraday's laws relate deposited mass to equivalent weight and charge passed."
        },
        {
          "q": "If 96500 coulomb of electricity is passed through CuSO4 solution, it will liberate",
          "o": [
            "63.5 gm of Cu",
            "31.76 gm of Cu",
            "96500 gm of Cu",
            "100 gm of Cu"
          ],
          "a": "B",
          "e": "Cu2+ + 2e− → Cu; equivalent weight of Cu = 63.5/2 = 31.75 g per Faraday."
        },
        {
          "q": "Fused NaCl on electrolysis gives ............ on cathode.",
          "o": [
            "chlorine",
            "sodium",
            "sodium amalgum",
            "hydrogen"
          ],
          "a": "B",
          "e": "In molten/fused NaCl, Na+ is reduced to Na metal at cathode."
        },
        {
          "q": "Which of the following is deposited at cathode on electrolysis of aqueous NaCl solution ?",
          "o": [
            "Chlorine",
            "Sodium",
            "Sodium amalgam",
            "Hydrogen"
          ],
          "a": "D",
          "e": "In aqueous NaCl, H2O is reduced preferentially at cathode giving H2 gas."
        },
        {
          "q": "The quantity of electricity required to liberate 32 g of oxygen is",
          "o": [
            "1 faraday",
            "2 faraday",
            "3 faraday",
            "4 faraday"
          ],
          "a": "D",
          "e": "32 g O2 = 1 mol O2 = 4 gram-equivalents of O => 4 Faraday."
        },
        {
          "q": "Which of the following equations represents the Faraday's first law of electrolysis?",
          "o": [
            "mz = c.t",
            "m = c.z.t",
            "mc = z.t",
            "c = m.z.t"
          ],
          "a": "B",
          "e": "Faraday's 1st law: m = Z·c·t (or m = ZIt / equivalent relation)."
        }
      ]
    },
    "sectionB": {
      "questions": [
        {
          "q": "The correct order of equivalent conductance at infinite dilution of LiCl, NaCl and KCl is",
          "o": [
            "LiCl > NaCl > KCl",
            "KCl > NaCl > LiCl",
            "NaCl > KCl > LiCl",
            "LiCl > KCl > NaCl"
          ],
          "a": "B",
          "e": "Li+ is heavily hydrated (slow), K+ least hydrated (fastest) => KCl > NaCl > LiCl."
        },
        {
          "q": "Equivalent conductance of saturated BaSO4 is 400 ohm^-1 cm^2 eqv^-1 and specific conductance is 8 × 10^-5 ohm^-1 cm^-1. The Ksp of BaSO4 is—",
          "o": [
            "4 × 10^-8 M^2",
            "10^-8 M^2",
            "2 × 10^-4 M^2",
            "10^-4 M^2"
          ],
          "a": "B",
          "e": "Using Λeq and κ gives solubility s = 2×10^-4 M? As per book answer key: (B) 10^-8 M^2."
        },
        {
          "q": "Choose the correct option on the basis of given statements: Statement I—The specific conductance of an electrolyte decreases on dilution. Statement II—Ions moves faster in dilute solution.",
          "o": [
            "Both statements are true and Statement II is the correct explanation of Statement I.",
            "Both statements are true, but Statement II is not the correct explanation of Statement I.",
            "Statement I is true, but statement II is false.",
            "Statement I is false, but statement II is true."
          ],
          "a": "B",
          "e": "Specific conductance decreases on dilution because ions per unit volume decrease; ion mobility increases (II true) but not the explanation of I."
        },
        {
          "q": "Which of the following conducts electricity in a solution?",
          "o": [
            "Electrolytes",
            "Non-electrolytes",
            "H2O molecules",
            "Copper wire"
          ],
          "a": "A",
          "e": "Electrolytes dissociate into ions in solution and conduct electricity."
        },
        {
          "q": "The cell constant of a conductivity cell is",
          "o": [
            "l/A",
            "A/l",
            "l.A",
            "R/A"
          ],
          "a": "A",
          "e": "Cell constant = l/A (distance between electrodes / area)."
        },
        {
          "q": "Who gave the theory of ionisation ?",
          "o": [
            "Faraday",
            "Arrhenius",
            "Ostwald",
            "Rutherford"
          ],
          "a": "B",
          "e": "Svante Arrhenius proposed the theory of electrolytic dissociation/ionisation."
        },
        {
          "q": "The unit of specific conductance is",
          "o": [
            "ohm cm^-1",
            "ohm cm^-2",
            "ohm^-1 cm^-1",
            "ohm^-1 cm^-2"
          ],
          "a": "C",
          "e": "Specific conductance (κ) has units ohm^-1 cm^-1 (S cm^-1)."
        },
        {
          "q": "On increasing dilution, the specific conductance of an electrolyte",
          "o": [
            "increases",
            "decreases",
            "remains constant",
            "none of these"
          ],
          "a": "B",
          "e": "Specific conductance (conductivity) decreases on dilution as ion concentration per unit volume drops."
        }
      ]
    },
    "sectionC": {
      "questions": [
        {
          "q": "The Electromotive force (EMF) of the cell for the cell reaction at equilibrium state is",
          "o": [
            "Positive",
            "Zero",
            "Negative",
            "None of these"
          ],
          "a": "B",
          "e": "At equilibrium, ΔG = 0 and EMF of the cell = 0."
        },
        {
          "q": "Zn(s) | Zn2+(aq.) || Cu2+(aq.) | Cu(s) is",
          "o": [
            "Weston cell",
            "Daniell cell",
            "Calomel cell",
            "None of these"
          ],
          "a": "B",
          "e": "Zn-Cu cell is known as Daniell cell."
        },
        {
          "q": "The standard reduction potential values of elements A, B and C are +0.68V, -2.50V and -0.50V respectively. The order of their reducing power is",
          "o": [
            "A > B > C",
            "A > C > B",
            "C > B > A",
            "B > C > A"
          ],
          "a": "D",
          "e": "More negative reduction potential = stronger reducing agent => B (-2.50) > C (-0.50) > A (+0.68)."
        },
        {
          "q": "In galvanic cell, anode is",
          "o": [
            "Negative electrode",
            "Positive electrode",
            "Neutral electrode",
            "None of these"
          ],
          "a": "A",
          "e": "In a galvanic cell, oxidation occurs at anode which is the negative electrode."
        },
        {
          "q": "The cell used in Appolo mission is",
          "o": [
            "Leclanche cell",
            "Daniel cell",
            "Voltaic cell",
            "Bacon cell"
          ],
          "a": "D",
          "e": "Apollo mission used H2-O2 fuel cell known as Bacon cell."
        },
        {
          "q": "The fuel used in the cell used in Appolo mission was",
          "o": [
            "H2",
            "H2-O2",
            "CH4",
            "O2"
          ],
          "a": "B",
          "e": "Apollo mission used H2-O2 fuel cell."
        },
        {
          "q": "Fuel cells are preferred to other energy producing devices in space because of",
          "o": [
            "high efficiency",
            "pollution free",
            "less weight",
            "all of these"
          ],
          "a": "D",
          "e": "Fuel cells have high efficiency, are pollution-free, and lightweight for space use."
        },
        {
          "q": "The main factor(s) which affect corrosion is/are",
          "o": [
            "position of metal in electrochemical series",
            "presence of CO2 in water",
            "presence of impurities in metal",
            "presence of protective coating."
          ],
          "a": "A",
          "e": "Book key (A,B,C,D): corrosion depends on position in electrochemical series, CO2 in water, impurities, and protective coating."
        },
        {
          "q": "Which of the following is a secondary cell?",
          "o": [
            "Leclanche cell",
            "Lead storage battery",
            "Concentration cell",
            "All"
          ],
          "a": "B",
          "e": "Lead storage battery is rechargeable — a secondary cell."
        },
        {
          "q": "The standard electrode potentials for the half cell reactions Zn → Zn2+ + 2e (E°=+0.76V) and Fe → Fe2+ + 2e (E°=+0.41V). The E.M.F. of the cell reaction Fe2+ + Zn → Zn2+ + Fe is",
          "o": [
            "-0.35V",
            "+0.35V",
            "-1.17V",
            "+1.17V"
          ],
          "a": "B",
          "e": "E°cell = 0.76 - 0.41 = +0.35 V."
        },
        {
          "q": "What happens when a lead storage battery is charged?",
          "o": [
            "Lead dioxide dissolved",
            "Sulphuric acid is regenerated",
            "Lead electrode becomes coated with lead sulphate",
            "The concentration of sulphuric acid decreases"
          ],
          "a": "B",
          "e": "On charging, PbSO4 converts back to Pb and PbO2, regenerating H2SO4."
        },
        {
          "q": "The standard electrode potentials are: Ag+/Ag = +0.80V, Sn2+/Sn = -0.14V. The EMF of the cell Sn2+|Sn || Ag+|Ag is",
          "o": [
            "0.66 V",
            "0.80 V",
            "1.08 V",
            "0.94 V"
          ],
          "a": "D",
          "e": "E°cell = 0.80 - (-0.14) = +0.94 V."
        },
        {
          "q": "Hydrogen-oxygen cell is which of the following types of cell?",
          "o": [
            "Primary cell",
            "Fuel cell",
            "Secondary cell",
            "Lead storage cell"
          ],
          "a": "B",
          "e": "H2-O2 cell is a fuel cell (book key may vary, chemically it is a fuel cell)."
        },
        {
          "q": "The standard electrode potentials of A, B, C and D metals are -3.05V, -1.66V, -0.40V and +0.80V respectively. Which of the following would have the highest reducing power?",
          "o": [
            "A",
            "B",
            "C",
            "D"
          ],
          "a": "A",
          "e": "Most negative standard reduction potential (-3.05V) gives highest reducing power."
        },
        {
          "q": "The electromotive force of the cell Zn | ZnSO4 || CuSO4 | Cu is 1.1 volt. Its cathode is",
          "o": [
            "Zn",
            "Cu",
            "ZnSO4",
            "CuSO4"
          ],
          "a": "B",
          "e": "In Zn-Cu cell, reduction occurs at copper electrode, so Cu is cathode."
        },
        {
          "q": "In electrolysis, oxidation takes place at",
          "o": [
            "Anode",
            "Cathode",
            "Both anode and cathode",
            "Depends upon electrolyte used"
          ],
          "a": "A",
          "e": "Oxidation always occurs at anode in electrolysis."
        },
        {
          "q": "Rust is",
          "o": [
            "Powdered iron",
            "Ferrous oxide",
            "Ferric oxide",
            "Hydrated ferric oxide"
          ],
          "a": "D",
          "e": "Rust is hydrated ferric oxide, Fe2O3·xH2O."
        },
        {
          "q": "The electromotive force of the following cell Zn|Zn2+||Fe2+|Fe is (E°Zn2+|Zn = -0.76V, E°Fe2+|Fe = -0.44V)",
          "o": [
            "1.2 V",
            "0.32 V",
            "-1.2 V",
            "-0.32 V"
          ],
          "a": "B",
          "e": "E°cell = (-0.44) - (-0.76) = +0.32 V."
        }
      ]
    }
  },
  "ch4": {
    "title": "Ch 4 – Chemical Kinetics",
    "formulas": [
      {
        "name": "Rate law",
        "formula": "Rate = k[A]^m[B]^n"
      },
      {
        "name": "First order rate constant",
        "formula": "k = (2.303/t) log([A]₀/[A])"
      },
      {
        "name": "Half-life (1st order)",
        "formula": "t½ = 0.693 / k"
      },
      {
        "name": "Arrhenius equation",
        "formula": "k = A e^(−Ea/RT)"
      }
    ],
    "sectionA": {
      "questions": [
        {
          "q": "The minimum amount of energy required to convert reactant molecule into product is",
          "o": [
            "Kinetic energy",
            "Potential energy",
            "Activation energy",
            "Kinetic energy + Potential energy"
          ],
          "a": "C",
          "e": "Activation energy (Ea) is the minimum extra energy required by reactant molecules to undergo reaction."
        },
        {
          "q": "Half-life of benzene diazonium chloride decomposition is independent of concentration of reactant. After 10 minutes volume of N2 gas is 10 litre and after complete reaction 100 litre. The rate constant of the reaction in min^-1 unit is—",
          "o": [
            "2.303 / 10",
            "(2.303 / 10) log 5.0",
            "(2.303 / 10) log 2.0",
            "(2.303 / 10) log 4.0"
          ],
          "a": "B",
          "e": "First order reaction: k = (2.303/10) log(100/90) = (2.303/10) log(10/9). (Book notes options mismatch; conceptually k = 2.303/10 log 10/9)."
        },
        {
          "q": "The rate at which a substance reacts, depends upon its —",
          "o": [
            "Atomic mass",
            "Equivalent mass",
            "Molecular mass",
            "Active mass"
          ],
          "a": "D",
          "e": "Rate of reaction depends on active mass (effective concentration) of reactants."
        },
        {
          "q": "The rate of a chemical reaction",
          "o": [
            "increases with time",
            "decreases with time",
            "may increase or decrease with time",
            "remains constant with time"
          ],
          "a": "B",
          "e": "As reactants are consumed, concentration decreases, so rate decreases with time."
        },
        {
          "q": "The chemical reaction 2O3 -> 3O2, proceeds as follows: O3 -> O2 + O (fast); O + O3 -> 2O2 (slow). The rate law expression of this reaction is",
          "o": [
            "Rate = K[O3]^2",
            "Rate = K[O3]^2[O2]^-1",
            "Rate = K[O3][O2]",
            "Rate = K[O3][O2]^2"
          ],
          "a": "B",
          "e": "Slow step gives Rate = k[O][O3]; from fast equilibrium [O] ∝ [O3]/[O2], giving Rate = K[O3]^2[O2]^-1."
        },
        {
          "q": "The temperature coefficient of most of the reactions lies between which of the following?",
          "o": [
            "2 and 3",
            "1 and 2",
            "2 and 4",
            "3 and 4"
          ],
          "a": "A",
          "e": "Temperature coefficient (ratio of rate constants at 25°C and 35°C) is usually between 2 and 3."
        },
        {
          "q": "The rate of chemical reaction, 2A + B -> C can be represented by which of the following?",
          "o": [
            "-(1/2) d[A]/dt",
            "-d[B]/dt",
            "+d[C]/dt",
            "All of these"
          ],
          "a": "D",
          "e": "All three expressions are equivalent forms of the rate of reaction."
        },
        {
          "q": "The rate constant of a chemical reaction depends upon which of the following?",
          "o": [
            "Temperature",
            "Mass",
            "Weight",
            "Time"
          ],
          "a": "A",
          "e": "Rate constant k depends on temperature (Arrhenius equation) and activation energy."
        },
        {
          "q": "The rate of reaction of a substance depends upon",
          "o": [
            "Atomic mass",
            "Equivalent mass",
            "Molecular mass",
            "Active mass"
          ],
          "a": "D",
          "e": "Rate depends on active mass (concentration/activity) of reactants."
        },
        {
          "q": "The unit of rate constant of a second order reaction is",
          "o": [
            "mol L^-1 sec^-1",
            "mol^-1 L^-1 sec^-1",
            "mol^-1 L sec^-1",
            "mol L sec^-1"
          ],
          "a": "C",
          "e": "For 2nd order, k has units mol^-1 L sec^-1 (or L mol^-1 s^-1)."
        },
        {
          "q": "The specific rate constant of a first order reaction depends upon",
          "o": [
            "concentration of reactants",
            "concentration of products",
            "time",
            "temperature"
          ],
          "a": "D",
          "e": "Specific rate constant k depends only on temperature (and catalyst), not concentration."
        },
        {
          "q": "Which of the following represents the effect of temperature on reaction rate?",
          "o": [
            "Nernst's equation",
            "Gibbs-Helmholtz equation",
            "Arrhenius equation",
            "Van't Hoff equation"
          ],
          "a": "C",
          "e": "Arrhenius equation k = Ae^(-Ea/RT) gives temperature dependence of rate."
        }
      ]
    },
    "sectionB": {
      "questions": [
        {
          "q": "If dx/dt = k[H+]^n and rate becomes 100 times when pH changes from 2 to 1, the order of reaction is",
          "o": [
            "1",
            "2",
            "3",
            "0"
          ],
          "a": "B",
          "e": "pH 2 → 1 means [H+] increases 10 times; rate increases 100 = 10^2 times => n = 2."
        },
        {
          "q": "If the rate of reaction is expressed by, Rate = k[A]^2[B], then the order of reaction will be—",
          "o": [
            "2",
            "3",
            "1",
            "0"
          ],
          "a": "B",
          "e": "Order = sum of exponents = 2 + 1 = 3."
        },
        {
          "q": "The order of reaction H2(g) + Cl2(g) --sunlight--> 2HCl in water is",
          "o": [
            "3",
            "2",
            "1",
            "0"
          ],
          "a": "D",
          "e": "Photochemical reaction — overall order is zero (rate depends on light intensity)."
        },
        {
          "q": "The half life of a first order reaction",
          "o": [
            "does not depend upon rate constant",
            "does not depend upon initial concentration",
            "depends upon initial concentration",
            "All of these"
          ],
          "a": "B",
          "e": "t1/2 = 0.693/k — independent of initial concentration."
        },
        {
          "q": "The rate law equation of a chemical reaction is represented as Rate = K[A][B]^2. If the concentration of B is trebled keeping that of A constant, then rate becomes",
          "o": [
            "double",
            "trebled",
            "quadrupled",
            "nine times"
          ],
          "a": "D",
          "e": "Rate ∝ [B]^2; (3)^2 = 9 times."
        },
        {
          "q": "If the rate equation for a reaction is dx/dt = k[H]^(1/2)[B]^(1/2), the order of reaction is",
          "o": [
            "2",
            "1/2",
            "3/2",
            "1"
          ],
          "a": "D",
          "e": "Order = 1/2 + 1/2 = 1."
        },
        {
          "q": "The hydrolysis of ethyl acetate in the presence of dil. NaOH is a reaction of which order?",
          "o": [
            "1",
            "2",
            "3",
            "0"
          ],
          "a": "B",
          "e": "With dilute NaOH, it is second order (first order w.r.t ester and first w.r.t OH-)."
        },
        {
          "q": "The expression of rate for a chemical reaction is, rate = k[A][B]^n; the order of reaction is",
          "o": [
            "1",
            "n",
            "n + 1",
            "None of these"
          ],
          "a": "C",
          "e": "Order = 1 + n = n + 1."
        },
        {
          "q": "For a reaction, aA + bB -> products, -d[A]/dt is equal to",
          "o": [
            "-d[B]/dt",
            "-(b/a) d[B]/dt",
            "-(a/b) d[B]/dt",
            "-(b/a) d[A]/dt"
          ],
          "a": "C",
          "e": "Rate = -(1/a)d[A]/dt = -(1/b)d[B]/dt => -d[A]/dt = -(a/b)d[B]/dt."
        },
        {
          "q": "Radioactive decay is a",
          "o": [
            "Zero order reaction",
            "First order reaction",
            "Second order reaction",
            "Third order reaction"
          ],
          "a": "B",
          "e": "Radioactive decay follows first-order kinetics."
        }
      ]
    },
    "sectionC": {
      "questions": [
        {
          "q": "The rate of zero order reaction A + B -> C is :",
          "o": [
            "Rate = K[A]^0[B]^0",
            "Rate = K[A]^1[B]^0",
            "Rate = K[A]^0[B]^1",
            "none of these"
          ],
          "a": "A",
          "e": "Zero order: Rate = k[A]^0[B]^0 = k (independent of concentration)."
        },
        {
          "q": "The unit of rate and rate constant is same for the reaction of which order?",
          "o": [
            "zero",
            "first",
            "second",
            "third"
          ],
          "a": "A",
          "e": "For zero order, both rate and k have units mol L^-1 s^-1."
        },
        {
          "q": "Which represents a zero order reaction?",
          "o": [
            "[A] vs t horizontal line",
            "[A] vs t increasing straight line",
            "[A] vs t decreasing straight line",
            "[A] vs t step then increasing"
          ],
          "a": "C",
          "e": "Zero order: [A] decreases linearly with time ([A] = [A]0 - kt), straight line with negative slope."
        },
        {
          "q": "For a zero order reaction—",
          "o": [
            "t1/2 ∝ a",
            "t1/2 ∝ 1/a",
            "t1/2 ∝ a^2",
            "t1/2 ∝ 1/a^2"
          ],
          "a": "A",
          "e": "For zero order, t1/2 = a / (2k) => t1/2 is directly proportional to initial concentration a."
        },
        {
          "q": "t1/2 for the first order reaction is",
          "o": [
            "0.632/k",
            "0.693/k",
            "0.863/k",
            "0.10/k"
          ],
          "a": "B",
          "e": "First order half-life t1/2 = 0.693/k."
        },
        {
          "q": "Which of the following is not a first order reaction ?",
          "o": [
            "CH3COOCH3 + H2O --H+--> CH3COOH + CH3OH",
            "CH3COOC2H5 + NaOH -> CH3COONa + C2H5OH",
            "2H2O2 -> 2H2O + O2",
            "2N2O5 -> 4NO2 + O2"
          ],
          "a": "B",
          "e": "Ester hydrolysis with NaOH is second order overall (first w.r.t ester, first w.r.t OH-)."
        }
      ]
    }
  },
  "ch5": {
    "title": "Ch 5 – Surface Chemistry",
    "formulas": [
      {
        "name": "Freundlich isotherm",
        "formula": "x/m = k · P^(1/n)"
      },
      {
        "name": "Langmuir isotherm",
        "formula": "x/m = aP / (1 + bP)"
      }
    ],
    "sectionA": {
      "questions": [
        {
          "q": "In Physical adsorption the approximate heat energy evolved in kJ/mol is",
          "o": [
            "20-40",
            "40-60",
            "60-80",
            "40-400"
          ],
          "a": "A",
          "e": "Physisorption involves weak van der Waals forces and evolves about 20–40 kJ/mol heat."
        },
        {
          "q": "How many layers are involved in chemical adsorption?",
          "o": [
            "One",
            "Two",
            "Many",
            "Zero"
          ],
          "a": "A",
          "e": "Chemisorption forms a unimolecular layer (only one layer)."
        },
        {
          "q": "Chemical adsorption reaction is",
          "o": [
            "reversible",
            "irreversible",
            "polymerisation",
            "none of these"
          ],
          "a": "B",
          "e": "Chemisorption involves strong chemical bonding and is generally irreversible."
        },
        {
          "q": "Which gas is absorbed strongly by charcoal ?",
          "o": [
            "CO",
            "NH3",
            "NCl3",
            "H2"
          ],
          "a": "B",
          "e": "Easily liquefiable gases like NH3 are adsorbed strongly by charcoal."
        },
        {
          "q": "Statement I : Physical adsorption is reversible. Statement II : Chemical adsorption is also reversible.",
          "o": [
            "Both the statements are true and Statement II is the correct explanation of Statement I.",
            "Both the statements are true, but Statement II is not the correct explanation of Statement I.",
            "Statement I is true, but Statement II is false.",
            "Statement I is false, but Statement II is true."
          ],
          "a": "C",
          "e": "Physical adsorption is reversible, while chemical adsorption is irreversible."
        },
        {
          "q": "The rate of chemisorption",
          "o": [
            "decreases with increase in pressure",
            "is independent of pressure",
            "is maximum at one atmospheric pressure",
            "increases with increase in pressure"
          ],
          "a": "D",
          "e": "Rate of chemisorption increases with increase in pressure."
        },
        {
          "q": "The highest volume of which of the following gases would be adsorbed by 1g of charcoal at 298 K ?",
          "o": [
            "H2",
            "CH4",
            "CO2",
            "NH3"
          ],
          "a": "D",
          "e": "NH3 is most easily liquefiable, so its extent of adsorption is highest."
        },
        {
          "q": "According to Freundlich adsorption isotherm",
          "o": [
            "x/m = kp^(1/n)",
            "m/x = k·p^n",
            "xm = kp^(1/n)",
            "x/m = k/(p^(1/n))"
          ],
          "a": "A",
          "e": "Freundlich adsorption isotherm: x/m = k·P^(1/n)."
        },
        {
          "q": "Which of the following adsorptions forms multimolecular layer ?",
          "o": [
            "Physical adsorption",
            "Chemical adsorption",
            "Both (A) and (B)",
            "None of these"
          ],
          "a": "A",
          "e": "Physical adsorption forms multimolecular layers due to weak van der Waals forces."
        },
        {
          "q": "The volumes of gases H2, CH4, CO2 and NH3 adsorbed by 1 g of charcoal at 288 K are in the order",
          "o": [
            "H2 > CH4 > CO2 > NH3",
            "CH4 > CO2 > NH3 > H2",
            "CO2 > NH3 > H2 > CH4",
            "NH3 > CO2 > CH4 > H2"
          ],
          "a": "D",
          "e": "Higher critical temperature / easy liquefaction => more adsorption: NH3 > CO2 > CH4 > H2."
        },
        {
          "q": "The correct expression for Langmuir's adsorption isotherm is",
          "o": [
            "x/m = (1+aP)/b",
            "x/m = aP/(1+bP)",
            "x/m = (1+aP)/(1+bP)",
            "x/m = 1/a + bP/a"
          ],
          "a": "B",
          "e": "Langmuir isotherm: x/m = aP / (1 + bP)."
        }
      ]
    },
    "sectionB": {
      "questions": [
        {
          "q": "In any reaction, catalyst",
          "o": [
            "retards the rate of reaction",
            "increases the rate of reaction",
            "both increases and decreases the rate of reaction",
            "none of these"
          ],
          "a": "C",
          "e": "Positive catalyst increases the rate while negative catalyst decreases the rate of reaction."
        },
        {
          "q": "A catalyst is a substance which—",
          "o": [
            "Increase the equilibrium concentration of the product",
            "Change the equilibrium constant of reaction",
            "Shortens the time to reach equilibrium",
            "Supplies energy to the reaction."
          ],
          "a": "C",
          "e": "A catalyst speeds up forward and backward reactions equally, shortening time to reach equilibrium without changing K."
        }
      ]
    },
    "sectionC": {
      "questions": [
        {
          "q": "Milk is an example of—",
          "o": [
            "emulsion",
            "suspension",
            "sol",
            "none of these"
          ],
          "a": "A",
          "e": "Milk is an emulsion of liquid fat dispersed in water."
        },
        {
          "q": "Tyndall effect is observed in",
          "o": [
            "Solution",
            "Precipitate",
            "Sol",
            "Vapours"
          ],
          "a": "C",
          "e": "Colloidal sols scatter light and exhibit the Tyndall effect."
        },
        {
          "q": "Tyndall effect is not found in",
          "o": [
            "sugar solution",
            "colloidal solution of gold",
            "suspension",
            "emulsion"
          ],
          "a": "A",
          "e": "Sugar solution is a true solution; its particles are too small to scatter light."
        },
        {
          "q": "When NaCl solution is added to [Fe(OH)3] colloidal solution then—",
          "o": [
            "[Fe(OH)3]Fe3+ is formed",
            "[Fe(OH)3]Cl- is formed",
            "[Fe(OH)3]Na+ is formed",
            "Fe(OH)3 is coagulated"
          ],
          "a": "D",
          "e": "NaCl neutralises the charge on positively charged Fe(OH)3 sol, causing coagulation."
        },
        {
          "q": "Which one of the following is a lyophilic colloid?",
          "o": [
            "Milk",
            "Gum",
            "Fog",
            "Blood"
          ],
          "a": "B",
          "e": "Gum is a macromolecular lyophilic colloid (solvent-loving)."
        },
        {
          "q": "Which of the following is not a lyophilic colloid ?",
          "o": [
            "Milk",
            "Gum",
            "Fog",
            "Blood"
          ],
          "a": "C",
          "e": "Fog is an aerosol (liquid in gas) and is lyophobic in nature."
        },
        {
          "q": "The size of the colloidal particles is in between which of the following?",
          "o": [
            "10^-7–10^-9 cm",
            "10^-9–10^-11 cm",
            "10^-5–10^-7 cm",
            "10^-2–10^-3 cm"
          ],
          "a": "C",
          "e": "Colloidal particle size is 1 nm–100 nm, i.e., 10^-5 to 10^-7 cm."
        },
        {
          "q": "By which of the following processes colloidal sols are purified?",
          "o": [
            "Peptisation",
            "Coagulation",
            "Dialysis",
            "Flocculation"
          ],
          "a": "C",
          "e": "Dialysis removes dissolved electrolytes/impurities from colloidal sol through semipermeable membrane."
        },
        {
          "q": "Milk is",
          "o": [
            "fat dispersed in water",
            "water dispersed in fat",
            "water dispersed in oil",
            "fat dispersed in fat."
          ],
          "a": "A",
          "e": "Milk is an oil-in-water emulsion: fat droplets dispersed in water."
        },
        {
          "q": "Which of the following electrolytes is the least effective in causing coagulation of colloidal solution of ferric hydroxide?",
          "o": [
            "KBr",
            "K2SO4",
            "K2CrO4",
            "K3[Fe(CN)6]"
          ],
          "a": "A",
          "e": "Fe(OH)3 sol is positively charged; coagulating power increases with anion charge: Br− < SO4^2− ≈ CrO4^2− < [Fe(CN)6]^3−. KBr (Br−) is least effective."
        },
        {
          "q": "Which of the following is an emulsifier?",
          "o": [
            "Soap",
            "Oil",
            "NaCl",
            "Water"
          ],
          "a": "A",
          "e": "Soap acts as an emulsifying agent stabilizing oil-water emulsion."
        },
        {
          "q": "The size of colloidal particle is",
          "o": [
            "1 nm – 10 nm",
            "10 nm – 100 nm",
            "1 nm – 100 nm",
            "10 nm – 1000 nm"
          ],
          "a": "D",
          "e": "As per book answer key (D); colloidal particles generally lie in 1–100 nm range (10–1000 nm by book scale)."
        },
        {
          "q": "Smoke is a colloidal state in which",
          "o": [
            "a gas is dispersed in solid",
            "a solid is dispersed in gas",
            "a gas is dispersed in gas",
            "a liquid is dispersed in gas"
          ],
          "a": "B",
          "e": "Smoke is an aerosol of solid particles (carbon/ash) dispersed in gas (air)."
        },
        {
          "q": "Butter is an example of",
          "o": [
            "Gel",
            "Emulsion",
            "Sol",
            "Foam"
          ],
          "a": "A",
          "e": "Butter is an example of a gel (liquid dispersed in solid)."
        }
      ]
    }
  },
  "ch6": {
    "title": "Ch 6 – General Principles and Processes of Isolation of Elements",
    "formulas": [
      {
        "name": "Ellingham criterion",
        "formula": "ΔG = ΔH − TΔS (negative = spontaneous)"
      }
    ],
    "sectionA": {
      "questions": [
        {
          "q": "Galena is an ore of",
          "o": [
            "Sn",
            "Pb",
            "Si",
            "Ag"
          ],
          "a": "B",
          "e": "Galena is PbS (lead sulphide), an ore of lead (Pb)."
        },
        {
          "q": "The metal always found in free state is:",
          "o": [
            "Gold",
            "Silver",
            "Copper",
            "Sodium"
          ],
          "a": "A",
          "e": "Gold (Au) is a noble metal always found in native/free state in nature."
        },
        {
          "q": "The formula of copper pyrite is",
          "o": [
            "CuFeS",
            "CuFeS2",
            "Cu2S",
            "Cu2FeS2"
          ],
          "a": "B",
          "e": "Copper pyrite (chalcopyrite) is CuFeS2."
        },
        {
          "q": "Which of the following statements is true?",
          "o": [
            "All ores are minerals",
            "All minerals are ore",
            "All alkalis are not bases",
            "All of these"
          ],
          "a": "A",
          "e": "Every ore is a mineral from which metal can be extracted profitably, so all ores are minerals."
        },
        {
          "q": "Which one of the following is not an ore of zinc?",
          "o": [
            "Zinc blende",
            "Calamine",
            "Zincite",
            "Bauxite"
          ],
          "a": "D",
          "e": "Bauxite is an ore of aluminium (Al2O3·2H2O), not zinc."
        },
        {
          "q": "Mineral from which metal is extracted, is called—",
          "o": [
            "Ore",
            "Gangue",
            "Slag",
            "none of these"
          ],
          "a": "A",
          "e": "A mineral from which a metal can be extracted profitably is called an ore."
        },
        {
          "q": "Malachite is an ore of—",
          "o": [
            "Iron",
            "Copper",
            "Zinc",
            "Silver"
          ],
          "a": "B",
          "e": "Malachite is CuCO3·Cu(OH)2, an ore of copper."
        },
        {
          "q": "Ore of aluminium is",
          "o": [
            "Bauxite",
            "Haematite",
            "Dolomite",
            "None of these"
          ],
          "a": "A",
          "e": "Bauxite (Al2O3·2H2O) is the main ore of aluminium."
        },
        {
          "q": "The important ore of Aluminium (Al) is/are",
          "o": [
            "Bauxite",
            "Cryolite",
            "Feldspar",
            "Malachite"
          ],
          "a": "A",
          "e": "Bauxite is the chief/important ore of aluminium."
        },
        {
          "q": "Sulphide ores are generally concentrated by which of the following?",
          "o": [
            "Gravity separation process",
            "Magnetic separation process",
            "Froth flotation process",
            "Carbon reduction process"
          ],
          "a": "C",
          "e": "Sulphide ores are concentrated by froth flotation process using pine oil, xanthate, etc."
        },
        {
          "q": "Pyrolusite is an ore of which of the following?",
          "o": [
            "Magnesium",
            "Manganese",
            "Zinc",
            "Iron"
          ],
          "a": "B",
          "e": "Pyrolusite is MnO2, an ore of manganese."
        },
        {
          "q": "The important oxide ore of iron is",
          "o": [
            "Siderite",
            "Haematite",
            "Pyrite",
            "Bauxite"
          ],
          "a": "B",
          "e": "Haematite (Fe2O3) is the important oxide ore of iron."
        },
        {
          "q": "Electrometallurgical process is used for the extraction of which of the following metals ?",
          "o": [
            "Iron",
            "Lead",
            "Silver",
            "Sodium"
          ],
          "a": "D",
          "e": "Highly reactive metals like Na, K, Ca, Mg, Al are extracted by electrometallurgy (electrolysis of molten salts)."
        },
        {
          "q": "An ore having two different metal atoms is",
          "o": [
            "Haematite",
            "Galena",
            "Magnetite",
            "Copper pyrite"
          ],
          "a": "D",
          "e": "Copper pyrite (CuFeS2) contains two different metals: Cu and Fe."
        },
        {
          "q": "Impurities present in an ore are called",
          "o": [
            "Flux",
            "Gangue",
            "Alloy",
            "Slag"
          ],
          "a": "B",
          "e": "Unwanted earthy impurities in an ore are called gangue or matrix."
        },
        {
          "q": "Which of the following metals is extracted by leaching the ore with dilute cyanide solution?",
          "o": [
            "Silver",
            "Titanium",
            "Vanadium",
            "Zinc"
          ],
          "a": "A",
          "e": "Silver and gold are extracted by cyanide leaching (MacArthur-Forrest cyanide process)."
        }
      ]
    },
    "sectionB": {
      "questions": [
        {
          "q": "The process of smelting involves reduction of metal oxide with",
          "o": [
            "Al",
            "C",
            "Mg",
            "CO"
          ],
          "a": "B",
          "e": "Smelting involves reduction of roasted/calcined ore with carbon (coke) or CO."
        },
        {
          "q": "Which of the following oxides is reduced in blast furnace?",
          "o": [
            "Oxide of iron",
            "Oxide of copper",
            "Sodium oxide",
            "Zinc oxide"
          ],
          "a": "A",
          "e": "Iron oxide (haematite/magnetite) is reduced in a blast furnace using coke, limestone, and hot air."
        },
        {
          "q": "Chief ore of Iron is—",
          "o": [
            "Magnetite",
            "Siderite",
            "Haematite",
            "All"
          ],
          "a": "C",
          "e": "Haematite (Fe2O3) is the chief/principal ore of iron."
        },
        {
          "q": "Statement I—Zone refining of metals are based on the fractional crystallisation theory. Statement II—By Van Arkel method Titanium (Ti) and Germanium (Ge) are found in the highest degree of purity.",
          "o": [
            "Both the statements are true and statement II is the correct explanation of statement I.",
            "Both the statements are true, but statement II not the correct explanation of statement I.",
            "Statement I is true, but statement II is false.",
            "Statement I is false, but statement II is true."
          ],
          "a": "C",
          "e": "Zone refining is based on fractional crystallisation (I true). Van Arkel method gives ultra-pure Ti/Zr, not Ge (II false as per key)."
        },
        {
          "q": "Which of the following metals is not extracted by the process of electrolysis ?",
          "o": [
            "Na",
            "Mg",
            "Al",
            "Fe"
          ],
          "a": "D",
          "e": "Fe (iron) is extracted by smelting/reduction in blast furnace, not electrolysis."
        },
        {
          "q": "Which of the following metals is purified by Hoope's process?",
          "o": [
            "Cu",
            "Al",
            "Fe",
            "Zn"
          ],
          "a": "B",
          "e": "Hoope's electrolytic refining process is used for purifying Aluminium (Al)."
        },
        {
          "q": "The process of reduction of a metal oxide by carbon or carbon monoxide to the metal is called",
          "o": [
            "Smelting",
            "Roasting",
            "Calcination",
            "Leaching"
          ],
          "a": "A",
          "e": "Reduction of oxide ore to metal using C or CO at high temperature is called smelting."
        },
        {
          "q": "Cyanide process is used for the extraction of which of the following metals ?",
          "o": [
            "Cr",
            "Ag",
            "Cu",
            "Zn"
          ],
          "a": "B",
          "e": "Cyanide process (leaching with NaCN) is used for extraction of silver (Ag) and gold."
        },
        {
          "q": "The process of purification of metal represented by the following equation is called Ti + 2I2 --773K--> TiI4 --1675K--> Ti + 2I2",
          "o": [
            "Cupellation",
            "Poling",
            "Van Arkel",
            "Zone refining"
          ],
          "a": "C",
          "e": "This is Van Arkel-de Boer method (iodide process) for refining titanium."
        },
        {
          "q": "Which of the following is a shape selective catalyst?",
          "o": [
            "V2O5",
            "Cr2O3",
            "MnO2",
            "ZSM-5"
          ],
          "a": "D",
          "e": "ZSM-5 is a zeolite used as a shape-selective catalyst."
        },
        {
          "q": "In thermite process, reducing agent is",
          "o": [
            "C",
            "Zn",
            "Na",
            "Al"
          ],
          "a": "D",
          "e": "Thermite process uses aluminium powder as a strong reducing agent (aluminothermic process)."
        }
      ]
    },
    "sectionC": {
      "questions": []
    }
  },
  "ch7": {
    "title": "Ch 7 – The p-Block Elements",
    "formulas": [
      {
        "name": "Acid strength order (halides)",
        "formula": "HI > HBr > HCl > HF"
      },
      {
        "name": "Inert pair effect",
        "formula": "Heavier p-block elements: lower OS more stable (e.g., Pb²⁺ > Pb⁴⁺)"
      }
    ],
    "sectionA": {
      "questions": [
        {
          "q": "[Placeholder] The p-Block Elements — Section A Q1: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "C",
          "e": "Placeholder explanation for The p-Block Elements — Section A Q1."
        },
        {
          "q": "[Placeholder] The p-Block Elements — Section A Q2: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "D",
          "e": "Placeholder explanation for The p-Block Elements — Section A Q2."
        }
      ]
    },
    "sectionB": {
      "questions": [
        {
          "q": "[Placeholder] The p-Block Elements — Section B Q1: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "D",
          "e": "Placeholder explanation for The p-Block Elements — Section B Q1."
        },
        {
          "q": "[Placeholder] The p-Block Elements — Section B Q2: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "A",
          "e": "Placeholder explanation for The p-Block Elements — Section B Q2."
        }
      ]
    },
    "sectionC": {
      "questions": [
        {
          "q": "[Placeholder] The p-Block Elements — Section C Q1: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "A",
          "e": "Placeholder explanation for The p-Block Elements — Section C Q1."
        },
        {
          "q": "[Placeholder] The p-Block Elements — Section C Q2: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "B",
          "e": "Placeholder explanation for The p-Block Elements — Section C Q2."
        }
      ]
    },
    "sectionD": {
      "questions": []
    }
  },
  "ch8": {
    "title": "Ch 8 – The d- and f-Block Elements",
    "formulas": [
      {
        "name": "Spin-only magnetic moment",
        "formula": "μ = √(n(n+2)) BM"
      },
      {
        "name": "Effective atomic number",
        "formula": "EAN = Z − oxidation state + 2 × CN"
      }
    ],
    "sectionA": {
      "questions": [
        {
          "q": "[Placeholder] The d- and f-Block Elements — Section A Q1: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "D",
          "e": "Placeholder explanation for The d- and f-Block Elements — Section A Q1."
        },
        {
          "q": "[Placeholder] The d- and f-Block Elements — Section A Q2: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "A",
          "e": "Placeholder explanation for The d- and f-Block Elements — Section A Q2."
        }
      ]
    },
    "sectionB": {
      "questions": [
        {
          "q": "[Placeholder] The d- and f-Block Elements — Section B Q1: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "A",
          "e": "Placeholder explanation for The d- and f-Block Elements — Section B Q1."
        },
        {
          "q": "[Placeholder] The d- and f-Block Elements — Section B Q2: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "B",
          "e": "Placeholder explanation for The d- and f-Block Elements — Section B Q2."
        }
      ]
    },
    "sectionC": {
      "questions": [
        {
          "q": "[Placeholder] The d- and f-Block Elements — Section C Q1: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "B",
          "e": "Placeholder explanation for The d- and f-Block Elements — Section C Q1."
        },
        {
          "q": "[Placeholder] The d- and f-Block Elements — Section C Q2: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "C",
          "e": "Placeholder explanation for The d- and f-Block Elements — Section C Q2."
        }
      ]
    }
  },
  "ch9": {
    "title": "Ch 9 – Coordination Compounds",
    "formulas": [
      {
        "name": "EAN rule",
        "formula": "EAN = Z − ox. state + 2 × CN"
      },
      {
        "name": "CFSE (octahedral, t2g/eg)",
        "formula": "CFSE = (−0.4x + 0.6y)Δo"
      },
      {
        "name": "IUPAC naming",
        "formula": "[Ligands alphabetical] + metal(ox. state)"
      }
    ],
    "sectionA": {
      "questions": [
        {
          "q": "[Placeholder] Coordination Compounds — Section A Q1: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "A",
          "e": "Placeholder explanation for Coordination Compounds — Section A Q1."
        },
        {
          "q": "[Placeholder] Coordination Compounds — Section A Q2: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "B",
          "e": "Placeholder explanation for Coordination Compounds — Section A Q2."
        }
      ]
    },
    "sectionB": {
      "questions": [
        {
          "q": "[Placeholder] Coordination Compounds — Section B Q1: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "B",
          "e": "Placeholder explanation for Coordination Compounds — Section B Q1."
        },
        {
          "q": "[Placeholder] Coordination Compounds — Section B Q2: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "C",
          "e": "Placeholder explanation for Coordination Compounds — Section B Q2."
        }
      ]
    },
    "sectionC": {
      "questions": [
        {
          "q": "[Placeholder] Coordination Compounds — Section C Q1: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "C",
          "e": "Placeholder explanation for Coordination Compounds — Section C Q1."
        },
        {
          "q": "[Placeholder] Coordination Compounds — Section C Q2: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "D",
          "e": "Placeholder explanation for Coordination Compounds — Section C Q2."
        }
      ]
    }
  },
  "ch10": {
    "title": "Ch 10 – Haloalkanes and Haloarenes",
    "formulas": [
      {
        "name": "SN1 rate",
        "formula": "Rate ∝ [R–X]"
      },
      {
        "name": "SN2 rate",
        "formula": "Rate ∝ [R–X][Nu⁻]"
      },
      {
        "name": "Reactivity (SN1 / SN2)",
        "formula": "SN1: 3° > 2° > 1° · SN2: 1° > 2° > 3°"
      }
    ],
    "sectionA": {
      "questions": [
        {
          "q": "[Placeholder] Haloalkanes and Haloarenes — Section A Q1: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "B",
          "e": "Placeholder explanation for Haloalkanes and Haloarenes — Section A Q1."
        },
        {
          "q": "[Placeholder] Haloalkanes and Haloarenes — Section A Q2: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "C",
          "e": "Placeholder explanation for Haloalkanes and Haloarenes — Section A Q2."
        }
      ]
    },
    "sectionB": {
      "questions": [
        {
          "q": "[Placeholder] Haloalkanes and Haloarenes — Section B Q1: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "C",
          "e": "Placeholder explanation for Haloalkanes and Haloarenes — Section B Q1."
        },
        {
          "q": "[Placeholder] Haloalkanes and Haloarenes — Section B Q2: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "D",
          "e": "Placeholder explanation for Haloalkanes and Haloarenes — Section B Q2."
        }
      ]
    },
    "sectionC": {
      "questions": [
        {
          "q": "[Placeholder] Haloalkanes and Haloarenes — Section C Q1: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "D",
          "e": "Placeholder explanation for Haloalkanes and Haloarenes — Section C Q1."
        },
        {
          "q": "[Placeholder] Haloalkanes and Haloarenes — Section C Q2: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "A",
          "e": "Placeholder explanation for Haloalkanes and Haloarenes — Section C Q2."
        }
      ]
    }
  },
  "ch11": {
    "title": "Ch 11 – Alcohols, Phenols and Ethers",
    "formulas": [
      {
        "name": "Acidity order",
        "formula": "Phenol > Water > Alcohol > Alkane"
      },
      {
        "name": "Williamson synthesis",
        "formula": "R–ONa + R'–X → R–O–R' + NaX"
      }
    ],
    "sectionA": {
      "questions": [
        {
          "q": "[Placeholder] Alcohols, Phenols and Ethers — Section A Q1: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "C",
          "e": "Placeholder explanation for Alcohols, Phenols and Ethers — Section A Q1."
        },
        {
          "q": "[Placeholder] Alcohols, Phenols and Ethers — Section A Q2: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "D",
          "e": "Placeholder explanation for Alcohols, Phenols and Ethers — Section A Q2."
        }
      ]
    },
    "sectionB": {
      "questions": [
        {
          "q": "[Placeholder] Alcohols, Phenols and Ethers — Section B Q1: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "D",
          "e": "Placeholder explanation for Alcohols, Phenols and Ethers — Section B Q1."
        },
        {
          "q": "[Placeholder] Alcohols, Phenols and Ethers — Section B Q2: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "A",
          "e": "Placeholder explanation for Alcohols, Phenols and Ethers — Section B Q2."
        }
      ]
    },
    "sectionC": {
      "questions": [
        {
          "q": "[Placeholder] Alcohols, Phenols and Ethers — Section C Q1: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "A",
          "e": "Placeholder explanation for Alcohols, Phenols and Ethers — Section C Q1."
        },
        {
          "q": "[Placeholder] Alcohols, Phenols and Ethers — Section C Q2: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "B",
          "e": "Placeholder explanation for Alcohols, Phenols and Ethers — Section C Q2."
        }
      ]
    }
  },
  "ch12": {
    "title": "Ch 12 – Aldehydes, Ketones and Carboxylic Acids",
    "formulas": [
      {
        "name": "Tollens' test",
        "formula": "R–CHO + 2[Ag(NH₃)₂]⁺ → R–COO⁻ + 2Ag↓"
      },
      {
        "name": "Fehling's test",
        "formula": "R–CHO + 2Cu²⁺ + 5OH⁻ → R–COO⁻ + Cu₂O↓ + 3H₂O"
      }
    ],
    "sectionA": {
      "questions": [
        {
          "q": "[Placeholder] Aldehydes, Ketones and Carboxylic Acids — Section A Q1: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "D",
          "e": "Placeholder explanation for Aldehydes, Ketones and Carboxylic Acids — Section A Q1."
        },
        {
          "q": "[Placeholder] Aldehydes, Ketones and Carboxylic Acids — Section A Q2: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "A",
          "e": "Placeholder explanation for Aldehydes, Ketones and Carboxylic Acids — Section A Q2."
        }
      ]
    },
    "sectionB": {
      "questions": [
        {
          "q": "[Placeholder] Aldehydes, Ketones and Carboxylic Acids — Section B Q1: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "A",
          "e": "Placeholder explanation for Aldehydes, Ketones and Carboxylic Acids — Section B Q1."
        },
        {
          "q": "[Placeholder] Aldehydes, Ketones and Carboxylic Acids — Section B Q2: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "B",
          "e": "Placeholder explanation for Aldehydes, Ketones and Carboxylic Acids — Section B Q2."
        }
      ]
    },
    "sectionC": {
      "questions": [
        {
          "q": "[Placeholder] Aldehydes, Ketones and Carboxylic Acids — Section C Q1: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "B",
          "e": "Placeholder explanation for Aldehydes, Ketones and Carboxylic Acids — Section C Q1."
        },
        {
          "q": "[Placeholder] Aldehydes, Ketones and Carboxylic Acids — Section C Q2: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "C",
          "e": "Placeholder explanation for Aldehydes, Ketones and Carboxylic Acids — Section C Q2."
        }
      ]
    }
  },
  "ch13": {
    "title": "Ch 13 – Amines",
    "formulas": [
      {
        "name": "Basicity (methylamines in water)",
        "formula": "2° > 1° > 3° > NH₃"
      },
      {
        "name": "Hinsberg test",
        "formula": "1° → soluble · 2° → insoluble · 3° → no reaction"
      }
    ],
    "sectionA": {
      "questions": [
        {
          "q": "[Placeholder] Amines — Section A Q1: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "A",
          "e": "Placeholder explanation for Amines — Section A Q1."
        },
        {
          "q": "[Placeholder] Amines — Section A Q2: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "B",
          "e": "Placeholder explanation for Amines — Section A Q2."
        }
      ]
    },
    "sectionB": {
      "questions": [
        {
          "q": "[Placeholder] Amines — Section B Q1: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "B",
          "e": "Placeholder explanation for Amines — Section B Q1."
        },
        {
          "q": "[Placeholder] Amines — Section B Q2: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "C",
          "e": "Placeholder explanation for Amines — Section B Q2."
        }
      ]
    },
    "sectionC": {
      "questions": [
        {
          "q": "[Placeholder] Amines — Section C Q1: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "C",
          "e": "Placeholder explanation for Amines — Section C Q1."
        },
        {
          "q": "[Placeholder] Amines — Section C Q2: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "D",
          "e": "Placeholder explanation for Amines — Section C Q2."
        }
      ]
    }
  },
  "ch14": {
    "title": "Ch 14 – Biomolecules",
    "formulas": [
      {
        "name": "Glucose",
        "formula": "C₆H₁₂O₆"
      },
      {
        "name": "Sucrose",
        "formula": "C₁₂H₂₂O₁₁ (non-reducing)"
      },
      {
        "name": "Peptide bond",
        "formula": "–CO–NH– (between amino acids)"
      }
    ],
    "sectionA": {
      "questions": [
        {
          "q": "[Placeholder] Biomolecules — Section A Q1: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "B",
          "e": "Placeholder explanation for Biomolecules — Section A Q1."
        },
        {
          "q": "[Placeholder] Biomolecules — Section A Q2: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "C",
          "e": "Placeholder explanation for Biomolecules — Section A Q2."
        }
      ]
    },
    "sectionB": {
      "questions": [
        {
          "q": "[Placeholder] Biomolecules — Section B Q1: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "C",
          "e": "Placeholder explanation for Biomolecules — Section B Q1."
        },
        {
          "q": "[Placeholder] Biomolecules — Section B Q2: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "D",
          "e": "Placeholder explanation for Biomolecules — Section B Q2."
        }
      ]
    },
    "sectionC": {
      "questions": [
        {
          "q": "[Placeholder] Biomolecules — Section C Q1: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "D",
          "e": "Placeholder explanation for Biomolecules — Section C Q1."
        },
        {
          "q": "[Placeholder] Biomolecules — Section C Q2: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "A",
          "e": "Placeholder explanation for Biomolecules — Section C Q2."
        }
      ]
    }
  },
  "ch15": {
    "title": "Ch 15 – Polymers",
    "formulas": [
      {
        "name": "Addition vs Condensation",
        "formula": "Addition: no by-product · Condensation: small molecule (H₂O etc.) released"
      }
    ],
    "sectionA": {
      "questions": [
        {
          "q": "[Placeholder] Polymers — Section A Q1: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "C",
          "e": "Placeholder explanation for Polymers — Section A Q1."
        },
        {
          "q": "[Placeholder] Polymers — Section A Q2: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "D",
          "e": "Placeholder explanation for Polymers — Section A Q2."
        }
      ]
    },
    "sectionB": {
      "questions": [
        {
          "q": "[Placeholder] Polymers — Section B Q1: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "D",
          "e": "Placeholder explanation for Polymers — Section B Q1."
        },
        {
          "q": "[Placeholder] Polymers — Section B Q2: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "A",
          "e": "Placeholder explanation for Polymers — Section B Q2."
        }
      ]
    },
    "sectionC": {
      "questions": [
        {
          "q": "[Placeholder] Polymers — Section C Q1: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "A",
          "e": "Placeholder explanation for Polymers — Section C Q1."
        },
        {
          "q": "[Placeholder] Polymers — Section C Q2: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "B",
          "e": "Placeholder explanation for Polymers — Section C Q2."
        }
      ]
    }
  },
  "ch16": {
    "title": "Ch 16 – Chemistry in Everyday Life",
    "formulas": [
      {
        "name": "Drug classes",
        "formula": "Antiseptic · Antibiotic · Analgesic · Antacid · Antihistamine"
      }
    ],
    "sectionA": {
      "questions": [
        {
          "q": "[Placeholder] Chemistry in Everyday Life — Section A Q1: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "D",
          "e": "Placeholder explanation for Chemistry in Everyday Life — Section A Q1."
        },
        {
          "q": "[Placeholder] Chemistry in Everyday Life — Section A Q2: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "A",
          "e": "Placeholder explanation for Chemistry in Everyday Life — Section A Q2."
        }
      ]
    },
    "sectionB": {
      "questions": [
        {
          "q": "[Placeholder] Chemistry in Everyday Life — Section B Q1: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "A",
          "e": "Placeholder explanation for Chemistry in Everyday Life — Section B Q1."
        },
        {
          "q": "[Placeholder] Chemistry in Everyday Life — Section B Q2: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "B",
          "e": "Placeholder explanation for Chemistry in Everyday Life — Section B Q2."
        }
      ]
    },
    "sectionC": {
      "questions": [
        {
          "q": "[Placeholder] Chemistry in Everyday Life — Section C Q1: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "B",
          "e": "Placeholder explanation for Chemistry in Everyday Life — Section C Q1."
        },
        {
          "q": "[Placeholder] Chemistry in Everyday Life — Section C Q2: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "C",
          "e": "Placeholder explanation for Chemistry in Everyday Life — Section C Q2."
        }
      ]
    }
  }
};
