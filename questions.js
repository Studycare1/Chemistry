// Chemistry PYQ data — real questions for Ch 1 & Ch 2 + placeholders for ch3–ch16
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
          "q": "[Placeholder] Electrochemistry — Section A Q1: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "C",
          "e": "Placeholder explanation for Electrochemistry — Section A Q1."
        },
        {
          "q": "[Placeholder] Electrochemistry — Section A Q2: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "D",
          "e": "Placeholder explanation for Electrochemistry — Section A Q2."
        }
      ]
    },
    "sectionB": {
      "questions": [
        {
          "q": "[Placeholder] Electrochemistry — Section B Q1: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "D",
          "e": "Placeholder explanation for Electrochemistry — Section B Q1."
        },
        {
          "q": "[Placeholder] Electrochemistry — Section B Q2: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "A",
          "e": "Placeholder explanation for Electrochemistry — Section B Q2."
        }
      ]
    },
    "sectionC": {
      "questions": [
        {
          "q": "[Placeholder] Electrochemistry — Section C Q1: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "A",
          "e": "Placeholder explanation for Electrochemistry — Section C Q1."
        },
        {
          "q": "[Placeholder] Electrochemistry — Section C Q2: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "B",
          "e": "Placeholder explanation for Electrochemistry — Section C Q2."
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
          "q": "[Placeholder] Chemical Kinetics — Section A Q1: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "D",
          "e": "Placeholder explanation for Chemical Kinetics — Section A Q1."
        },
        {
          "q": "[Placeholder] Chemical Kinetics — Section A Q2: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "A",
          "e": "Placeholder explanation for Chemical Kinetics — Section A Q2."
        }
      ]
    },
    "sectionB": {
      "questions": [
        {
          "q": "[Placeholder] Chemical Kinetics — Section B Q1: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "A",
          "e": "Placeholder explanation for Chemical Kinetics — Section B Q1."
        },
        {
          "q": "[Placeholder] Chemical Kinetics — Section B Q2: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "B",
          "e": "Placeholder explanation for Chemical Kinetics — Section B Q2."
        }
      ]
    },
    "sectionC": {
      "questions": [
        {
          "q": "[Placeholder] Chemical Kinetics — Section C Q1: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "B",
          "e": "Placeholder explanation for Chemical Kinetics — Section C Q1."
        },
        {
          "q": "[Placeholder] Chemical Kinetics — Section C Q2: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "C",
          "e": "Placeholder explanation for Chemical Kinetics — Section C Q2."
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
          "q": "[Placeholder] Surface Chemistry — Section A Q1: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "A",
          "e": "Placeholder explanation for Surface Chemistry — Section A Q1."
        },
        {
          "q": "[Placeholder] Surface Chemistry — Section A Q2: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "B",
          "e": "Placeholder explanation for Surface Chemistry — Section A Q2."
        }
      ]
    },
    "sectionB": {
      "questions": [
        {
          "q": "[Placeholder] Surface Chemistry — Section B Q1: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "B",
          "e": "Placeholder explanation for Surface Chemistry — Section B Q1."
        },
        {
          "q": "[Placeholder] Surface Chemistry — Section B Q2: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "C",
          "e": "Placeholder explanation for Surface Chemistry — Section B Q2."
        }
      ]
    },
    "sectionC": {
      "questions": [
        {
          "q": "[Placeholder] Surface Chemistry — Section C Q1: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "C",
          "e": "Placeholder explanation for Surface Chemistry — Section C Q1."
        },
        {
          "q": "[Placeholder] Surface Chemistry — Section C Q2: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "D",
          "e": "Placeholder explanation for Surface Chemistry — Section C Q2."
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
          "q": "[Placeholder] General Principles and Processes of Isolation of Elements — Section A Q1: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "B",
          "e": "Placeholder explanation for General Principles and Processes of Isolation of Elements — Section A Q1."
        },
        {
          "q": "[Placeholder] General Principles and Processes of Isolation of Elements — Section A Q2: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "C",
          "e": "Placeholder explanation for General Principles and Processes of Isolation of Elements — Section A Q2."
        }
      ]
    },
    "sectionB": {
      "questions": [
        {
          "q": "[Placeholder] General Principles and Processes of Isolation of Elements — Section B Q1: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "C",
          "e": "Placeholder explanation for General Principles and Processes of Isolation of Elements — Section B Q1."
        },
        {
          "q": "[Placeholder] General Principles and Processes of Isolation of Elements — Section B Q2: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "D",
          "e": "Placeholder explanation for General Principles and Processes of Isolation of Elements — Section B Q2."
        }
      ]
    },
    "sectionC": {
      "questions": [
        {
          "q": "[Placeholder] General Principles and Processes of Isolation of Elements — Section C Q1: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "D",
          "e": "Placeholder explanation for General Principles and Processes of Isolation of Elements — Section C Q1."
        },
        {
          "q": "[Placeholder] General Principles and Processes of Isolation of Elements — Section C Q2: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "A",
          "e": "Placeholder explanation for General Principles and Processes of Isolation of Elements — Section C Q2."
        }
      ]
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
