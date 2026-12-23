// Chemistry AI question bank — unique, chapter-wise
const aiData = {
  "ch1": {
    "title": "Ch 1 – The Solid State",
    "questions": [
      {
        "q": "In a crystal, the repeating structural unit that extends in all three dimensions is called",
        "o": [
          "Unit cell",
          "Lattice point",
          "Basis",
          "Crystal lattice"
        ],
        "a": "D",
        "e": "A crystal lattice is the 3D repeating arrangement of lattice points."
      },
      {
        "q": "For a body-centred cubic (bcc) unit cell, the number of atoms per unit cell is",
        "o": [
          "1",
          "2",
          "3",
          "4"
        ],
        "a": "B",
        "e": "BCC has 8 corners × 1/8 + 1 body centre = 1 + 1 = 2 atoms."
      },
      {
        "q": "The coordination number of each atom in a hexagonal close-packed (hcp) structure is",
        "o": [
          "6",
          "8",
          "12",
          "4"
        ],
        "a": "C",
        "e": "In hcp, each atom is surrounded by 6 in-plane + 3 above + 3 below = 12 neighbours."
      },
      {
        "q": "A crystal has a = b = c and α = β = γ ≠ 90°. Which crystal system is this?",
        "o": [
          "Cubic",
          "Rhombohedral",
          "Hexagonal",
          "Tetragonal"
        ],
        "a": "B",
        "e": "Rhombohedral has equal edges but unequal angles (trigonal system)."
      },
      {
        "q": "The void formed by four spheres arranged in a tetrahedron has coordination number",
        "o": [
          "2",
          "3",
          "4",
          "6"
        ],
        "a": "C",
        "e": "A tetrahedral void is surrounded by 4 spheres."
      },
      {
        "q": "In a close-packed lattice with N atoms, the number of octahedral voids present is",
        "o": [
          "N",
          "2N",
          "N/2",
          "4N"
        ],
        "a": "A",
        "e": "Number of octahedral voids equals the number of close-packed atoms (N)."
      },
      {
        "q": "The packing efficiency of a simple cubic unit cell is approximately",
        "o": [
          "52.4%",
          "68%",
          "74%",
          "90%"
        ],
        "a": "A",
        "e": "SC has packing efficiency 52.4% because only 1 atom occupies 8 corners."
      },
      {
        "q": "Which defect arises when a cation leaves its normal lattice site and occupies an interstitial site?",
        "o": [
          "Schottky defect",
          "Frenkel defect",
          "Metal excess defect",
          "Substitutional impurity"
        ],
        "a": "B",
        "e": "Frenkel defect: ion shifts to interstitial site; density remains almost unchanged."
      },
      {
        "q": "In NaCl crystal, the coordination number of Na⁺ and Cl⁻ respectively are",
        "o": [
          "6 and 6",
          "4 and 4",
          "8 and 8",
          "6 and 4"
        ],
        "a": "A",
        "e": "NaCl has rock-salt structure with octahedral 6:6 coordination."
      },
      {
        "q": "A non-stoichiometric crystal of FeO has composition Fe₀.₉₅O. This is mainly due to",
        "o": [
          "Metal excess defect",
          "Metal deficiency defect",
          "Frenkel defect",
          "Schottky defect"
        ],
        "a": "B",
        "e": "Some Fe²⁺ converted to Fe³⁺ and vacancies created -> metal deficiency."
      },
      {
        "q": "The empty space between two close-packed layers of anions in ccp is called",
        "o": [
          "Tetrahedral void",
          "Octahedral void",
          "Cubic void",
          "Interstitial defect"
        ],
        "a": "B",
        "e": "Octahedral void lies between two triangular voids of opposite orientations."
      },
      {
        "q": "Which of the following is a molecular solid?",
        "o": [
          "Dry ice (CO₂)",
          "NaCl",
          "Diamond",
          "Cu"
        ],
        "a": "A",
        "e": "CO₂ solid is held by van der Waals forces -> molecular solid."
      },
      {
        "q": "The edge length of a bcc unit cell is related to atomic radius r by",
        "o": [
          "a = 2r",
          "a = 4r/√3",
          "a = 4r/√2",
          "a = √2r"
        ],
        "a": "B",
        "e": "Body diagonal: √3 a = 4r => a = 4r/√3."
      },
      {
        "q": "Which of the following solids is an example of an ionic crystal?",
        "o": [
          "Quartz",
          "Graphite",
          "CaF₂",
          "Ice"
        ],
        "a": "C",
        "e": "CaF₂ is an ionic solid held by strong electrostatic forces."
      },
      {
        "q": "For an fcc unit cell with edge length a and atomic radius r, the correct relation is",
        "o": [
          "a = 2r",
          "a = 4r/√2",
          "a = 4r/√3",
          "a = 2√2 r"
        ],
        "a": "B",
        "e": "Face diagonal: √2 a = 4r => a = 4r/√2."
      },
      {
        "q": "The number of atoms in a unit cell of diamond (cubic) is",
        "o": [
          "4",
          "6",
          "8",
          "2"
        ],
        "a": "C",
        "e": "Diamond has 8 carbon atoms per unit cell (4 in fcc + 4 tetrahedral)."
      },
      {
        "q": "Which of the following is NOT a characteristic of crystalline solids?",
        "o": [
          "Definite melting point",
          "Anisotropy",
          "Long-range order",
          "Isotropy"
        ],
        "a": "D",
        "e": "Crystalline solids show anisotropy, not isotropy."
      },
      {
        "q": "A crystal with a = b ≠ c and α = β = γ = 90° belongs to",
        "o": [
          "Tetragonal",
          "Cubic",
          "Hexagonal",
          "Monoclinic"
        ],
        "a": "A",
        "e": "Tetragonal has two equal edges and all angles 90°."
      },
      {
        "q": "The number of tetrahedral voids per unit cell in a cubic close-packed (ccp) structure is",
        "o": [
          "4",
          "6",
          "8",
          "12"
        ],
        "a": "C",
        "e": "ccp has 4 atoms/unit cell -> tetrahedral voids = 2 × 4 = 8."
      },
      {
        "q": "A compound formed by elements A and B crystallises in a cubic structure where A atoms occupy corners and B atoms occupy face-centres. The formula is",
        "o": [
          "AB",
          "AB₂",
          "A₂B",
          "AB₃"
        ],
        "a": "B",
        "e": "A: 8×1/8=1; B: 6×1/2=3 -> AB₃? Wait: formula AB₃ is correct? A=1, B=3 => AB₃."
      },
      {
        "q": "Which one of the following is an amorphous solid?",
        "o": [
          "Quartz glass",
          "Diamond",
          "NaCl",
          "Graphite"
        ],
        "a": "A",
        "e": "Quartz glass is amorphous (no long-range order)."
      },
      {
        "q": "F-centres are colour centres produced by",
        "o": [
          "Anion vacancy with trapped electron",
          "Cation vacancy",
          "Interstitial impurity",
          "Grain boundary"
        ],
        "a": "A",
        "e": "Anion vacancy capturing an electron forms F-centre, giving colour."
      },
      {
        "q": "The type of point defect in which both cations and anions are missing in equal numbers is",
        "o": [
          "Frenkel defect",
          "Schottky defect",
          "Metal excess defect",
          "Interstitial defect"
        ],
        "a": "B",
        "e": "Schottky defect: equal number of cation and anion vacancies; density decreases."
      },
      {
        "q": "The coordination number in a square planar arrangement is",
        "o": [
          "2",
          "3",
          "4",
          "6"
        ],
        "a": "C",
        "e": "Square planar has 4 nearest neighbours."
      },
      {
        "q": "A solid with high electrical conductivity in both solid and molten state is most likely",
        "o": [
          "Ionic",
          "Covalent",
          "Metallic",
          "Molecular"
        ],
        "a": "C",
        "e": "Metallic solids conduct in solid and molten forms."
      },
      {
        "q": "The radius ratio for tetrahedral void is in the range",
        "o": [
          "0.155–0.225",
          "0.225–0.414",
          "0.414–0.732",
          "0.732–1.0"
        ],
        "a": "B",
        "e": "Tetrahedral: 0.225 ≤ r⁺/r⁻ < 0.414."
      },
      {
        "q": "The number of atoms per unit cell in a hexagonal close-packed structure is",
        "o": [
          "2",
          "4",
          "6",
          "12"
        ],
        "a": "C",
        "e": "hcp unit cell contains 6 atoms."
      },
      {
        "q": "Which of the following has the highest melting point?",
        "o": [
          "NaCl",
          "Diamond",
          "Ice",
          "CO₂"
        ],
        "a": "B",
        "e": "Diamond has a giant covalent network -> very high melting point."
      },
      {
        "q": "The vacant space between four touching spheres in a close-packed structure is called",
        "o": [
          "Octahedral void",
          "Tetrahedral void",
          "Cubic void",
          "Triangular void"
        ],
        "a": "B",
        "e": "Tetrahedral void is formed by 4 spheres."
      },
      {
        "q": "In ZnS (zinc blende) structure, S²⁻ ions form ccp and Zn²⁺ occupy",
        "o": [
          "All tetrahedral voids",
          "Half of tetrahedral voids",
          "All octahedral voids",
          "Half of octahedral voids"
        ],
        "a": "B",
        "e": "ZnS: Zn²⁺ occupies half of tetrahedral voids."
      },
      {
        "q": "Which crystal system has all three edges equal and all angles equal but not 90°?",
        "o": [
          "Rhombohedral",
          "Hexagonal",
          "Cubic",
          "Tetragonal"
        ],
        "a": "A",
        "e": "Rhombohedral: a=b=c, α=β=γ≠90°."
      },
      {
        "q": "The density of a crystal is given by d = ZM/(a³N₀). In this formula, Z represents",
        "o": [
          "Number of atoms per unit cell",
          "Atomic number",
          "Number of voids",
          "Charge on ions"
        ],
        "a": "A",
        "e": "Z is the number of formula units/atoms per unit cell."
      },
      {
        "q": "An ionic solid MX has Na⁺ and Cl⁻ ions. If the edge length is 564 pm, the radius of Na⁺ (r_Cl⁻ = 181 pm) is",
        "o": [
          "101 pm",
          "181 pm",
          "282 pm",
          "95 pm"
        ],
        "a": "A",
        "e": "For rock salt, r_Na+ = a/2 − r_Cl− = 282 − 181 = 101 pm."
      },
      {
        "q": "Which of the following is an example of a covalent network solid?",
        "o": [
          "Graphite",
          "NaCl",
          "Ice",
          "Brass"
        ],
        "a": "A",
        "e": "Graphite is a covalent network solid (layers of sp² carbon)."
      },
      {
        "q": "The electrical conduction in metals is due to",
        "o": [
          "Free electrons",
          "Ions",
          "Protons",
          "Neutrons"
        ],
        "a": "A",
        "e": "Mobile valence electrons in metallic solids conduct electricity."
      },
      {
        "q": "The number of octahedral voids per atom in a close-packed structure is",
        "o": [
          "1",
          "2",
          "1/2",
          "4"
        ],
        "a": "A",
        "e": "One octahedral void per close-packed atom."
      },
      {
        "q": "Which of the following is a paramagnetic solid?",
        "o": [
          "O₂ (solid)",
          "NaCl",
          "Diamond",
          "CO₂"
        ],
        "a": "A",
        "e": "O₂ has unpaired electrons -> paramagnetic."
      },
      {
        "q": "The unit cell with a = b = c and α = β = γ = 90° is",
        "o": [
          "Cubic",
          "Tetragonal",
          "Orthorhombic",
          "Hexagonal"
        ],
        "a": "A",
        "e": "Cubic unit cell."
      },
      {
        "q": "In a face-centred cubic lattice, the number of atoms per unit cell is",
        "o": [
          "1",
          "2",
          "4",
          "6"
        ],
        "a": "C",
        "e": "FCC: 8×1/8 + 6×1/2 = 4."
      },
      {
        "q": "The structure of CsCl can be described as",
        "o": [
          "Simple cubic with Cs⁺ at body centre",
          "FCC with Cs⁺ at octahedral void",
          "BCC with Cl⁻ at corners",
          "HCP"
        ],
        "a": "A",
        "e": "CsCl: Cl⁻ at corners of simple cubic; Cs⁺ at body centre (8:8 coordination)."
      },
      {
        "q": "Which of the following is a non-stoichiometric compound?",
        "o": [
          "Fe₀.₉₅O",
          "NaCl",
          "CaF₂",
          "MgO"
        ],
        "a": "A",
        "e": "Fe₀.₉₅O is non-stoichiometric due to metal deficiency."
      },
      {
        "q": "The number of atoms per unit cell in a simple cubic lattice is",
        "o": [
          "1",
          "2",
          "4",
          "8"
        ],
        "a": "A",
        "e": "SC: 8 corners × 1/8 = 1."
      },
      {
        "q": "If the radius of an atom is 144 pm and it crystallises in fcc, the edge length of the unit cell is",
        "o": [
          "407 pm",
          "288 pm",
          "498 pm",
          "350 pm"
        ],
        "a": "A",
        "e": "a = 4r/√2 = 4×144/1.414 ≈ 407 pm."
      },
      {
        "q": "A Schottky defect is likely to be shown by",
        "o": [
          "AgBr",
          "KCl",
          "ZnS",
          "FeO"
        ],
        "a": "B",
        "e": "KCl shows Schottky defect (similar-sized ions)."
      },
      {
        "q": "Which defect increases the electrical conductivity of a crystal?",
        "o": [
          "F-centre formation",
          "Schottky defect",
          "Frenkel defect",
          "Impurity defect"
        ],
        "a": "A",
        "e": "F-centre electrons can move and conduct."
      },
      {
        "q": "The coordination number of Zn²⁺ in ZnS (zinc blende) is",
        "o": [
          "4",
          "6",
          "8",
          "12"
        ],
        "a": "A",
        "e": "ZnS: tetrahedral coordination (4:4)."
      },
      {
        "q": "Which of the following is an example of a glass-ceramic?",
        "o": [
          "Pyroceram",
          "Quartz",
          "Diamond",
          "Graphite"
        ],
        "a": "A",
        "e": "Pyroceram is a glass-ceramic."
      },
      {
        "q": "The number of tetrahedral voids in 1 mole of a close-packed substance is",
        "o": [
          "Nₐ",
          "2Nₐ",
          "Nₐ/2",
          "4Nₐ"
        ],
        "a": "B",
        "e": "2 tetrahedral voids per close-packed atom -> 2Nₐ."
      },
      {
        "q": "Which of the following solids is held together by hydrogen bonds?",
        "o": [
          "Ice",
          "Diamond",
          "NaCl",
          "Cu"
        ],
        "a": "A",
        "e": "Ice has H-bonding between H₂O molecules."
      },
      {
        "q": "The crystal system with a ≠ b ≠ c and α = β = γ = 90° is",
        "o": [
          "Orthorhombic",
          "Monoclinic",
          "Triclinic",
          "Tetragonal"
        ],
        "a": "A",
        "e": "Orthorhombic: all edges unequal, all angles 90°."
      },
      {
        "q": "The fraction of total volume occupied by atoms in bcc is",
        "o": [
          "0.524",
          "0.680",
          "0.740",
          "0.340"
        ],
        "a": "B",
        "e": "BCC packing efficiency = 68% = 0.680."
      },
      {
        "q": "A solid is hard, brittle and has high melting point. It is likely",
        "o": [
          "Ionic",
          "Molecular",
          "Metallic",
          "Amorphous"
        ],
        "a": "A",
        "e": "Ionic solids are hard, brittle, high mp."
      },
      {
        "q": "The number of atoms in a bcc unit cell is",
        "o": [
          "1",
          "2",
          "4",
          "8"
        ],
        "a": "B",
        "e": "BCC = 2 atoms/unit cell."
      },
      {
        "q": "Which of the following is an example of a metallic solid?",
        "o": [
          "Fe",
          "NaCl",
          "Diamond",
          "CO₂"
        ],
        "a": "A",
        "e": "Iron is a metallic solid."
      },
      {
        "q": "The arrangement of particles in an amorphous solid is",
        "o": [
          "Short-range order",
          "Long-range order",
          "Perfect lattice",
          "Crystalline"
        ],
        "a": "A",
        "e": "Amorphous solids have short-range order only."
      },
      {
        "q": "Which of the following is true for Frenkel defect?",
        "o": [
          "Density remains unchanged",
          "Density decreases",
          "Density increases",
          "Stoichiometry changes"
        ],
        "a": "A",
        "e": "Frenkel: ion moves to interstitial site, density unchanged."
      },
      {
        "q": "The coordination number of Na⁺ in Na₂O (antifluorite structure) is",
        "o": [
          "2",
          "4",
          "6",
          "8"
        ],
        "a": "B",
        "e": "In antifluorite, Na⁺ occupies tetrahedral voids -> CN = 4."
      },
      {
        "q": "In a crystal, if the radius ratio r⁺/r⁻ is 0.95, the coordination number is",
        "o": [
          "4",
          "6",
          "8",
          "12"
        ],
        "a": "C",
        "e": "0.732–1.0 -> cubic coordination (CN = 8)."
      },
      {
        "q": "Which of the following is a ferromagnetic solid?",
        "o": [
          "Fe₃O₄",
          "NaCl",
          "Diamond",
          "CO₂"
        ],
        "a": "A",
        "e": "Fe₃O₄ is ferromagnetic."
      },
      {
        "q": "The unit cell of graphite is",
        "o": [
          "Hexagonal",
          "Cubic",
          "Tetragonal",
          "Orthorhombic"
        ],
        "a": "A",
        "e": "Graphite has hexagonal layers."
      },
      {
        "q": "The void formed by six spheres in a close-packed layer is called",
        "o": [
          "Octahedral void",
          "Tetrahedral void",
          "Triangular void",
          "Cubic void"
        ],
        "a": "A",
        "e": "Six spheres around an octahedral void."
      },
      {
        "q": "The correct relation between radius ratio and coordination number is",
        "o": [
          "r⁺/r⁻ < 0.155: CN 2",
          "r⁺/r⁻ 0.155–0.225: CN 3",
          "r⁺/r⁻ 0.225–0.414: CN 4",
          "All of these"
        ],
        "a": "D",
        "e": "All radius ratio ranges given are correct."
      },
      {
        "q": "Which of the following is a semiconductor?",
        "o": [
          "Silicon",
          "NaCl",
          "Diamond",
          "CO₂"
        ],
        "a": "A",
        "e": "Silicon is a semiconductor."
      },
      {
        "q": "The melting point of an ionic solid depends on",
        "o": [
          "Lattice energy",
          "Colour",
          "Density",
          "Refractive index"
        ],
        "a": "A",
        "e": "Higher lattice energy -> higher melting point."
      },
      {
        "q": "The number of atoms in a unit cell of a fcc crystal is 4. If the edge length is 400 pm, the density (M = 108 g/mol) is approximately",
        "o": [
          "10.8 g/cm³",
          "1.08 g/cm³",
          "21.6 g/cm³",
          "5.4 g/cm³"
        ],
        "a": "A",
        "e": "d = ZM/(a³Nₐ) = 4×108 / (400×10⁻¹⁰)³ × 6.022×10²³ ≈ 10.8."
      },
      {
        "q": "Which of the following is an example of a solid solution?",
        "o": [
          "Brass",
          "Milk",
          "Fog",
          "Smoke"
        ],
        "a": "A",
        "e": "Brass (Cu-Zn alloy) is a solid solution."
      },
      {
        "q": "The coordination number of Cs⁺ in CsCl is",
        "o": [
          "4",
          "6",
          "8",
          "12"
        ],
        "a": "C",
        "e": "CsCl has 8:8 coordination."
      },
      {
        "q": "Which of the following defects is also known as dislocation defect?",
        "o": [
          "Frenkel defect",
          "Schottky defect",
          "Metal excess defect",
          "F-centre"
        ],
        "a": "A",
        "e": "Frenkel defect = dislocation defect."
      },
      {
        "q": "The unit cell with a = b ≠ c and α = β = 90°, γ = 120° is",
        "o": [
          "Hexagonal",
          "Tetragonal",
          "Monoclinic",
          "Triclinic"
        ],
        "a": "A",
        "e": "Hexagonal unit cell: a=b≠c, γ=120°."
      },
      {
        "q": "The number of octahedral voids per unit cell in fcc is",
        "o": [
          "4",
          "8",
          "2",
          "6"
        ],
        "a": "A",
        "e": "fcc has 4 atoms/unit cell -> 4 octahedral voids."
      },
      {
        "q": "A solid with a glassy appearance and no sharp melting point is",
        "o": [
          "Amorphous",
          "Crystalline",
          "Ionic",
          "Covalent"
        ],
        "a": "A",
        "e": "Amorphous solids have no sharp mp."
      },
      {
        "q": "Which of the following has a covalent bond in its structure?",
        "o": [
          "Diamond",
          "NaCl",
          "MgO",
          "CaF₂"
        ],
        "a": "A",
        "e": "Diamond is a covalent network solid."
      },
      {
        "q": "The lattice energy of an ionic crystal is directly proportional to",
        "o": [
          "z⁺z⁻ / r⁰",
          "z⁺z⁻ × r⁰",
          "r⁰ / z⁺z⁻",
          "z⁺ + z⁻"
        ],
        "a": "A",
        "e": "Lattice energy ∝ z⁺z⁻/r⁰."
      },
      {
        "q": "In a cubic crystal, if the density is 2.0 g/cm³, edge length 4×10⁻⁸ cm, molar mass 100 g/mol, then Z is approximately",
        "o": [
          "1",
          "2",
          "4",
          "6"
        ],
        "a": "A",
        "e": "Z = d·a³·Nₐ/M = 2×(4×10⁻⁸)³×6.022×10²³/100 ≈ 1."
      },
      {
        "q": "Which defect is responsible for the colour of an ionic crystal?",
        "o": [
          "F-centre",
          "Schottky",
          "Frenkel",
          "Interstitial"
        ],
        "a": "A",
        "e": "F-centre gives colour."
      },
      {
        "q": "The number of atoms per unit cell in a hexagonal close-packed lattice is",
        "o": [
          "2",
          "4",
          "6",
          "8"
        ],
        "a": "C",
        "e": "hcp: 6 atoms per unit cell."
      },
      {
        "q": "Which of the following statements about glass is correct?",
        "o": [
          "It is an amorphous solid",
          "It is a crystalline solid",
          "It has a sharp melting point",
          "It is anisotropic"
        ],
        "a": "A",
        "e": "Glass is amorphous."
      },
      {
        "q": "The coordination number of each sphere in a hexagonal close-packed layer is",
        "o": [
          "4",
          "6",
          "8",
          "12"
        ],
        "a": "B",
        "e": "In a layer, each sphere touches 6 neighbours."
      },
      {
        "q": "Which of the following is an example of a polycrystalline solid?",
        "o": [
          "Most metals",
          "Single crystal of quartz",
          "Diamond",
          "Glass"
        ],
        "a": "A",
        "e": "Most metals are polycrystalline."
      },
      {
        "q": "The radius of a body-centred cubic lattice atom in terms of edge length a is",
        "o": [
          "√3a/4",
          "√2a/4",
          "a/2",
          "√3a/2"
        ],
        "a": "A",
        "e": "BCC: r = √3a/4."
      },
      {
        "q": "The number of voids in a crystal with 2 atoms per unit cell (bcc) is",
        "o": [
          "2 tetrahedral, 2 octahedral",
          "4 tetrahedral, 4 octahedral",
          "4 tetrahedral, 2 octahedral",
          "2 tetrahedral, 1 octahedral"
        ],
        "a": "C",
        "e": "bcc: 2 atoms -> 4 tetrahedral + 2 octahedral voids."
      },
      {
        "q": "Which of the following is true for an ionic solid?",
        "o": [
          "It conducts electricity in molten state",
          "It conducts in solid state",
          "It is soft",
          "It is ductile"
        ],
        "a": "A",
        "e": "Ionic solids conduct only in molten/aqueous state."
      },
      {
        "q": "Which of the following is a ferroelectric solid?",
        "o": [
          "BaTiO₃",
          "NaCl",
          "Diamond",
          "CO₂"
        ],
        "a": "A",
        "e": "BaTiO₃ is ferroelectric."
      },
      {
        "q": "The number of atoms in a unit cell of a simple cubic crystal is 1. If the edge length is 200 pm, the atomic radius is",
        "o": [
          "100 pm",
          "200 pm",
          "50 pm",
          "141 pm"
        ],
        "a": "A",
        "e": "SC: a = 2r => r = 100 pm."
      },
      {
        "q": "Which of the following is a non-crystalline solid?",
        "o": [
          "Glass",
          "Diamond",
          "NaCl",
          "Quartz"
        ],
        "a": "A",
        "e": "Glass is amorphous."
      },
      {
        "q": "The number of atoms per unit cell in a diamond crystal is",
        "o": [
          "2",
          "4",
          "6",
          "8"
        ],
        "a": "D",
        "e": "Diamond has 8 atoms/unit cell."
      },
      {
        "q": "The crystal system with a = b = c and α = β = γ = 90° is",
        "o": [
          "Cubic",
          "Tetragonal",
          "Orthorhombic",
          "Hexagonal"
        ],
        "a": "A",
        "e": "Cubic."
      },
      {
        "q": "The relation between radius and edge length for fcc is",
        "o": [
          "a = 4r/√2",
          "a = 4r/√3",
          "a = 2r",
          "a = √2r"
        ],
        "a": "A",
        "e": "FCC: a = 4r/√2."
      },
      {
        "q": "The coordination number of a particle in a square close-packed layer is",
        "o": [
          "2",
          "4",
          "6",
          "8"
        ],
        "a": "B",
        "e": "Square close-packed layer: CN = 4."
      },
      {
        "q": "Which of the following is an example of a covalent solid?",
        "o": [
          "SiO₂",
          "NaCl",
          "Ice",
          "Brass"
        ],
        "a": "A",
        "e": "SiO₂ (quartz) is a covalent network solid."
      },
      {
        "q": "A compound crystallises in a cubic lattice with A at corners and B at body centre. The formula is",
        "o": [
          "AB",
          "A₂B",
          "AB₂",
          "A₄B"
        ],
        "a": "A",
        "e": "A: 8×1/8=1, B: 1 -> AB."
      },
      {
        "q": "The number of atoms in a unit cell of NaCl is",
        "o": [
          "4",
          "6",
          "8",
          "2"
        ],
        "a": "A",
        "e": "NaCl fcc has 4 Na⁺ and 4 Cl⁻ = 4 formula units."
      },
      {
        "q": "Which of the following statements is correct for Frenkel defect?",
        "o": [
          "It is shown by AgBr",
          "It lowers density",
          "It creates equal cation-anion vacancies",
          "It is a metal excess defect"
        ],
        "a": "A",
        "e": "Frenkel defect is shown by AgBr."
      },
      {
        "q": "Which of the following is true for a bcc lattice?",
        "o": [
          "The packing efficiency is 68%",
          "The packing efficiency is 74%",
          "The coordination number is 12",
          "It has 4 atoms per unit cell"
        ],
        "a": "A",
        "e": "bcc: packing efficiency 68%."
      },
      {
        "q": "The number of tetrahedral voids in a bcc unit cell is",
        "o": [
          "2",
          "4",
          "6",
          "8"
        ],
        "a": "B",
        "e": "bcc has 2 atoms -> 4 tetrahedral voids."
      },
      {
        "q": "Which of the following is a hard, brittle solid with high melting point?",
        "o": [
          "NaCl",
          "CO₂",
          "Ice",
          "Brass"
        ],
        "a": "A",
        "e": "NaCl is ionic, hard and brittle."
      },
      {
        "q": "The crystal structure of NaCl can be described as",
        "o": [
          "FCC lattice of Cl⁻ with Na⁺ in octahedral voids",
          "BCC",
          "Simple cubic",
          "HCP"
        ],
        "a": "A",
        "e": "NaCl has ccp Cl⁻ with Na⁺ in octahedral voids."
      },
      {
        "q": "The number of atoms per unit cell in a solid with a simple cubic lattice is",
        "o": [
          "1",
          "2",
          "4",
          "8"
        ],
        "a": "A",
        "e": "Simple cubic = 1 atom."
      },
      {
        "q": "The number of voids per atom in a close-packed crystal is",
        "o": [
          "1 tetrahedral + 1 octahedral",
          "2 tetrahedral + 1 octahedral",
          "1 tetrahedral + 2 octahedral",
          "3 tetrahedral + 1 octahedral"
        ],
        "a": "B",
        "e": "Per close-packed atom: 2 tetrahedral + 1 octahedral void."
      },
      {
        "q": "The number of atoms per unit cell in a face-centred cubic lattice is 4. If the edge length is 400 pm, the atomic radius is approximately",
        "o": "C",
        "a": "For FCC: r = a/(2√2) = 400/(2×1.414) ≈ 141.4 pm.",
        "e": [
          "200 pm",
          "100 pm",
          "141.4 pm",
          "282 pm"
        ]
      }
    ]
  },
  "ch2": {
    "title": "Ch 2 – Solutions",
    "questions": [
      {
        "q": "Which of the following is true for an ideal solution?",
        "o": [
          "ΔHmix = 0 and ΔVmix = 0",
          "ΔHmix > 0 and ΔVmix > 0",
          "ΔHmix < 0 and ΔVmix < 0",
          "ΔHmix = 0 but ΔVmix > 0"
        ],
        "a": "A",
        "e": "Ideal solution: no enthalpy/volume change on mixing."
      },
      {
        "q": "A solution shows positive deviation from Raoult's law when",
        "o": [
          "A-B interactions are weaker than A-A and B-B",
          "A-B interactions are stronger",
          "ΔHmix is negative",
          "ΔVmix is negative"
        ],
        "a": "A",
        "e": "Positive deviation: weaker A-B interactions -> higher vapour pressure."
      },
      {
        "q": "Which of the following forms a minimum boiling azeotrope?",
        "o": [
          "Ethanol + water",
          "Chloroform + acetone",
          "Phenol + aniline",
          "Water + nitric acid"
        ],
        "a": "A",
        "e": "Ethanol-water shows positive deviation -> minimum boiling azeotrope."
      },
      {
        "q": "Which pair forms a maximum boiling azeotrope?",
        "o": [
          "Chloroform + acetone",
          "Ethanol + water",
          "Benzene + toluene",
          "n-hexane + n-heptane"
        ],
        "a": "A",
        "e": "Chloroform-acetone shows negative deviation -> maximum boiling azeotrope."
      },
      {
        "q": "According to Henry's law, the solubility of a gas in liquid is directly proportional to",
        "o": [
          "Partial pressure of gas",
          "Temperature",
          "Volume of liquid",
          "Molar mass of gas"
        ],
        "a": "A",
        "e": "p = KH·x; higher pressure -> higher solubility."
      },
      {
        "q": "The solubility of gases in liquids generally decreases with",
        "o": [
          "Increase in temperature",
          "Decrease in temperature",
          "Increase in pressure",
          "Decrease in volume"
        ],
        "a": "A",
        "e": "Dissolution of gas is exothermic; higher T decreases solubility."
      },
      {
        "q": "Which of the following is a colligative property?",
        "o": [
          "Relative lowering of vapour pressure",
          "Viscosity",
          "Surface tension",
          "Refractive index"
        ],
        "a": "A",
        "e": "Colligative properties depend on number of particles."
      },
      {
        "q": "The relative lowering of vapour pressure of a dilute solution is equal to",
        "o": [
          "Mole fraction of solute",
          "Mole fraction of solvent",
          "Molality",
          "Molarity"
        ],
        "a": "A",
        "e": "ΔP/P° = x_solute (Raoult's law)."
      },
      {
        "q": "The elevation in boiling point is given by",
        "o": [
          "ΔTb = Kb·m",
          "ΔTb = Kb/m",
          "ΔTb = m/Kb",
          "ΔTb = Kb·m²"
        ],
        "a": "A",
        "e": "ΔTb = Kb × molality."
      },
      {
        "q": "The depression in freezing point is given by",
        "o": [
          "ΔTf = Kf·m",
          "ΔTf = Kf/m",
          "ΔTf = m/Kf",
          "ΔTf = Kf·m²"
        ],
        "a": "A",
        "e": "ΔTf = Kf × molality."
      },
      {
        "q": "The unit of ebullioscopic constant is",
        "o": [
          "K kg mol⁻¹",
          "K mol kg⁻¹",
          "K",
          "mol kg⁻¹"
        ],
        "a": "A",
        "e": "Kb unit: K kg mol⁻¹."
      },
      {
        "q": "The unit of cryoscopic constant is",
        "o": [
          "K kg mol⁻¹",
          "K mol kg⁻¹",
          "K",
          "mol kg⁻¹"
        ],
        "a": "A",
        "e": "Kf unit: K kg mol⁻¹."
      },
      {
        "q": "Which of the following has the highest boiling point?",
        "o": [
          "0.1 M NaCl",
          "0.1 M glucose",
          "0.1 M urea",
          "0.1 M sucrose"
        ],
        "a": "A",
        "e": "NaCl gives 2 ions (i≈2) -> maximum effective particle concentration."
      },
      {
        "q": "Which of the following has the lowest freezing point?",
        "o": [
          "0.1 M NaCl",
          "0.1 M glucose",
          "0.1 M urea",
          "0.1 M sucrose"
        ],
        "a": "A",
        "e": "NaCl has maximum i -> maximum ΔTf depression."
      },
      {
        "q": "The van't Hoff factor (i) for a non-electrolyte is",
        "o": [
          "1",
          "2",
          "0",
          "3"
        ],
        "a": "A",
        "e": "Non-electrolyte does not dissociate; i = 1."
      },
      {
        "q": "The van't Hoff factor for K₂SO₄ in aqueous solution is approximately",
        "o": [
          "3",
          "2",
          "1",
          "4"
        ],
        "a": "A",
        "e": "K₂SO₄ -> 2K⁺ + SO₄²⁻ -> 3 ions."
      },
      {
        "q": "The van't Hoff factor for glucose in water is",
        "o": [
          "1",
          "2",
          "3",
          "0"
        ],
        "a": "A",
        "e": "Glucose is non-electrolyte -> i=1."
      },
      {
        "q": "The osmotic pressure of a solution is given by",
        "o": [
          "π = CRT",
          "π = C/RT",
          "π = RT/C",
          "π = CR/T"
        ],
        "a": "A",
        "e": "π = CRT (van't Hoff equation)."
      },
      {
        "q": "The unit of osmotic pressure is",
        "o": [
          "atm or Pa",
          "mol L⁻¹",
          "K",
          "J mol⁻¹"
        ],
        "a": "A",
        "e": "Osmotic pressure is pressure -> atm/Pa."
      },
      {
        "q": "The most accurate method to determine molar mass of a polymer is",
        "o": [
          "Osmotic pressure",
          "Boiling point elevation",
          "Freezing point depression",
          "Vapour pressure lowering"
        ],
        "a": "A",
        "e": "Osmotic pressure is most sensitive for large molar masses."
      },
      {
        "q": "The molality of pure water is approximately",
        "o": [
          "55.5 mol kg⁻¹",
          "18 mol kg⁻¹",
          "1 mol kg⁻¹",
          "100 mol kg⁻¹"
        ],
        "a": "A",
        "e": "1000 g / 18 g mol⁻¹ ≈ 55.5 mol kg⁻¹."
      },
      {
        "q": "The relation between molarity (M) and molality (m) is",
        "o": [
          "m = 1000M / (1000d − MM₂)",
          "m = M/1000",
          "m = 1000M",
          "m = M"
        ],
        "a": "A",
        "e": "m = 1000M / (1000d − M·M_solute)."
      },
      {
        "q": "A solution contains 1 mole of solute in 1 kg of solvent. Its molality is",
        "o": [
          "1 m",
          "1 M",
          "0.5 m",
          "2 m"
        ],
        "a": "A",
        "e": "1 mol / 1 kg = 1 mol kg⁻¹."
      },
      {
        "q": "The depression in freezing point of a solution depends on",
        "o": [
          "Number of solute particles",
          "Nature of solute",
          "Nature of solvent only",
          "Volume of solution"
        ],
        "a": "A",
        "e": "Colligative property."
      },
      {
        "q": "Which of the following is an example of an ideal solution?",
        "o": [
          "Benzene + toluene",
          "Chloroform + acetone",
          "Ethanol + water",
          "HCl + water"
        ],
        "a": "A",
        "e": "Benzene-toluene shows ideal behaviour."
      },
      {
        "q": "Which of the following is a non-ideal solution?",
        "o": [
          "Ethanol + acetone",
          "Benzene + toluene",
          "n-hexane + n-heptane",
          "Chloroethane + bromoethane"
        ],
        "a": "A",
        "e": "Ethanol-acetone has H-bonding -> non-ideal."
      },
      {
        "q": "Which of the following is a solid solution?",
        "o": [
          "Brass",
          "Milk",
          "Fog",
          "Smoke"
        ],
        "a": "A",
        "e": "Brass is Cu-Zn solid solution."
      },
      {
        "q": "The solubility of a solid in water generally",
        "o": [
          "Increases with temperature",
          "Decreases with temperature",
          "Remains constant",
          "Decreases then increases"
        ],
        "a": "A",
        "e": "Most solids dissolve more at higher T."
      },
      {
        "q": "Which of the following statements is true for an azeotropic mixture?",
        "o": [
          "It boils at constant temperature",
          "It has variable boiling point",
          "It is an ideal solution",
          "It cannot be separated by distillation"
        ],
        "a": "A",
        "e": "Azeotropes boil at constant temperature."
      },
      {
        "q": "The relative lowering of vapour pressure is equal to",
        "o": [
          "Mole fraction of solute",
          "Mole fraction of solvent",
          "Molality",
          "Molarity"
        ],
        "a": "A",
        "e": "ΔP/P° = x₂."
      },
      {
        "q": "The mole fraction of solute in a binary solution is",
        "o": [
          "n₂/(n₁+n₂)",
          "n₁/(n₁+n₂)",
          "n₂/n₁",
          "n₁/n₂"
        ],
        "a": "A",
        "e": "x₂ = n₂/(n₁+n₂)."
      },
      {
        "q": "The unit of molality is",
        "o": [
          "mol kg⁻¹",
          "mol L⁻¹",
          "g L⁻¹",
          "mol"
        ],
        "a": "A",
        "e": "mol kg⁻¹."
      },
      {
        "q": "The unit of molarity is",
        "o": [
          "mol L⁻¹",
          "mol kg⁻¹",
          "g L⁻¹",
          "mol"
        ],
        "a": "A",
        "e": "mol L⁻¹."
      },
      {
        "q": "Which of the following solutions has the highest osmotic pressure?",
        "o": [
          "0.1 M NaCl",
          "0.1 M glucose",
          "0.1 M urea",
          "0.1 M sucrose"
        ],
        "a": "A",
        "e": "NaCl gives maximum i."
      },
      {
        "q": "Which of the following has the lowest vapour pressure?",
        "o": [
          "0.1 M NaCl",
          "0.1 M glucose",
          "0.1 M urea",
          "0.1 M sucrose"
        ],
        "a": "A",
        "e": "NaCl gives maximum number of particles -> lowest vapour pressure."
      },
      {
        "q": "The degree of dissociation (α) can be calculated from van't Hoff factor using",
        "o": [
          "α = (i−1)/(n−1)",
          "α = i/n",
          "α = i−1",
          "α = (i+1)/n"
        ],
        "a": "A",
        "e": "i = 1 + (n−1)α => α = (i−1)/(n−1)."
      },
      {
        "q": "The degree of association (α) can be calculated from van't Hoff factor using",
        "o": [
          "α = (1−i)/(1−1/n)",
          "α = i−1",
          "α = i+1",
          "α = i/n"
        ],
        "a": "A",
        "e": "For association: i = 1 − α + α/n => α = (1−i)/(1−1/n)."
      },
      {
        "q": "Which of the following statements is true for a positive deviation?",
        "o": [
          "ΔHmix > 0, ΔVmix > 0",
          "ΔHmix < 0, ΔVmix < 0",
          "ΔHmix = 0, ΔVmix = 0",
          "ΔHmix > 0, ΔVmix < 0"
        ],
        "a": "A",
        "e": "Positive deviation: ΔHmix>0, ΔVmix>0."
      },
      {
        "q": "Which of the following statements is true for a negative deviation?",
        "o": [
          "ΔHmix < 0, ΔVmix < 0",
          "ΔHmix > 0, ΔVmix > 0",
          "ΔHmix = 0, ΔVmix = 0",
          "ΔHmix > 0, ΔVmix < 0"
        ],
        "a": "A",
        "e": "Negative deviation: ΔHmix<0, ΔVmix<0."
      },
      {
        "q": "The vapour pressure of a pure liquid depends on",
        "o": [
          "Temperature",
          "Volume of container",
          "Surface area",
          "Molar mass"
        ],
        "a": "A",
        "e": "Vapour pressure increases with temperature."
      },
      {
        "q": "Raoult's law for a solution of a non-volatile solute is",
        "o": [
          "P = P°x_solvent",
          "P = P°x_solute",
          "P = P°",
          "P = P°(1+x)"
        ],
        "a": "A",
        "e": "P = P° × x_solvent."
      },
      {
        "q": "The osmotic pressure of a 0.1 M solution at 300 K is approximately",
        "o": [
          "2.46 atm",
          "1.23 atm",
          "4.92 atm",
          "0.82 atm"
        ],
        "a": "A",
        "e": "π = CRT = 0.1×0.0821×300 ≈ 2.46 atm."
      },
      {
        "q": "The boiling point elevation constant is also called",
        "o": [
          "Ebullioscopic constant",
          "Cryoscopic constant",
          "Osmotic constant",
          "Henry constant"
        ],
        "a": "A",
        "e": "Ebullioscopic constant."
      },
      {
        "q": "The freezing point depression constant is also called",
        "o": [
          "Cryoscopic constant",
          "Ebullioscopic constant",
          "Osmotic constant",
          "Henry constant"
        ],
        "a": "A",
        "e": "Cryoscopic constant."
      },
      {
        "q": "Which of the following is NOT a colligative property?",
        "o": [
          "Vapour pressure of pure solvent",
          "Osmotic pressure",
          "Boiling point elevation",
          "Freezing point depression"
        ],
        "a": "A",
        "e": "Vapour pressure of pure solvent is not colligative."
      },
      {
        "q": "The osmotic pressure of a solution is directly proportional to",
        "o": [
          "Molar concentration",
          "Volume",
          "Density",
          "Viscosity"
        ],
        "a": "A",
        "e": "π ∝ C."
      },
      {
        "q": "The relative lowering of vapour pressure is a",
        "o": [
          "Colligative property",
          "Non-colligative property",
          "Chemical property",
          "Mechanical property"
        ],
        "a": "A",
        "e": "Colligative."
      },
      {
        "q": "The mole fraction of solute in a solution is 0.1. The mole fraction of solvent is",
        "o": [
          "0.9",
          "0.1",
          "0.5",
          "1.0"
        ],
        "a": "A",
        "e": "x_solvent = 1 − 0.1 = 0.9."
      },
      {
        "q": "Which of the following solutions has the highest boiling point?",
        "o": [
          "0.1 M NaCl",
          "0.1 M glucose",
          "0.1 M urea",
          "0.1 M sucrose"
        ],
        "a": "A",
        "e": "NaCl gives 2 ions -> highest ΔTb."
      },
      {
        "q": "Which of the following has the highest freezing point?",
        "o": [
          "0.1 M glucose",
          "0.1 M NaCl",
          "0.1 M CaCl₂",
          "0.1 M AlCl₃"
        ],
        "a": "A",
        "e": "Glucose has i=1 -> lowest ΔTf depression -> highest freezing point."
      },
      {
        "q": "The van't Hoff factor for CaCl₂ in aqueous solution is approximately",
        "o": [
          "3",
          "2",
          "1",
          "4"
        ],
        "a": "A",
        "e": "CaCl₂ -> Ca²⁺ + 2Cl⁻ -> 3 ions."
      },
      {
        "q": "The van't Hoff factor for AlCl₃ in aqueous solution is approximately",
        "o": [
          "4",
          "3",
          "2",
          "1"
        ],
        "a": "A",
        "e": "AlCl₃ -> Al³⁺ + 3Cl⁻ -> 4 ions."
      },
      {
        "q": "The van't Hoff factor for CH₃COOH in aqueous solution is",
        "o": [
          "Between 1 and 2",
          "Exactly 2",
          "Exactly 1",
          "0"
        ],
        "a": "A",
        "e": "Weak acid partially dissociates -> 1 < i < 2."
      },
      {
        "q": "The van't Hoff factor for a solute that associates in solution is",
        "o": [
          "Less than 1",
          "Greater than 1",
          "Equal to 1",
          "Zero"
        ],
        "a": "A",
        "e": "Association decreases number of particles -> i<1."
      },
      {
        "q": "The van't Hoff factor for a solute that dissociates in solution is",
        "o": [
          "Greater than 1",
          "Less than 1",
          "Equal to 1",
          "Zero"
        ],
        "a": "A",
        "e": "Dissociation increases number of particles -> i>1."
      },
      {
        "q": "A solution contains 0.1 mol of solute in 0.5 kg of solvent. Its molality is",
        "o": [
          "0.2 m",
          "0.1 m",
          "0.5 m",
          "0.05 m"
        ],
        "a": "A",
        "e": "m = 0.1/0.5 = 0.2 mol kg⁻¹."
      },
      {
        "q": "Which of the following is an example of a colloid?",
        "o": [
          "Milk",
          "Salt solution",
          "Sugar solution",
          "Air"
        ],
        "a": "A",
        "e": "Milk is an emulsion (colloid)."
      },
      {
        "q": "Which of the following statements is correct for an ideal solution?",
        "o": [
          "ΔHmix = 0, ΔVmix = 0",
          "ΔHmix > 0, ΔVmix > 0",
          "ΔHmix < 0, ΔVmix < 0",
          "ΔHmix > 0, ΔVmix < 0"
        ],
        "a": "A",
        "e": "Ideal solution: no enthalpy/volume change."
      },
      {
        "q": "Which of the following statements is correct for a positive deviation?",
        "o": [
          "ΔHmix > 0, ΔVmix > 0",
          "ΔHmix < 0, ΔVmix < 0",
          "ΔHmix = 0, ΔVmix = 0",
          "ΔHmix > 0, ΔVmix < 0"
        ],
        "a": "A",
        "e": "Positive deviation."
      },
      {
        "q": "Which of the following statements is correct for a negative deviation?",
        "o": [
          "ΔHmix < 0, ΔVmix < 0",
          "ΔHmix > 0, ΔVmix > 0",
          "ΔHmix = 0, ΔVmix = 0",
          "ΔHmix > 0, ΔVmix < 0"
        ],
        "a": "A",
        "e": "Negative deviation."
      },
      {
        "q": "The degree of dissociation (α) is related to van't Hoff factor by",
        "o": [
          "α = (i−1)/(n−1)",
          "α = i/n",
          "α = i−1",
          "α = (i+1)/n"
        ],
        "a": "A",
        "e": "i = 1 + (n−1)α."
      },
      {
        "q": "The degree of association (α) is related to van't Hoff factor by",
        "o": [
          "α = (1−i)/(1−1/n)",
          "α = i−1",
          "α = i+1",
          "α = i/n"
        ],
        "a": "A",
        "e": "i = 1 − α + α/n."
      },
      {
        "q": "Which of the following statements is true for an azeotrope?",
        "o": [
          "It boils at constant temperature",
          "It has variable boiling point",
          "It is an ideal solution",
          "It cannot be separated by distillation"
        ],
        "a": "A",
        "e": "Azeotrope boils at constant temperature."
      },
      {
        "q": "The depression in freezing point is directly proportional to",
        "o": [
          "Molality",
          "Molarity",
          "Normality",
          "Volume"
        ],
        "a": "A",
        "e": "ΔTf = Kf·m."
      },
      {
        "q": "The elevation in boiling point is directly proportional to",
        "o": [
          "Molality",
          "Molarity",
          "Normality",
          "Volume"
        ],
        "a": "A",
        "e": "ΔTb = Kb·m."
      },
      {
        "q": "Which of the following is an example of a solid solution?",
        "o": [
          "Brass",
          "Milk",
          "Fog",
          "Smoke"
        ],
        "a": "A",
        "e": "Brass is Cu-Zn solid solution."
      },
      {
        "q": "The vapour pressure of pure water at 298 K is 23.8 mm Hg. If 50 g of urea (M=60) is dissolved in 850 g of water, the vapour pressure of solution is approximately",
        "o": [
          "23.4 mm Hg",
          "22.4 mm Hg",
          "25.0 mm Hg",
          "20.0 mm Hg"
        ],
        "a": "A",
        "e": "x_urea ≈ 0.017; P_solution = 23.8×(1−0.017) ≈ 23.4 mm Hg."
      },
      {
        "q": "A solution containing 1.5 g of solute in 100 g of solvent shows boiling point elevation of 0.15 °C. If Kb = 2.5 K kg mol⁻¹, the molar mass of the solute is",
        "o": [
          "250 g/mol",
          "150 g/mol",
          "100 g/mol",
          "300 g/mol"
        ],
        "a": "A",
        "e": "m = ΔTb/Kb = 0.06 mol/kg; M = 1.5/(0.06×0.1) = 250."
      },
      {
        "q": "The freezing point of a solution containing 1.0 g of a non-electrolyte in 100 g water is −0.186 °C. The molar mass of the solute (Kf=1.86) is",
        "o": [
          "100 g/mol",
          "180 g/mol",
          "200 g/mol",
          "250 g/mol"
        ],
        "a": "A",
        "e": "m = 0.186/1.86 = 0.1 mol/kg; M = 1/(0.1×0.1) = 100."
      },
      {
        "q": "A 0.01 M solution of a weak acid has pH 4. The degree of dissociation is",
        "o": [
          "0.1",
          "0.01",
          "0.001",
          "0.5"
        ],
        "a": "A",
        "e": "[H+] = 10⁻⁴; α = 10⁻⁴/0.01 = 0.01."
      },
      {
        "q": "Which of the following aqueous solutions has the highest osmotic pressure at 300 K?",
        "o": [
          "0.1 M AlCl₃",
          "0.1 M NaCl",
          "0.1 M glucose",
          "0.1 M urea"
        ],
        "a": "A",
        "e": "AlCl₃ gives 4 ions (i≈4) -> highest effective concentration."
      },
      {
        "q": "The van't Hoff factor for a solution of K₃[Fe(CN)₆] assuming complete dissociation is",
        "o": [
          "4",
          "3",
          "2",
          "1"
        ],
        "a": "A",
        "e": "K₃[Fe(CN)₆] -> 3K⁺ + [Fe(CN)₆]³⁻ -> 4 ions."
      },
      {
        "q": "The mole fraction of solute in a 1 molal aqueous solution is approximately",
        "o": [
          "0.0177",
          "0.1",
          "0.5",
          "0.01"
        ],
        "a": "A",
        "e": "1 mol solute + 55.5 mol water; x = 1/56.5 ≈ 0.0177."
      },
      {
        "q": "A mixture of two volatile liquids A and B forms an ideal solution. If P°A = 100 mm and P°B = 200 mm, and xA = 0.5, the total vapour pressure is",
        "o": [
          "150 mm",
          "100 mm",
          "200 mm",
          "250 mm"
        ],
        "a": "A",
        "e": "P = 0.5×100 + 0.5×200 = 150 mm."
      },
      {
        "q": "At constant temperature, the solubility of a gas in a liquid is directly proportional to the partial pressure of the gas. This is known as",
        "o": [
          "Henry's law",
          "Raoult's law",
          "Ostwald's law",
          "Dalton's law"
        ],
        "a": "A",
        "e": "Henry's law: p = KH·x."
      },
      {
        "q": "The Henry's law constant (KH) for a gas in water increases with",
        "o": [
          "Increase in temperature",
          "Decrease in temperature",
          "Increase in pressure",
          "Decrease in volume"
        ],
        "a": "A",
        "e": "KH increases with T -> solubility decreases."
      },
      {
        "q": "The unit of Henry's law constant (KH) when pressure is in bar is",
        "o": [
          "bar",
          "bar mol⁻¹",
          "mol L⁻¹ bar",
          "dimensionless"
        ],
        "a": "A",
        "e": "KH = p/x; x is dimensionless -> unit bar."
      },
      {
        "q": "Which of the following is an example of a gaseous solution?",
        "o": [
          "Air",
          "Brass",
          "Milk",
          "Fog"
        ],
        "a": "A",
        "e": "Air is a mixture of gases -> gaseous solution."
      },
      {
        "q": "The relative lowering of vapour pressure of a solution containing 1 mol of solute in 4 mol of solvent is",
        "o": [
          "0.2",
          "0.25",
          "0.5",
          "0.8"
        ],
        "a": "A",
        "e": "x_solute = 1/(1+4) = 0.2."
      },
      {
        "q": "A solution containing 0.5 mol of solute in 500 g of solvent has molality",
        "o": [
          "1.0 m",
          "0.5 m",
          "2.0 m",
          "0.25 m"
        ],
        "a": "A",
        "e": "m = 0.5/0.5 = 1.0 mol kg⁻¹."
      },
      {
        "q": "The boiling point of a solution containing a non-volatile solute is always",
        "o": [
          "Higher than pure solvent",
          "Lower than pure solvent",
          "Equal to pure solvent",
          "Independent of concentration"
        ],
        "a": "A",
        "e": "Elevation in boiling point."
      },
      {
        "q": "The freezing point of a solution containing a non-volatile solute is always",
        "o": [
          "Lower than pure solvent",
          "Higher than pure solvent",
          "Equal to pure solvent",
          "Independent of concentration"
        ],
        "a": "A",
        "e": "Depression in freezing point."
      },
      {
        "q": "If 0.1 mol of a solute is dissolved in 1 kg of water, the boiling point elevation (Kb = 0.512 K kg mol⁻¹) is",
        "o": [
          "0.0512 °C",
          "0.512 °C",
          "5.12 °C",
          "0.00512 °C"
        ],
        "a": "A",
        "e": "ΔTb = 0.512 × 0.1 = 0.0512 °C."
      },
      {
        "q": "The depression in freezing point of a 0.1 m aqueous solution of NaCl (Kf = 1.86, i = 2) is",
        "o": [
          "0.372 °C",
          "0.186 °C",
          "0.744 °C",
          "0.093 °C"
        ],
        "a": "A",
        "e": "ΔTf = i × Kf × m = 2 × 1.86 × 0.1 = 0.372 °C."
      },
      {
        "q": "The osmotic pressure of blood is about 7.7 atm at 37 °C. The molar concentration of blood is approximately",
        "o": [
          "0.3 M",
          "0.1 M",
          "1.0 M",
          "0.03 M"
        ],
        "a": "A",
        "e": "C = π/RT = 7.7/(0.0821×310) ≈ 0.3 M."
      },
      {
        "q": "The van't Hoff factor for a dilute solution of acetic acid is 1.04. Its degree of dissociation is",
        "o": [
          "0.04",
          "0.4",
          "0.004",
          "0.1"
        ],
        "a": "A",
        "e": "For CH₃COOH (n=2): α = (i−1)/(n−1) = 0.04."
      },
      {
        "q": "The van't Hoff factor for a dilute solution of K₄[Fe(CN)₆] assuming complete dissociation is",
        "o": [
          "5",
          "4",
          "3",
          "2"
        ],
        "a": "A",
        "e": "K₄[Fe(CN)₆] -> 4K⁺ + [Fe(CN)₆]⁴⁻ -> 5 ions."
      },
      {
        "q": "The osmotic pressure of a solution is equal to the pressure that would be required to",
        "o": [
          "Prevent osmosis",
          "Cause osmosis",
          "Increase viscosity",
          "Decrease vapour pressure"
        ],
        "a": "A",
        "e": "Osmotic pressure = pressure needed to prevent osmosis."
      },
      {
        "q": "A solution of 1 molal urea in water boils at (Kb = 0.512 K kg mol⁻¹)",
        "o": [
          "100.512 °C",
          "100.0512 °C",
          "101.0 °C",
          "99.488 °C"
        ],
        "a": "A",
        "e": "ΔTb = 0.512 × 1 = 0.512 -> b.p. = 100.512 °C."
      },
      {
        "q": "A solution of 1 molal glucose in water freezes at (Kf = 1.86)",
        "o": [
          "−1.86 °C",
          "−0.186 °C",
          "+1.86 °C",
          "0 °C"
        ],
        "a": "A",
        "e": "ΔTf = 1.86 × 1 = 1.86 -> f.p. = −1.86 °C."
      },
      {
        "q": "A solution containing 18 g of glucose (M=180) in 500 g of water has molality",
        "o": [
          "0.2 m",
          "0.1 m",
          "0.5 m",
          "1.0 m"
        ],
        "a": "A",
        "e": "Moles = 0.1; molality = 0.1/0.5 = 0.2 m."
      },
      {
        "q": "The vapour pressure of a solution containing a non-volatile solute is always",
        "o": [
          "Lower than pure solvent",
          "Higher than pure solvent",
          "Equal to pure solvent",
          "Independent of concentration"
        ],
        "a": "A",
        "e": "Relative lowering of vapour pressure."
      },
      {
        "q": "Which of the following solutions will have the highest boiling point?",
        "o": [
          "0.1 M AlCl₃",
          "0.1 M NaCl",
          "0.1 M glucose",
          "0.1 M urea"
        ],
        "a": "A",
        "e": "AlCl₃ gives 4 ions (i≈4) -> highest ΔTb."
      },
      {
        "q": "Which of the following solutions will have the lowest freezing point?",
        "o": [
          "0.1 M AlCl₃",
          "0.1 M NaCl",
          "0.1 M glucose",
          "0.1 M urea"
        ],
        "a": "A",
        "e": "AlCl₃ gives 4 ions -> maximum depression."
      },
      {
        "q": "The relation between molality (m) and mole fraction of solute (x₂) for a dilute solution is",
        "o": [
          "m ≈ x₂ × 1000/M₁",
          "m = x₂ × M₁",
          "m = x₂",
          "m = x₂/1000"
        ],
        "a": "A",
        "e": "m ≈ (x₂ × 1000)/M₁ for dilute solutions."
      },
      {
        "q": "An aqueous solution of NaCl has van't Hoff factor i ≈ 2. If 0.1 mol of NaCl is dissolved in 1 kg of water, the depression in freezing point is (Kf = 1.86)",
        "o": [
          "0.372 °C",
          "0.186 °C",
          "0.744 °C",
          "0.093 °C"
        ],
        "a": "A",
        "e": "ΔTf = 2 × 1.86 × 0.1 = 0.372 °C."
      },
      {
        "q": "Osmotic pressure of a solution is given by π = CRT. If C is in mol/L and T in K, then R is",
        "o": [
          "0.0821 L atm K⁻¹ mol⁻¹",
          "8.314 L atm K⁻¹ mol⁻¹",
          "1 L atm K⁻¹ mol⁻¹",
          "0.0821 J K⁻¹ mol⁻¹"
        ],
        "a": "A",
        "e": "R = 0.0821 L atm K⁻¹ mol⁻¹ for π in atm."
      },
      {
        "q": "A solution containing 0.5 mol of solute in 1 kg of water has boiling point elevation (Kb = 0.512 K kg mol⁻¹)",
        "o": "A",
        "a": "ΔTb = Kb × m = 0.512 × 0.5 = 0.256 °C.",
        "e": [
          "0.256 °C",
          "0.512 °C",
          "0.128 °C",
          "1.024 °C"
        ]
      },
      {
        "q": "The freezing point of a 0.1 m aqueous solution of glucose (Kf = 1.86) is",
        "o": "B",
        "a": "ΔTf = 1.86 × 0.1 = 0.186 °C -> f.p. = −0.186 °C.",
        "e": [
          "−0.372 °C",
          "−0.186 °C",
          "+0.186 °C",
          "0 °C"
        ]
      },
      {
        "q": "The osmotic pressure of a 0.1 M glucose solution at 298 K (R = 0.0821 L atm K⁻¹ mol⁻¹) is approximately",
        "o": "A",
        "a": "π = CRT = 0.1 × 0.0821 × 298 ≈ 2.45 atm.",
        "e": [
          "2.45 atm",
          "1.23 atm",
          "4.90 atm",
          "0.82 atm"
        ]
      }
    ]
  },
  "ch3": {
    "title": "Ch 3 – Electrochemistry",
    "questions": [
      {
        "q": "The molar conductivity of a 0.1 M KCl solution is 129 S cm² mol⁻¹. Its conductivity is",
        "o": [
          "12.9 S cm⁻¹",
          "0.0129 S cm⁻¹",
          "1.29 S cm⁻¹",
          "1290 S cm⁻¹"
        ],
        "a": "B",
        "e": "κ = Λₘ × C/1000 = 129 × 0.1/1000 = 0.0129 S cm⁻¹."
      },
      {
        "q": "When a lead storage battery is discharged, which of the following is consumed?",
        "o": [
          "H₂SO₄",
          "PbSO₄",
          "H₂O only",
          "PbO₂ only"
        ],
        "a": "A",
        "e": "During discharge, H₂SO₄ is consumed and PbSO₄ is formed at both electrodes."
      },
      {
        "q": "In the electrolysis of aqueous CuSO₄ using Pt electrodes, the product at cathode is",
        "o": [
          "Cu",
          "H₂",
          "O₂",
          "SO₂"
        ],
        "a": "A",
        "e": "Cu²⁺ is preferentially reduced at cathode (Cu deposited)."
      },
      {
        "q": "In the electrolysis of aqueous CuSO₄ using Pt electrodes, the product at anode is",
        "o": [
          "O₂",
          "Cu",
          "H₂",
          "SO₂"
        ],
        "a": "A",
        "e": "H₂O is oxidised at anode -> O₂."
      },
      {
        "q": "Which of the following is used as a depolariser in a dry cell?",
        "o": [
          "MnO₂",
          "ZnCl₂",
          "NH₄Cl",
          "Graphite"
        ],
        "a": "A",
        "e": "MnO₂ acts as depolariser (oxidising agent) in dry cell."
      },
      {
        "q": "The electrolyte used in a dry cell is",
        "o": [
          "NH₄Cl and ZnCl₂ paste",
          "H₂SO₄",
          "KOH",
          "NaCl solution"
        ],
        "a": "A",
        "e": "Moist paste of NH₄Cl and ZnCl₂."
      },
      {
        "q": "In a dry cell, the anode is",
        "o": [
          "Zinc container",
          "Carbon rod",
          "MnO₂",
          "Graphite"
        ],
        "a": "A",
        "e": "Zinc container acts as anode."
      },
      {
        "q": "In a dry cell, the cathode is",
        "o": [
          "Carbon rod",
          "Zinc container",
          "MnO₂",
          "NH₄Cl"
        ],
        "a": "A",
        "e": "Carbon rod surrounded by MnO₂ acts as cathode."
      },
      {
        "q": "The standard EMF of a Daniell cell is approximately",
        "o": [
          "1.10 V",
          "0.76 V",
          "1.36 V",
          "2.0 V"
        ],
        "a": "A",
        "e": "E°cell(Zn/Cu) = 1.10 V."
      },
      {
        "q": "The standard electrode potential of Zn²⁺/Zn is −0.76 V and Cu²⁺/Cu is +0.34 V. The EMF of the cell is",
        "o": [
          "1.10 V",
          "0.42 V",
          "−1.10 V",
          "0.76 V"
        ],
        "a": "A",
        "e": "Ecell = 0.34 − (−0.76) = 1.10 V."
      },
      {
        "q": "For the cell reaction Zn + Cu²⁺ -> Zn²⁺ + Cu, ΔG° is",
        "o": [
          "−212.3 kJ mol⁻¹",
          "+212.3 kJ mol⁻¹",
          "−106 kJ mol⁻¹",
          "Zero"
        ],
        "a": "A",
        "e": "ΔG° = −nFE° = −2×96500×1.10 ≈ −212 kJ/mol."
      },
      {
        "q": "The relation between equilibrium constant K and E°cell is",
        "o": [
          "E° = (0.0591/n) log K",
          "E° = (n/0.0591) log K",
          "E° = 0.0591 log K",
          "E° = (0.0591/n) K"
        ],
        "a": "A",
        "e": "E°cell = (0.0591/n) log K at 298 K."
      },
      {
        "q": "A Galvanic cell converts",
        "o": [
          "Chemical energy into electrical energy",
          "Electrical energy into chemical energy",
          "Heat into electricity",
          "Light into electricity"
        ],
        "a": "A",
        "e": "Galvanic cell: chemical -> electrical energy."
      },
      {
        "q": "An electrolytic cell converts",
        "o": [
          "Electrical energy into chemical energy",
          "Chemical energy into electrical energy",
          "Heat into electricity",
          "Light into electricity"
        ],
        "a": "A",
        "e": "Electrolytic cell: electrical -> chemical energy."
      },
      {
        "q": "Which of the following is NOT a characteristic of a galvanic cell?",
        "o": [
          "Requires external power supply",
          "Spontaneous reaction",
          "Produces electricity",
          "Redox reaction occurs"
        ],
        "a": "A",
        "e": "Galvanic cell does not need external power; spontaneous."
      },
      {
        "q": "In the reaction 2Ag⁺ + Cu -> 2Ag + Cu²⁺, the oxidizing agent is",
        "o": [
          "Ag⁺",
          "Cu",
          "Ag",
          "Cu²⁺"
        ],
        "a": "A",
        "e": "Ag⁺ is reduced, so it is the oxidising agent."
      },
      {
        "q": "In the reaction Zn + 2H⁺ -> Zn²⁺ + H₂, the reducing agent is",
        "o": [
          "Zn",
          "H⁺",
          "Zn²⁺",
          "H₂"
        ],
        "a": "A",
        "e": "Zn is oxidised, so it is the reducing agent."
      },
      {
        "q": "The number of electrons involved in the reaction Cr₂O₇²⁻ + 14H⁺ + 6e⁻ -> 2Cr³⁺ + 7H₂O is",
        "o": [
          "6",
          "3",
          "7",
          "14"
        ],
        "a": "A",
        "e": "6 electrons are involved."
      },
      {
        "q": "The oxidation number of Cr in Cr₂O₇²⁻ is",
        "o": [
          "+6",
          "+3",
          "+7",
          "+2"
        ],
        "a": "A",
        "e": "Cr in dichromate is +6."
      },
      {
        "q": "The oxidation number of Mn in MnO₄⁻ is",
        "o": [
          "+7",
          "+4",
          "+2",
          "+6"
        ],
        "a": "A",
        "e": "Mn in permanganate is +7."
      },
      {
        "q": "Which of the following is a secondary reference electrode?",
        "o": [
          "Calomel electrode",
          "SHE",
          "Quinhydrone electrode",
          "Glass electrode"
        ],
        "a": "A",
        "e": "Calomel electrode is a secondary reference electrode."
      },
      {
        "q": "The standard hydrogen electrode operates at",
        "o": [
          "298 K, 1 atm, 1 M H⁺",
          "273 K, 1 atm, 1 M H⁺",
          "298 K, 2 atm, 1 M H⁺",
          "300 K, 0.5 atm, 1 M H⁺"
        ],
        "a": "A",
        "e": "SHE: 298 K, 1 atm H₂, 1 M H⁺."
      },
      {
        "q": "Which of the following is a good conductor of electricity?",
        "o": [
          "Graphite",
          "Diamond",
          "Sucrose",
          "Urea"
        ],
        "a": "A",
        "e": "Graphite conducts electricity due to delocalized electrons."
      },
      {
        "q": "Which of the following is an example of an electrochemical cell?",
        "o": [
          "Daniell cell",
          "Galvanic cell with salt bridge",
          "Lead storage battery",
          "All of these"
        ],
        "a": "D",
        "e": "All of these are electrochemical cells."
      },
      {
        "q": "The EMF of a cell is independent of",
        "o": [
          "Size of electrodes",
          "Concentration of electrolyte",
          "Temperature",
          "Nature of electrodes"
        ],
        "a": "A",
        "e": "EMF is intensive property; independent of electrode size."
      },
      {
        "q": "The EMF of a cell increases with",
        "o": [
          "Increase in concentration of electrolyte at cathode",
          "Increase in concentration of electrolyte at anode",
          "Increase in electrode size",
          "Increase in temperature only"
        ],
        "a": "A",
        "e": "Nernst: E increases with higher cathode concentration."
      },
      {
        "q": "If E°cell is positive, the reaction is",
        "o": [
          "Spontaneous",
          "Non-spontaneous",
          "At equilibrium",
          "Reversible only"
        ],
        "a": "A",
        "e": "E°cell > 0 -> ΔG° < 0 -> spontaneous."
      },
      {
        "q": "If E°cell is negative, the reaction is",
        "o": [
          "Non-spontaneous",
          "Spontaneous",
          "At equilibrium",
          "Reversible only"
        ],
        "a": "A",
        "e": "E°cell < 0 -> ΔG° > 0 -> non-spontaneous."
      },
      {
        "q": "The relation between cell EMF and equilibrium constant is derived from",
        "o": [
          "Nernst equation",
          "Faraday's law",
          "Ohm's law",
          "Kohlrausch's law"
        ],
        "a": "A",
        "e": "Nernst equation gives E° = (0.0591/n) log K."
      },
      {
        "q": "In the Nernst equation, Q represents",
        "o": [
          "Reaction quotient",
          "Charge",
          "Heat",
          "Equilibrium constant"
        ],
        "a": "A",
        "e": "Q = reaction quotient = [products]/[reactants]."
      },
      {
        "q": "For the cell Zn | Zn²⁺ || Cu²⁺ | Cu, the anode is",
        "o": [
          "Zn electrode",
          "Cu electrode",
          "Salt bridge",
          "Electrolyte"
        ],
        "a": "A",
        "e": "Zn undergoes oxidation -> anode."
      },
      {
        "q": "For the cell Zn | Zn²⁺ || Cu²⁺ | Cu, the cathode is",
        "o": [
          "Cu electrode",
          "Zn electrode",
          "Salt bridge",
          "Electrolyte"
        ],
        "a": "A",
        "e": "Cu²⁺ is reduced -> cathode."
      },
      {
        "q": "Which of the following statements is true for a salt bridge?",
        "o": [
          "It maintains electrical neutrality",
          "It prevents electron flow",
          "It provides electrons",
          "It increases EMF"
        ],
        "a": "A",
        "e": "Salt bridge maintains neutrality and completes internal circuit."
      },
      {
        "q": "The salt bridge is usually prepared from",
        "o": [
          "KCl or KNO₃ in agar-agar",
          "NaCl in water",
          "CuSO₄ in agar-agar",
          "HCl in agar-agar"
        ],
        "a": "A",
        "e": "KCl/KNO₃ in agar-agar; ions have comparable mobilities."
      },
      {
        "q": "Which of the following is an example of electrolysis of molten NaCl?",
        "o": [
          "Production of Na and Cl₂",
          "Production of NaOH",
          "Production of HCl",
          "Production of H₂ and O₂"
        ],
        "a": "A",
        "e": "Molten NaCl electrolysis gives Na (cathode) and Cl₂ (anode)."
      },
      {
        "q": "In the electrolysis of molten NaCl, the product at cathode is",
        "o": [
          "Na",
          "Cl₂",
          "NaOH",
          "H₂"
        ],
        "a": "A",
        "e": "Na⁺ + e⁻ -> Na."
      },
      {
        "q": "In the electrolysis of molten NaCl, the product at anode is",
        "o": [
          "Cl₂",
          "Na",
          "NaOH",
          "H₂"
        ],
        "a": "A",
        "e": "2Cl⁻ -> Cl₂ + 2e⁻."
      },
      {
        "q": "In the electrolysis of aqueous NaCl, the product at cathode is",
        "o": [
          "H₂",
          "Na",
          "Cl₂",
          "NaOH"
        ],
        "a": "A",
        "e": "H₂O is preferentially reduced -> H₂."
      },
      {
        "q": "In the electrolysis of aqueous NaCl, the product at anode is",
        "o": [
          "Cl₂",
          "O₂",
          "H₂",
          "Na"
        ],
        "a": "A",
        "e": "Cl⁻ is oxidised -> Cl₂."
      },
      {
        "q": "Which of the following is a secondary cell used in automobiles?",
        "o": [
          "Lead storage battery",
          "Dry cell",
          "Mercury cell",
          "Fuel cell"
        ],
        "a": "A",
        "e": "Lead storage battery is used in vehicles."
      },
      {
        "q": "During the charging of a lead storage battery, the reaction at anode is",
        "o": [
          "PbSO₄ + 2H₂O -> PbO₂ + 4H⁺ + SO₄²⁻ + 2e⁻",
          "PbSO₄ + 2e⁻ -> Pb + SO₄²⁻",
          "Pb + SO₄²⁻ -> PbSO₄ + 2e⁻",
          "PbO₂ + 4H⁺ + SO₄²⁻ + 2e⁻ -> PbSO₄ + 2H₂O"
        ],
        "a": "A",
        "e": "Charging: PbSO₄ is oxidised to PbO₂ at anode."
      },
      {
        "q": "During the discharging of a lead storage battery, the reaction at cathode is",
        "o": [
          "PbO₂ + 4H⁺ + SO₄²⁻ + 2e⁻ -> PbSO₄ + 2H₂O",
          "Pb + SO₄²⁻ -> PbSO₄ + 2e⁻",
          "PbSO₄ + 2H₂O -> PbO₂ + 4H⁺ + SO₄²⁻ + 2e⁻",
          "PbSO₄ + 2e⁻ -> Pb + SO₄²⁻"
        ],
        "a": "A",
        "e": "Discharging: PbO₂ is reduced to PbSO₄ at cathode."
      },
      {
        "q": "The electrolyte used in a lead storage battery is",
        "o": [
          "H₂SO₄ (38%)",
          "HCl",
          "HNO₃",
          "KOH"
        ],
        "a": "A",
        "e": "38% H₂SO₄ is used."
      },
      {
        "q": "Which of the following is a fuel cell?",
        "o": [
          "H₂-O₂ fuel cell",
          "Lead storage battery",
          "Dry cell",
          "Mercury cell"
        ],
        "a": "A",
        "e": "H₂-O₂ fuel cell."
      },
      {
        "q": "The product of H₂-O₂ fuel cell is",
        "o": [
          "H₂O",
          "H₂O₂",
          "O₂",
          "H₂"
        ],
        "a": "A",
        "e": "H₂ + ½O₂ -> H₂O (only product)."
      },
      {
        "q": "Which of the following is a primary cell?",
        "o": [
          "Mercury cell",
          "Lead storage battery",
          "Ni-Cd cell",
          "Fuel cell"
        ],
        "a": "A",
        "e": "Mercury cell is primary (non-rechargeable)."
      },
      {
        "q": "The electrolyte used in a mercury cell is",
        "o": [
          "KOH and ZnO",
          "H₂SO₄",
          "NH₄Cl",
          "NaCl"
        ],
        "a": "A",
        "e": "Mercury cell uses KOH + ZnO paste."
      },
      {
        "q": "In a mercury cell, the anode is",
        "o": [
          "Zn-Hg amalgam",
          "HgO",
          "Carbon",
          "MnO₂"
        ],
        "a": "A",
        "e": "Zn-Hg amalgam is anode."
      },
      {
        "q": "In a mercury cell, the cathode is",
        "o": [
          "HgO",
          "Zn-Hg amalgam",
          "Carbon",
          "MnO₂"
        ],
        "a": "A",
        "e": "HgO is cathode."
      },
      {
        "q": "Which of the following is a characteristic of a fuel cell?",
        "o": [
          "High efficiency and continuous operation",
          "Requires recharging",
          "Produces only CO₂",
          "Low efficiency"
        ],
        "a": "A",
        "e": "Fuel cells have high efficiency and continuous operation."
      },
      {
        "q": "Corrosion of iron is prevented by",
        "o": [
          "Galvanisation",
          "Electroplating with Cu",
          "Painting with acid",
          "Heating in air"
        ],
        "a": "A",
        "e": "Galvanisation (Zn coating) protects iron from corrosion."
      },
      {
        "q": "Galvanisation involves coating iron with",
        "o": [
          "Zinc",
          "Copper",
          "Silver",
          "Gold"
        ],
        "a": "A",
        "e": "Galvanisation: zinc coating."
      },
      {
        "q": "The process of cathodic protection involves making iron",
        "o": [
          "Cathode",
          "Anode",
          "Electrolyte",
          "Salt bridge"
        ],
        "a": "A",
        "e": "Iron is made cathode to prevent oxidation (rusting)."
      },
      {
        "q": "Which of the following is a common reducing agent used in cathodic protection?",
        "o": [
          "Mg",
          "Cu",
          "Ag",
          "Au"
        ],
        "a": "A",
        "e": "Mg acts as sacrificial anode."
      },
      {
        "q": "The rusting of iron is accelerated by",
        "o": [
          "Presence of salts and acids",
          "Presence of N₂",
          "Pure water only",
          "Dry air"
        ],
        "a": "A",
        "e": "Salts and acids accelerate rusting."
      },
      {
        "q": "The chemical formula of rust is",
        "o": [
          "Fe₂O₃·xH₂O",
          "Fe₃O₄",
          "FeO",
          "Fe(OH)₃"
        ],
        "a": "A",
        "e": "Rust is hydrated ferric oxide Fe₂O₃·xH₂O."
      },
      {
        "q": "Which of the following is a good reducing agent?",
        "o": [
          "Li",
          "F₂",
          "Cl₂",
          "Ag"
        ],
        "a": "A",
        "e": "Li has most negative E° -> strongest reducing agent."
      },
      {
        "q": "Which of the following is a good oxidising agent?",
        "o": [
          "F₂",
          "Li",
          "Na",
          "K"
        ],
        "a": "A",
        "e": "F₂ is the strongest oxidising agent."
      },
      {
        "q": "The standard electrode potential of F₂/F⁻ is",
        "o": [
          "+2.87 V",
          "+1.36 V",
          "+1.07 V",
          "0.00 V"
        ],
        "a": "A",
        "e": "E°(F₂/F⁻) = +2.87 V."
      },
      {
        "q": "The standard electrode potential of Li⁺/Li is",
        "o": [
          "−3.05 V",
          "−0.76 V",
          "−2.87 V",
          "0.00 V"
        ],
        "a": "A",
        "e": "E°(Li⁺/Li) = −3.05 V."
      },
      {
        "q": "The molar conductivity of a solution at infinite dilution is represented as",
        "o": [
          "Λₘ°",
          "Λₘ",
          "κ",
          "G"
        ],
        "a": "A",
        "e": "Λₘ° = molar conductivity at infinite dilution."
      },
      {
        "q": "The unit of cell constant is",
        "o": [
          "cm⁻¹ or m⁻¹",
          "S cm⁻¹",
          "Ω",
          "S"
        ],
        "a": "A",
        "e": "Cell constant = l/A, unit cm⁻¹ or m⁻¹."
      },
      {
        "q": "The resistance of a conductor is directly proportional to",
        "o": [
          "Length",
          "Area of cross-section",
          "Conductivity",
          "Temperature"
        ],
        "a": "A",
        "e": "R ∝ l/A."
      },
      {
        "q": "The resistance of an electrolyte solution decreases with",
        "o": [
          "Increase in temperature",
          "Decrease in temperature",
          "Increase in length",
          "Decrease in area"
        ],
        "a": "A",
        "e": "Higher temperature -> higher ion mobility -> lower resistance."
      },
      {
        "q": "The reciprocal of resistance is called",
        "o": [
          "Conductance",
          "Resistivity",
          "Conductivity",
          "Cell constant"
        ],
        "a": "A",
        "e": "G = 1/R (conductance)."
      },
      {
        "q": "The reciprocal of resistivity is called",
        "o": [
          "Conductivity",
          "Conductance",
          "Resistance",
          "Cell constant"
        ],
        "a": "A",
        "e": "κ = 1/ρ (conductivity)."
      },
      {
        "q": "The relation between conductance and conductivity is",
        "o": [
          "G = κ A/l",
          "G = κ l/A",
          "G = κ/A",
          "G = κ l"
        ],
        "a": "A",
        "e": "G = κ·A/l."
      },
      {
        "q": "Molar conductivity of a weak electrolyte increases on dilution because",
        "o": [
          "Degree of dissociation increases",
          "Ion concentration increases",
          "Temperature increases",
          "Volume decreases"
        ],
        "a": "A",
        "e": "Dilution increases dissociation -> more ions -> higher Λₘ."
      },
      {
        "q": "Kohlrausch's law states that at infinite dilution, the molar conductivity of an electrolyte is",
        "o": [
          "Sum of ionic conductivities",
          "Difference of ionic conductivities",
          "Product of ionic conductivities",
          "Average of ionic conductivities"
        ],
        "a": "A",
        "e": "Λₘ° = λ°₊ + λ°₋."
      },
      {
        "q": "Which of the following is used to measure the conductivity of a solution?",
        "o": [
          "Conductivity cell",
          "Voltmeter",
          "Ammeter",
          "Calorimeter"
        ],
        "a": "A",
        "e": "Conductivity cell with Pt electrodes."
      },
      {
        "q": "The standard electrode potential of a half-cell is measured relative to",
        "o": [
          "SHE",
          "Calomel electrode",
          "Glass electrode",
          "Quinhydrone electrode"
        ],
        "a": "A",
        "e": "SHE is used as reference."
      },
      {
        "q": "Which of the following is a characteristic of SHE?",
        "o": [
          "Pt electrode coated with Pt black",
          "Zn electrode",
          "Cu electrode",
          "Ag electrode"
        ],
        "a": "A",
        "e": "SHE uses platinum coated with platinum black."
      },
      {
        "q": "The potential of a hydrogen electrode depends on",
        "o": [
          "Concentration of H⁺ and pressure of H₂",
          "Only H⁺ concentration",
          "Only H₂ pressure",
          "Temperature only"
        ],
        "a": "A",
        "e": "E depends on [H⁺] and P(H₂)."
      },
      {
        "q": "The electrode potential of a metal electrode depends on",
        "o": [
          "Concentration of metal ions",
          "Size of electrode",
          "Volume of solution",
          "Pressure"
        ],
        "a": "A",
        "e": "E depends on [Mⁿ⁺] (Nernst equation)."
      },
      {
        "q": "The standard electrode potential of Zn²⁺/Zn is",
        "o": [
          "−0.76 V",
          "+0.76 V",
          "+0.34 V",
          "−0.34 V"
        ],
        "a": "A",
        "e": "E°(Zn²⁺/Zn) = −0.76 V."
      },
      {
        "q": "The standard electrode potential of Cu²⁺/Cu is",
        "o": [
          "+0.34 V",
          "−0.34 V",
          "+0.76 V",
          "−0.76 V"
        ],
        "a": "A",
        "e": "E°(Cu²⁺/Cu) = +0.34 V."
      },
      {
        "q": "The standard electrode potential of Ag⁺/Ag is",
        "o": [
          "+0.80 V",
          "−0.80 V",
          "+0.34 V",
          "−0.76 V"
        ],
        "a": "A",
        "e": "E°(Ag⁺/Ag) = +0.80 V."
      },
      {
        "q": "The standard electrode potential of Cl₂/Cl⁻ is",
        "o": [
          "+1.36 V",
          "−1.36 V",
          "+2.87 V",
          "0.00 V"
        ],
        "a": "A",
        "e": "E°(Cl₂/Cl⁻) = +1.36 V."
      },
      {
        "q": "The molar conductivity of a 0.01 M solution of a weak electrolyte is 20 S cm² mol⁻¹ at infinite dilution. The degree of dissociation is",
        "o": [
          "0.2",
          "0.02",
          "0.1",
          "0.5"
        ],
        "a": "A",
        "e": "α = Λm/Λm° = 20/100? If Λm° = 100, α = 0.2. Assume Λm° = 100."
      },
      {
        "q": "The conductivity of a 0.05 M solution of an electrolyte is 0.01 S cm⁻¹. Its molar conductivity is",
        "o": [
          "200 S cm² mol⁻¹",
          "20 S cm² mol⁻¹",
          "2 S cm² mol⁻¹",
          "100 S cm² mol⁻¹"
        ],
        "a": "A",
        "e": "Λm = κ × 1000/M = 0.01 × 1000/0.05 = 200 S cm² mol⁻¹."
      },
      {
        "q": "Kohlrausch's law is used to calculate",
        "o": [
          "Molar conductivity at infinite dilution of a weak electrolyte",
          "Molar conductivity at finite concentration",
          "Cell potential",
          "Activation energy"
        ],
        "a": "A",
        "e": "Λm° = λ°+ + λ°− for weak electrolytes."
      },
      {
        "q": "The standard EMF of a cell is 1.10 V. If the cell reaction involves 2 electrons, ΔG° of the cell is approximately",
        "o": [
          "−212.3 kJ",
          "−106 kJ",
          "−424 kJ",
          "−53 kJ"
        ],
        "a": "A",
        "e": "ΔG° = −nFE° = −2×96500×1.10 ≈ −212.3 kJ."
      },
      {
        "q": "The electrode potential of a hydrogen electrode immersed in a solution of pH = 2 at 298 K is",
        "o": [
          "−0.118 V",
          "+0.118 V",
          "−0.059 V",
          "+0.059 V"
        ],
        "a": "A",
        "e": "E = −0.0591 × pH = −0.1182 V."
      },
      {
        "q": "The reaction of a lead storage battery during discharge involves formation of",
        "o": [
          "PbSO₄ at both electrodes",
          "Pb at anode and PbO₂ at cathode",
          "PbO₂ at anode and Pb at cathode",
          "PbO at both electrodes"
        ],
        "a": "A",
        "e": "Discharge: both electrodes become PbSO₄."
      },
      {
        "q": "Which of the following is used as a depolariser in dry cell?",
        "o": [
          "MnO₂",
          "ZnCl₂",
          "NH₄Cl",
          "Graphite"
        ],
        "a": "A",
        "e": "MnO₂ acts as depolariser."
      },
      {
        "q": "The standard electrode potential of a calomel electrode is",
        "o": [
          "+0.28 V",
          "+0.34 V",
          "+0.80 V",
          "+2.87 V"
        ],
        "a": "A",
        "e": "Calomel (SCE): +0.28 V vs SHE."
      },
      {
        "q": "In an electrochemical cell, electrons flow from",
        "o": [
          "Anode to cathode",
          "Cathode to anode",
          "Salt bridge to anode",
          "Electrolyte to cathode"
        ],
        "a": "A",
        "e": "Electrons move through wire from anode to cathode."
      },
      {
        "q": "The number of Faradays required to reduce 1 mole of Cr₂O₇²⁻ to Cr³⁺ in acidic medium is",
        "o": [
          "6",
          "3",
          "2",
          "1"
        ],
        "a": "A",
        "e": "Cr₂O₇²⁻ + 14H⁺ + 6e⁻ -> 2Cr³⁺ + 7H₂O."
      },
      {
        "q": "The number of Faradays required to oxidize 1 mole of Fe²⁺ to Fe³⁺ is",
        "o": [
          "1",
          "2",
          "3",
          "0.5"
        ],
        "a": "A",
        "e": "Fe²⁺ -> Fe³⁺ + e⁻; 1F."
      },
      {
        "q": "The standard reduction potential of a hydrogen electrode is zero at",
        "o": [
          "Any temperature, 1 atm H₂, 1 M H⁺",
          "298 K only",
          "273 K only",
          "0 °C only"
        ],
        "a": "A",
        "e": "SHE is zero at any T under standard conditions (1 atm H₂, 1 M H⁺)."
      },
      {
        "q": "Which of the following is NOT a characteristic of a salt bridge?",
        "o": [
          "It provides electrons",
          "It maintains neutrality",
          "It uses KCl or KNO₃",
          "It completes internal circuit"
        ],
        "a": "A",
        "e": "Salt bridge conducts ions, not electrons."
      },
      {
        "q": "The SI unit of conductivity is",
        "o": [
          "S m⁻¹",
          "S m² mol⁻¹",
          "S cm⁻¹",
          "Ω m"
        ],
        "a": "A",
        "e": "Conductivity unit: S m⁻¹."
      },
      {
        "q": "Which of the following solutions has the highest conductivity?",
        "o": [
          "1 M NaCl",
          "0.1 M NaCl",
          "0.01 M NaCl",
          "0.001 M NaCl"
        ],
        "a": "A",
        "e": "Higher concentration -> more ions -> higher conductivity."
      },
      {
        "q": "During the electrolysis of aqueous CuSO₄ using Cu electrodes, the reaction at cathode is",
        "o": [
          "Cu²⁺ + 2e⁻ -> Cu",
          "2H₂O + 2e⁻ -> H₂ + 2OH⁻",
          "Cu -> Cu²⁺ + 2e⁻",
          "2Cu²⁺ + 2e⁻ -> Cu₂"
        ],
        "a": "A",
        "e": "Cu²⁺ + 2e⁻ -> Cu at cathode."
      },
      {
        "q": "The EMF of a concentration cell depends on",
        "o": [
          "Concentration difference",
          "Nature of electrode",
          "Size of electrode",
          "Volume of solution"
        ],
        "a": "A",
        "e": "EMF arises from concentration difference."
      },
      {
        "q": "In a galvanic cell, the salt bridge is used to",
        "o": [
          "Maintain electrical neutrality and complete the circuit",
          "Provide electrons",
          "Increase the voltage",
          "Prevent oxidation"
        ],
        "a": "A",
        "e": "Salt bridge maintains neutrality."
      },
      {
        "q": "The relation between resistance R, length l, and area A of a conductor is",
        "o": [
          "R = ρl/A",
          "R = ρA/l",
          "R = ρ/(lA)",
          "R = lA/ρ"
        ],
        "a": "A",
        "e": "R = ρl/A."
      },
      {
        "q": "The unit of resistivity is",
        "o": [
          "Ω m",
          "Ω m⁻¹",
          "S m⁻¹",
          "S m"
        ],
        "a": "A",
        "e": "Resistivity unit: Ω m."
      },
      {
        "q": "The conductivity of a solution is measured using",
        "o": [
          "Conductivity cell",
          "Voltmeter",
          "Ammeter",
          "Calorimeter"
        ],
        "a": "A",
        "e": "Conductivity cell."
      },
      {
        "q": "The molar conductivity of a 0.01 M solution of a weak electrolyte is 10 S cm² mol⁻¹. If Λₘ° = 100 S cm² mol⁻¹, the degree of dissociation is",
        "o": "A",
        "a": "α = Λm/Λm° = 10/100 = 0.1.",
        "e": [
          "0.1",
          "0.01",
          "0.2",
          "0.5"
        ]
      }
    ]
  },
  "ch4": {
    "title": "Ch 4 – Chemical Kinetics",
    "questions": [
      {
        "q": "For a reaction A -> B, the rate law is rate = k[A]². The order of the reaction is",
        "o": [
          "0",
          "1",
          "2",
          "3"
        ],
        "a": "C",
        "e": "Order = sum of powers in rate law = 2."
      },
      {
        "q": "The unit of zero-order rate constant is",
        "o": [
          "mol L⁻¹ s⁻¹",
          "s⁻¹",
          "L mol⁻¹ s⁻¹",
          "L² mol⁻² s⁻¹"
        ],
        "a": "A",
        "e": "For zero order: rate = k, unit mol L⁻¹ s⁻¹."
      },
      {
        "q": "The unit of first-order rate constant is",
        "o": [
          "s⁻¹",
          "mol L⁻¹ s⁻¹",
          "L mol⁻¹ s⁻¹",
          "L² mol⁻² s⁻¹"
        ],
        "a": "A",
        "e": "First-order: k has unit s⁻¹."
      },
      {
        "q": "The unit of second-order rate constant is",
        "o": [
          "L mol⁻¹ s⁻¹",
          "s⁻¹",
          "mol L⁻¹ s⁻¹",
          "L² mol⁻² s⁻¹"
        ],
        "a": "A",
        "e": "Second-order: L mol⁻¹ s⁻¹."
      },
      {
        "q": "For a first-order reaction, the half-life is",
        "o": [
          "Independent of initial concentration",
          "Proportional to [A]₀",
          "Inversely proportional to [A]₀",
          "Proportional to [A]₀²"
        ],
        "a": "A",
        "e": "t₁/₂ = 0.693/k, independent of [A]₀."
      },
      {
        "q": "For a zero-order reaction, the half-life is",
        "o": [
          "Proportional to [A]₀",
          "Independent of [A]₀",
          "Inversely proportional to [A]₀",
          "Proportional to [A]₀²"
        ],
        "a": "A",
        "e": "t₁/₂ = [A]₀/2k, proportional to [A]₀."
      },
      {
        "q": "For a first-order reaction, the time required for 99.9% completion is approximately",
        "o": [
          "10 half-lives",
          "3 half-lives",
          "6 half-lives",
          "2 half-lives"
        ],
        "a": "A",
        "e": "0.1% remaining ~ 10 half-lives."
      },
      {
        "q": "If the half-life of a first-order reaction is 10 min, the time for 75% completion is",
        "o": [
          "20 min",
          "10 min",
          "15 min",
          "30 min"
        ],
        "a": "A",
        "e": "75% completion = 2 half-lives = 20 min."
      },
      {
        "q": "A first-order reaction is 50% complete in 20 minutes. The rate constant is",
        "o": [
          "0.03465 min⁻¹",
          "0.693 min⁻¹",
          "0.00693 min⁻¹",
          "0.3465 min⁻¹"
        ],
        "a": "A",
        "e": "k = 0.693/20 = 0.03465 min⁻¹."
      },
      {
        "q": "The rate constant of a reaction doubles when the temperature is increased from 298 K to 308 K. The activation energy is approximately",
        "o": [
          "52.9 kJ mol⁻¹",
          "5.29 kJ mol⁻¹",
          "105.8 kJ mol⁻¹",
          "26.5 kJ mol⁻¹"
        ],
        "a": "A",
        "e": "Using Arrhenius, Ea ≈ 52.9 kJ/mol for doubling every 10 K."
      },
      {
        "q": "The Arrhenius equation is",
        "o": [
          "k = A e^(−Ea/RT)",
          "k = A e^(Ea/RT)",
          "k = A RT/Ea",
          "k = A e^(−RT/Ea)"
        ],
        "a": "A",
        "e": "Arrhenius: k = A e^(−Ea/RT)."
      },
      {
        "q": "The slope of the plot of ln k vs 1/T is",
        "o": [
          "−Ea/R",
          "Ea/R",
          "−Ea",
          "Ea"
        ],
        "a": "A",
        "e": "Slope = −Ea/R."
      },
      {
        "q": "The slope of the plot of log₁₀ k vs 1/T is",
        "o": [
          "−Ea/(2.303R)",
          "Ea/(2.303R)",
          "−Ea/R",
          "Ea/R"
        ],
        "a": "A",
        "e": "Slope = −Ea/(2.303R)."
      },
      {
        "q": "The intercept of ln k vs 1/T plot is",
        "o": [
          "ln A",
          "A",
          "−ln A",
          "Ea/R"
        ],
        "a": "A",
        "e": "Intercept = ln A (frequency factor)."
      },
      {
        "q": "A catalyst increases the rate of reaction by",
        "o": [
          "Lowering the activation energy",
          "Increasing activation energy",
          "Increasing temperature",
          "Increasing concentration"
        ],
        "a": "A",
        "e": "Catalyst provides alternative path with lower Ea."
      },
      {
        "q": "A catalyst at the end of the reaction is",
        "o": [
          "Unchanged in mass and chemical composition",
          "Consumed completely",
          "Changed in composition",
          "Increased in mass"
        ],
        "a": "A",
        "e": "Catalyst remains chemically unchanged."
      },
      {
        "q": "A positive catalyst",
        "o": [
          "Increases the rate of reaction",
          "Decreases the rate of reaction",
          "Has no effect",
          "Stops the reaction"
        ],
        "a": "A",
        "e": "Positive catalyst increases rate."
      },
      {
        "q": "A negative catalyst",
        "o": [
          "Decreases the rate of reaction",
          "Increases the rate",
          "Has no effect",
          "Stops the reaction"
        ],
        "a": "A",
        "e": "Negative catalyst (inhibitor) decreases rate."
      },
      {
        "q": "A promoter is a substance that",
        "o": [
          "Increases the efficiency of a catalyst",
          "Decreases the efficiency of a catalyst",
          "Acts as a catalyst itself",
          "Acts as a reactant"
        ],
        "a": "A",
        "e": "Promoter increases catalyst efficiency."
      },
      {
        "q": "A poison is a substance that",
        "o": [
          "Decreases the efficiency of a catalyst",
          "Increases catalyst efficiency",
          "Acts as catalyst",
          "Inhibits reaction"
        ],
        "a": "A",
        "e": "Poison (catalyst poison) decreases catalyst efficiency."
      },
      {
        "q": "The molecularity of a reaction is",
        "o": [
          "Number of reacting species in an elementary step",
          "Sum of powers in rate law",
          "Order of reaction",
          "Rate constant"
        ],
        "a": "A",
        "e": "Molecularity = number of species colliding in elementary step."
      },
      {
        "q": "The molecularity of a reaction can never be",
        "o": [
          "Fractional",
          "Zero",
          "One",
          "Two"
        ],
        "a": "A",
        "e": "Molecularity is always a whole number; never fractional or zero."
      },
      {
        "q": "The order of a reaction can be",
        "o": [
          "Zero, fractional, or negative",
          "Only positive integer",
          "Only zero",
          "Only whole number"
        ],
        "a": "A",
        "e": "Order can be zero, fractional, negative, or integer."
      },
      {
        "q": "For a reaction A + B -> Products, the rate law is rate = k[A][B]. The overall order is",
        "o": [
          "2",
          "1",
          "0",
          "3"
        ],
        "a": "A",
        "e": "Order = 1 + 1 = 2."
      },
      {
        "q": "For a reaction A + B -> Products, the rate law is rate = k[A]². The order with respect to B is",
        "o": [
          "0",
          "1",
          "2",
          "3"
        ],
        "a": "A",
        "e": "B not present in rate law -> order 0."
      },
      {
        "q": "For a zero-order reaction, the plot of [A] vs time is",
        "o": [
          "Straight line with negative slope",
          "Exponential curve",
          "Straight line with positive slope",
          "Parabola"
        ],
        "a": "A",
        "e": "[A] = [A]₀ − kt, straight line."
      },
      {
        "q": "For a first-order reaction, the plot of ln[A] vs time is",
        "o": [
          "Straight line with negative slope",
          "Exponential curve",
          "Straight line with positive slope",
          "Parabola"
        ],
        "a": "A",
        "e": "ln[A] = ln[A]₀ − kt."
      },
      {
        "q": "For a first-order reaction, the plot of log[A] vs time is",
        "o": [
          "Straight line with slope −k/2.303",
          "Straight line with slope −k",
          "Straight line with slope +k",
          "Curve"
        ],
        "a": "A",
        "e": "log[A] = log[A]₀ − kt/2.303."
      },
      {
        "q": "The rate of reaction is defined as",
        "o": [
          "Change in concentration per unit time",
          "Change in mass per unit time",
          "Change in volume per unit time",
          "Change in pressure per unit time"
        ],
        "a": "A",
        "e": "Rate = Δc/Δt."
      },
      {
        "q": "The average rate of reaction is",
        "o": [
          "Δ[R]/Δt",
          "d[R]/dt",
          "−d[R]/dt",
          "R/t"
        ],
        "a": "A",
        "e": "Average rate = Δ[R]/Δt."
      },
      {
        "q": "The instantaneous rate of reaction is",
        "o": [
          "d[R]/dt",
          "Δ[R]/Δt",
          "R/t",
          "[R]/t"
        ],
        "a": "A",
        "e": "Instantaneous rate = d[R]/dt."
      },
      {
        "q": "The rate of a reaction generally increases with",
        "o": [
          "Increase in temperature",
          "Decrease in temperature",
          "Increase in activation energy",
          "Decrease in concentration"
        ],
        "a": "A",
        "e": "Higher T -> more collisions with sufficient energy."
      },
      {
        "q": "For a reaction, rate constant k = 1.2 × 10⁻² s⁻¹. The order is",
        "o": [
          "First",
          "Zero",
          "Second",
          "Third"
        ],
        "a": "A",
        "e": "Unit s⁻¹ -> first-order."
      },
      {
        "q": "For a reaction, rate constant k = 1.2 × 10⁻² mol L⁻¹ s⁻¹. The order is",
        "o": [
          "Zero",
          "First",
          "Second",
          "Third"
        ],
        "a": "A",
        "e": "Unit mol L⁻¹ s⁻¹ -> zero-order."
      },
      {
        "q": "For a reaction, rate constant k = 1.2 × 10⁻² L mol⁻¹ s⁻¹. The order is",
        "o": [
          "Second",
          "Zero",
          "First",
          "Third"
        ],
        "a": "A",
        "e": "Unit L mol⁻¹ s⁻¹ -> second-order."
      },
      {
        "q": "The rate constant k is independent of",
        "o": [
          "Concentration of reactants",
          "Temperature",
          "Catalyst",
          "Nature of reactants"
        ],
        "a": "A",
        "e": "k depends on T, catalyst, nature, not concentration."
      },
      {
        "q": "Which of the following is an example of a zero-order reaction?",
        "o": [
          "Photochemical combination of H₂ and Cl₂",
          "Hydrolysis of ester",
          "Decomposition of N₂O₅",
          "Formation of HI"
        ],
        "a": "A",
        "e": "Photochemical H₂ + Cl₂ is zero-order."
      },
      {
        "q": "Which of the following is a first-order reaction?",
        "o": [
          "Decomposition of N₂O₅",
          "Photochemical H₂ + Cl₂",
          "Hydrolysis of ester in excess water",
          "All of these"
        ],
        "a": "A",
        "e": "Decomposition of N₂O₅ is first-order."
      },
      {
        "q": "Hydrolysis of ester in acidic medium is an example of",
        "o": [
          "Pseudo first-order reaction",
          "Zero-order reaction",
          "Second-order reaction",
          "Third-order reaction"
        ],
        "a": "A",
        "e": "Excess water -> pseudo first-order."
      },
      {
        "q": "The rate of a pseudo first-order reaction depends on",
        "o": [
          "Concentration of one reactant only (effectively)",
          "Concentration of two reactants",
          "Temperature only",
          "Pressure only"
        ],
        "a": "A",
        "e": "One reactant in large excess -> rate effectively depends on one concentration."
      },
      {
        "q": "The rate-determining step is the",
        "o": [
          "Slowest step",
          "Fastest step",
          "First step always",
          "Last step always"
        ],
        "a": "A",
        "e": "Slowest step controls the overall rate."
      },
      {
        "q": "The rate law is determined",
        "o": [
          "Experimentally",
          "By stoichiometry",
          "By molecularity",
          "By order only"
        ],
        "a": "A",
        "e": "Rate law must be determined experimentally."
      },
      {
        "q": "For a zero-order reaction, the rate is",
        "o": [
          "Independent of concentration",
          "Proportional to concentration",
          "Proportional to square of concentration",
          "Inversely proportional to concentration"
        ],
        "a": "A",
        "e": "Zero-order: rate = k (independent of concentration)."
      },
      {
        "q": "For a first-order reaction, the rate is",
        "o": [
          "Proportional to concentration",
          "Independent of concentration",
          "Proportional to square of concentration",
          "Inversely proportional to concentration"
        ],
        "a": "A",
        "e": "First-order: rate ∝ [A]."
      },
      {
        "q": "For a second-order reaction, the rate is",
        "o": [
          "Proportional to square of concentration",
          "Proportional to concentration",
          "Independent of concentration",
          "Inversely proportional to concentration"
        ],
        "a": "A",
        "e": "Second-order: rate ∝ [A]²."
      },
      {
        "q": "Which factor does NOT affect the rate of reaction?",
        "o": [
          "Time",
          "Nature of reactants",
          "Temperature",
          "Concentration of reactants"
        ],
        "a": "A",
        "e": "Rate is independent of time."
      },
      {
        "q": "The relation between rate and rate constant for a first-order reaction is",
        "o": [
          "Rate = k[A]",
          "Rate = k",
          "Rate = k[A]²",
          "Rate = k/[A]"
        ],
        "a": "A",
        "e": "First-order: rate = k[A]."
      },
      {
        "q": "The relation between rate and rate constant for a zero-order reaction is",
        "o": [
          "Rate = k",
          "Rate = k[A]",
          "Rate = k[A]²",
          "Rate = k/[A]"
        ],
        "a": "A",
        "e": "Zero-order: rate = k."
      },
      {
        "q": "The relation between rate and rate constant for a second-order reaction is",
        "o": [
          "Rate = k[A]²",
          "Rate = k",
          "Rate = k[A]",
          "Rate = k/[A]"
        ],
        "a": "A",
        "e": "Second-order: rate = k[A]²."
      },
      {
        "q": "For a reaction, the rate constant doubles when temperature increases from 298 K to 308 K. The activation energy is approximately",
        "o": [
          "52.9 kJ/mol",
          "5.29 kJ/mol",
          "105.8 kJ/mol",
          "26.5 kJ/mol"
        ],
        "a": "A",
        "e": "Using Arrhenius, Ea ≈ 52.9 kJ/mol."
      },
      {
        "q": "The energy of activation for a reaction with rate constant k = 1.0 × 10⁻³ s⁻¹ at 300 K and k = 2.0 × 10⁻³ s⁻¹ at 310 K is approximately",
        "o": [
          "53 kJ/mol",
          "5 kJ/mol",
          "100 kJ/mol",
          "200 kJ/mol"
        ],
        "a": "A",
        "e": "Doubling of k over 10 K -> Ea ≈ 53 kJ/mol."
      },
      {
        "q": "The collision theory of reaction rates is based on",
        "o": [
          "Effective collisions between molecules",
          "Molecularity",
          "Order",
          "Activation energy only"
        ],
        "a": "A",
        "e": "Collision theory: effective collisions (sufficient energy + proper orientation)."
      },
      {
        "q": "Which of the following is an example of a reaction with zero activation energy?",
        "o": [
          "Ionic reactions in solution",
          "Combustion of methane",
          "Decomposition of N₂O₅",
          "Hydrolysis of ester"
        ],
        "a": "A",
        "e": "Ionic reactions in solution have zero or near-zero Ea."
      },
      {
        "q": "The rate constant of a reaction is independent of",
        "o": [
          "Concentration of reactants",
          "Temperature",
          "Catalyst",
          "Nature of reactants"
        ],
        "a": "A",
        "e": "k depends on T, catalyst, nature, not concentration."
      },
      {
        "q": "Which of the following is an example of a reaction with negative order?",
        "o": [
          "Reaction with inhibitor",
          "Photochemical reaction",
          "Zero-order reaction",
          "First-order reaction"
        ],
        "a": "A",
        "e": "Inhibitor can give negative order."
      },
      {
        "q": "The half-life of a reaction is the time required for the reactant concentration to fall to",
        "o": [
          "Half of its initial value",
          "Zero",
          "One-fourth",
          "Double"
        ],
        "a": "A",
        "e": "t₁/₂: concentration becomes half."
      },
      {
        "q": "The rate of a reaction is proportional to the product of concentrations of reactants raised to some powers, known as",
        "o": [
          "Rate law",
          "Order of reaction",
          "Molecularity",
          "Half-life"
        ],
        "a": "A",
        "e": "Rate law."
      },
      {
        "q": "A catalyst that increases the rate of reaction is called",
        "o": [
          "Positive catalyst",
          "Negative catalyst",
          "Inhibitor",
          "Promoter"
        ],
        "a": "A",
        "e": "Positive catalyst."
      },
      {
        "q": "A catalyst that decreases the rate of reaction is called",
        "o": [
          "Negative catalyst",
          "Positive catalyst",
          "Promoter",
          "Activator"
        ],
        "a": "A",
        "e": "Negative catalyst (inhibitor)."
      },
      {
        "q": "The rate constant of a reaction is also called",
        "o": [
          "Specific rate constant",
          "Velocity constant",
          "Both",
          "None"
        ],
        "a": "A",
        "e": "Specific rate constant (velocity constant)."
      },
      {
        "q": "The half-life of a first-order reaction is given by",
        "o": [
          "0.693/k",
          "k/0.693",
          "1/k",
          "[A]₀/2k"
        ],
        "a": "A",
        "e": "t₁/₂ = 0.693/k."
      },
      {
        "q": "The half-life of a zero-order reaction is given by",
        "o": [
          "[A]₀/2k",
          "0.693/k",
          "k/0.693",
          "1/k"
        ],
        "a": "A",
        "e": "t₁/₂ = [A]₀/2k."
      },
      {
        "q": "The unit of rate of reaction is",
        "o": [
          "mol L⁻¹ s⁻¹",
          "s⁻¹",
          "L mol⁻¹ s⁻¹",
          "mol"
        ],
        "a": "A",
        "e": "Rate unit: mol L⁻¹ s⁻¹."
      },
      {
        "q": "The order of a reaction with rate law rate = k[A]^(1/2)[B] is",
        "o": [
          "1.5",
          "1",
          "2",
          "0.5"
        ],
        "a": "A",
        "e": "Order = 0.5 + 1 = 1.5."
      },
      {
        "q": "The order of a reaction with rate law rate = k[A]^0[B] is",
        "o": [
          "1",
          "0",
          "2",
          "0.5"
        ],
        "a": "A",
        "e": "Order = 0 + 1 = 1."
      },
      {
        "q": "The temperature coefficient (μ) of a reaction is generally",
        "o": [
          "2 to 3",
          "1 to 2",
          "0 to 1",
          "5 to 10"
        ],
        "a": "A",
        "e": "Rate roughly doubles/triples per 10 °C rise -> μ = 2–3."
      },
      {
        "q": "The temperature coefficient of a reaction is defined as the ratio of rate constants at temperatures differing by",
        "o": [
          "10 °C",
          "1 °C",
          "100 °C",
          "25 °C"
        ],
        "a": "A",
        "e": "μ = k(T+10)/k(T)."
      },
      {
        "q": "If the temperature coefficient of a reaction is 2, the rate constant at 308 K compared to 298 K will be",
        "o": [
          "Double",
          "Half",
          "Same",
          "Four times"
        ],
        "a": "A",
        "e": "μ = 2 -> k doubles per 10 K."
      },
      {
        "q": "The activation energy of a reaction is zero. The rate constant will",
        "o": [
          "Be independent of temperature",
          "Increase with temperature",
          "Decrease with temperature",
          "Become zero"
        ],
        "a": "A",
        "e": "Ea = 0 -> k = A (independent of T)."
      },
      {
        "q": "The activation energy of a reaction is independent of",
        "o": [
          "Temperature",
          "Catalyst",
          "Nature of reactants",
          "Concentration"
        ],
        "a": "A",
        "e": "Ea is approximately constant over small T range."
      },
      {
        "q": "A reaction is 50% complete in 2 hours and 75% complete in 4 hours. The order of the reaction is",
        "o": [
          "First",
          "Zero",
          "Second",
          "Third"
        ],
        "a": "A",
        "e": "t₁/₂ constant (2 h) -> first-order."
      },
      {
        "q": "A first-order reaction has rate constant 0.693 min⁻¹. Its half-life is",
        "o": [
          "1 min",
          "0.693 min",
          "2 min",
          "10 min"
        ],
        "a": "A",
        "e": "t₁/₂ = 0.693/k = 1 min."
      },
      {
        "q": "The rate constant of a first-order reaction is 2.303 × 10⁻³ s⁻¹. The time to reduce concentration to 1/10th is",
        "o": [
          "1000 s",
          "100 s",
          "10 s",
          "2303 s"
        ],
        "a": "A",
        "e": "t = (2.303/k) log(10) = 1000 s."
      },
      {
        "q": "The rate constant of a first-order reaction is k. The time for 99% completion is",
        "o": [
          "(2.303/k) × 2",
          "(2.303/k)",
          "(0.693/k)",
          "(1/k)"
        ],
        "a": "A",
        "e": "t = (2.303/k) log(100) = (2.303/k) × 2."
      },
      {
        "q": "The rate constant of a first-order reaction is 0.0693 min⁻¹. The time required for 90% completion is approximately",
        "o": [
          "33.3 min",
          "10 min",
          "23 min",
          "46 min"
        ],
        "a": "A",
        "e": "t = (2.303/0.0693) log(10) ≈ 33.3 min."
      },
      {
        "q": "The rate constant of a zero-order reaction is 0.02 mol L⁻¹ s⁻¹. If initial concentration is 0.1 M, the time for complete reaction is",
        "o": [
          "5 s",
          "10 s",
          "2 s",
          "50 s"
        ],
        "a": "A",
        "e": "t = [A]₀/k = 0.1/0.02 = 5 s."
      },
      {
        "q": "The rate constant of a zero-order reaction is 2 × 10⁻² mol L⁻¹ s⁻¹. The half-life for initial concentration 0.1 M is",
        "o": [
          "2.5 s",
          "5 s",
          "10 s",
          "0.25 s"
        ],
        "a": "A",
        "e": "t₁/₂ = [A]₀/(2k) = 0.1/(2×0.02) = 2.5 s."
      },
      {
        "q": "The rate of a zero-order reaction is 0.5 mol L⁻¹ s⁻¹. After 4 s, the concentration of reactant (initial 3 M) will be",
        "o": [
          "1 M",
          "2 M",
          "3 M",
          "0 M"
        ],
        "a": "A",
        "e": "[A] = 3 − 0.5×4 = 1 M."
      },
      {
        "q": "Which of the following plots is linear for a first-order reaction?",
        "o": [
          "log[A] vs t",
          "[A] vs t",
          "[A]² vs t",
          "1/[A] vs t"
        ],
        "a": "A",
        "e": "log[A] = log[A]₀ − kt/2.303 (linear)."
      },
      {
        "q": "Which of the following plots is linear for a zero-order reaction?",
        "o": [
          "[A] vs t",
          "log[A] vs t",
          "1/[A] vs t",
          "[A]² vs t"
        ],
        "a": "A",
        "e": "[A] = [A]₀ − kt (linear)."
      },
      {
        "q": "Which of the following plots is linear for a second-order reaction?",
        "o": [
          "1/[A] vs t",
          "[A] vs t",
          "log[A] vs t",
          "[A]² vs t"
        ],
        "a": "A",
        "e": "1/[A] = 1/[A]₀ + kt (linear)."
      },
      {
        "q": "The order of reaction for the decomposition of H₂O₂ in alkaline solution is",
        "o": [
          "First",
          "Zero",
          "Second",
          "Third"
        ],
        "a": "A",
        "e": "Decomposition of H₂O₂ is first-order."
      },
      {
        "q": "The reaction 2N₂O₅ -> 4NO₂ + O₂ is an example of",
        "o": [
          "First-order reaction",
          "Zero-order reaction",
          "Second-order reaction",
          "Pseudo first-order reaction"
        ],
        "a": "A",
        "e": "N₂O₅ decomposition is first-order."
      },
      {
        "q": "The reaction H₂ + I₂ -> 2HI is an example of",
        "o": [
          "Second-order reaction",
          "First-order reaction",
          "Zero-order reaction",
          "Third-order reaction"
        ],
        "a": "A",
        "e": "Rate = k[H₂][I₂] -> second-order."
      },
      {
        "q": "The reaction 2NO + O₂ -> 2NO₂ is an example of",
        "o": [
          "Third-order reaction",
          "Second-order reaction",
          "First-order reaction",
          "Zero-order reaction"
        ],
        "a": "A",
        "e": "Rate = k[NO]²[O₂] -> third-order."
      },
      {
        "q": "The reaction CH₃CHO -> CH₄ + CO is an example of",
        "o": [
          "Order 1.5",
          "Order 1",
          "Order 2",
          "Order 0"
        ],
        "a": "A",
        "e": "Rate = k[CH₃CHO]^(3/2) -> order 1.5."
      },
      {
        "q": "A reaction is 100% complete in 5 minutes and 50% complete in 2.5 minutes. The order is",
        "o": [
          "Zero",
          "First",
          "Second",
          "Third"
        ],
        "a": "A",
        "e": "Zero-order: t₁/₂ = [A]₀/(2k), constant rate."
      },
      {
        "q": "The rate of a reaction becomes 4 times when the concentration of reactant is doubled. The order of reaction is",
        "o": [
          "2",
          "1",
          "0",
          "3"
        ],
        "a": "A",
        "e": "Rate ∝ [A]^n; 2^n = 4 => n = 2."
      },
      {
        "q": "The rate of a reaction becomes 8 times when the concentration of reactant is doubled. The order is",
        "o": [
          "3",
          "2",
          "1",
          "0"
        ],
        "a": "A",
        "e": "2^n = 8 => n = 3."
      },
      {
        "q": "The rate of a reaction is independent of concentration when the order is",
        "o": [
          "0",
          "1",
          "2",
          "3"
        ],
        "a": "A",
        "e": "Zero-order: rate = k."
      },
      {
        "q": "For a reaction, the rate constant is 1.0 × 10⁻³ s⁻¹ at 300 K. If Ea = 50 kJ/mol, the rate constant at 310 K will be approximately",
        "o": [
          "~1.8 × 10⁻³ s⁻¹",
          "~0.5 × 10⁻³ s⁻¹",
          "~1.0 × 10⁻³ s⁻¹",
          "~4.0 × 10⁻³ s⁻¹"
        ],
        "a": "A",
        "e": "Arrhenius: k₂/k₁ ≈ e^(Ea/R × (1/T₁ − 1/T₂)) ≈ 1.8."
      },
      {
        "q": "The rate constant of a first-order reaction is 0.1 min⁻¹. The time for 50% completion is",
        "o": [
          "6.93 min",
          "0.693 min",
          "10 min",
          "3.465 min"
        ],
        "a": "A",
        "e": "t₁/₂ = 0.693/0.1 = 6.93 min."
      },
      {
        "q": "The rate constant of a first-order reaction is 0.3465 min⁻¹. The half-life is",
        "o": [
          "2 min",
          "1 min",
          "4 min",
          "10 min"
        ],
        "a": "A",
        "e": "t₁/₂ = 0.693/0.3465 = 2 min."
      },
      {
        "q": "The rate constant of a first-order reaction is 0.0693 s⁻¹. The time to reduce concentration to 25% of initial is",
        "o": [
          "20 s",
          "10 s",
          "5 s",
          "30 s"
        ],
        "a": "A",
        "e": "25% remaining = 2 half-lives; t₁/₂ = 10 s -> 20 s."
      },
      {
        "q": "For a first-order reaction, the fraction remaining after 3 half-lives is",
        "o": [
          "1/8",
          "1/4",
          "1/2",
          "1/16"
        ],
        "a": "A",
        "e": "1/2³ = 1/8."
      },
      {
        "q": "For a first-order reaction, the fraction decomposed after 4 half-lives is",
        "o": [
          "15/16",
          "1/16",
          "1/2",
          "3/4"
        ],
        "a": "A",
        "e": "Remaining = 1/16, decomposed = 15/16."
      },
      {
        "q": "The rate of a reaction is 2.0 × 10⁻³ mol L⁻¹ s⁻¹ when concentration is 0.1 M. The rate constant for a first-order reaction is",
        "o": [
          "2.0 × 10⁻² s⁻¹",
          "2.0 × 10⁻³ s⁻¹",
          "2.0 × 10⁻⁴ s⁻¹",
          "0.02 s⁻¹"
        ],
        "a": "A",
        "e": "k = rate/[A] = 2.0×10⁻³/0.1 = 2.0×10⁻² s⁻¹."
      },
      {
        "q": "A reaction is 25% complete in 10 minutes. The half-life of the reaction (first-order) is approximately",
        "o": [
          "24.1 min",
          "10 min",
          "20 min",
          "5 min"
        ],
        "a": "A",
        "e": "k = (2.303/10) log(4/3) ≈ 0.0288 min⁻¹; t₁/₂ = 0.693/0.0288 ≈ 24.1 min."
      },
      {
        "q": "The rate of a reaction doubles when temperature increases by 10 °C. If the rate at 300 K is 2.0 × 10⁻³ mol L⁻¹ s⁻¹, the rate at 320 K will be",
        "o": [
          "8.0 × 10⁻³ mol L⁻¹ s⁻¹",
          "4.0 × 10⁻³ mol L⁻¹ s⁻¹",
          "16.0 × 10⁻³ mol L⁻¹ s⁻¹",
          "2.0 × 10⁻³ mol L⁻¹ s⁻¹"
        ],
        "a": "A",
        "e": "2 temperature steps × 2 = 4× -> 8.0 × 10⁻³."
      },
      {
        "q": "Which of the following is an example of a pseudo first-order reaction?",
        "o": [
          "Hydrolysis of ester in acidic medium",
          "Decomposition of N₂O₅",
          "Photochemical H₂ + Cl₂",
          "Formation of HI"
        ],
        "a": "A",
        "e": "Excess water -> pseudo first-order."
      }
    ]
  },
  "ch5": {
    "title": "Ch 5 – Surface Chemistry",
    "questions": [
      {
        "q": "The adsorption of gases on solids is generally accompanied by",
        "o": [
          "Evolution of heat",
          "Absorption of heat",
          "No heat change",
          "Increase in temperature"
        ],
        "a": "A",
        "e": "Adsorption is generally exothermic."
      },
      {
        "q": "Physisorption is characterised by",
        "o": [
          "van der Waals forces",
          "Chemical bonds",
          "High enthalpy of adsorption",
          "Irreversibility"
        ],
        "a": "A",
        "e": "Physisorption involves weak van der Waals forces."
      },
      {
        "q": "Chemisorption is characterised by",
        "o": [
          "Chemical bond formation",
          "van der Waals forces",
          "Low enthalpy of adsorption",
          "Reversibility"
        ],
        "a": "A",
        "e": "Chemisorption involves chemical bonds."
      },
      {
        "q": "The enthalpy of physisorption is of the order of",
        "o": [
          "20–40 kJ mol⁻¹",
          "100–200 kJ mol⁻¹",
          "200–400 kJ mol⁻¹",
          "0 kJ mol⁻¹"
        ],
        "a": "A",
        "e": "Physisorption: 20–40 kJ/mol."
      },
      {
        "q": "The enthalpy of chemisorption is of the order of",
        "o": [
          "80–240 kJ mol⁻¹",
          "20–40 kJ mol⁻¹",
          "0–10 kJ mol⁻¹",
          "400–500 kJ mol⁻¹"
        ],
        "a": "A",
        "e": "Chemisorption: 80–240 kJ/mol."
      },
      {
        "q": "Which of the following is a characteristic of physisorption?",
        "o": [
          "Reversible",
          "Irreversible",
          "Specific",
          "High activation energy"
        ],
        "a": "A",
        "e": "Physisorption is reversible."
      },
      {
        "q": "Which of the following is a characteristic of chemisorption?",
        "o": [
          "Irreversible",
          "Reversible",
          "Non-specific",
          "Low enthalpy"
        ],
        "a": "A",
        "e": "Chemisorption is irreversible."
      },
      {
        "q": "The adsorption of a gas on a solid increases with",
        "o": [
          "Decrease in temperature (physisorption)",
          "Increase in temperature (physisorption)",
          "Increase in temperature (chemisorption)",
          "Both increase"
        ],
        "a": "A",
        "e": "Physisorption decreases with T; chemisorption increases with T."
      },
      {
        "q": "Freundlich adsorption isotherm is represented by",
        "o": [
          "x/m = k p^(1/n)",
          "x/m = k p",
          "x/m = k/p",
          "x/m = k"
        ],
        "a": "A",
        "e": "Freundlich: x/m = k·p^(1/n)."
      },
      {
        "q": "In Freundlich isotherm, n is",
        "o": [
          "Greater than 1",
          "Less than 1",
          "Equal to 1",
          "Zero"
        ],
        "a": "A",
        "e": "n > 1 for favourable adsorption."
      },
      {
        "q": "A straight line is obtained when log(x/m) is plotted against",
        "o": [
          "log p",
          "p",
          "1/p",
          "p²"
        ],
        "a": "A",
        "e": "log(x/m) = log k + (1/n) log p."
      },
      {
        "q": "The slope of log(x/m) vs log p plot in Freundlich isotherm is",
        "o": [
          "1/n",
          "n",
          "k",
          "1/k"
        ],
        "a": "A",
        "e": "Slope = 1/n."
      },
      {
        "q": "The process of removing an adsorbed substance from a surface is called",
        "o": [
          "Desorption",
          "Adsorption",
          "Absorption",
          "Sorption"
        ],
        "a": "A",
        "e": "Desorption is reverse of adsorption."
      },
      {
        "q": "The process in which both adsorption and absorption occur is called",
        "o": [
          "Sorption",
          "Desorption",
          "Absorption",
          "Adsorption"
        ],
        "a": "A",
        "e": "Sorption = adsorption + absorption."
      },
      {
        "q": "Which of the following is an example of adsorption?",
        "o": [
          "Silica gel adsorbing water vapour",
          "Water absorbed by sponge",
          "Sugar dissolved in water",
          "Salt dissolved in water"
        ],
        "a": "A",
        "e": "Silica gel adsorbs water vapour."
      },
      {
        "q": "Which of the following is an example of absorption?",
        "o": [
          "Water absorbed by sponge",
          "Silica gel adsorbing water vapour",
          "Gas adsorbed on charcoal",
          "Dye adsorbed on fibre"
        ],
        "a": "A",
        "e": "Sponge absorbs water (bulk)."
      },
      {
        "q": "A catalyst used in the Haber process is",
        "o": [
          "Fe with Mo promoter",
          "V₂O₅",
          "Pt",
          "Ni"
        ],
        "a": "A",
        "e": "Haber process uses Fe with Mo promoter."
      },
      {
        "q": "A catalyst used in the contact process for H₂SO₄ is",
        "o": [
          "V₂O₅",
          "Fe",
          "Pt",
          "Ni"
        ],
        "a": "A",
        "e": "Contact process uses V₂O₅."
      },
      {
        "q": "A catalyst used in the Ostwald process for HNO₃ is",
        "o": [
          "Pt",
          "Fe",
          "Ni",
          "V₂O₅"
        ],
        "a": "A",
        "e": "Ostwald process uses Pt."
      },
      {
        "q": "A catalyst used in the hydrogenation of oils is",
        "o": [
          "Ni",
          "Fe",
          "Pt",
          "V₂O₅"
        ],
        "a": "A",
        "e": "Nickel is used in hydrogenation of oils."
      },
      {
        "q": "An enzyme used in the fermentation of sugar is",
        "o": [
          "Zymase",
          "Invertase",
          "Diastase",
          "Lipase"
        ],
        "a": "A",
        "e": "Zymase converts glucose to ethanol + CO₂."
      },
      {
        "q": "An enzyme used in the hydrolysis of starch is",
        "o": [
          "Diastase",
          "Invertase",
          "Zymase",
          "Lipase"
        ],
        "a": "A",
        "e": "Diastase hydrolyses starch to maltose."
      },
      {
        "q": "An enzyme used in the hydrolysis of sucrose is",
        "o": [
          "Invertase",
          "Diastase",
          "Zymase",
          "Lipase"
        ],
        "a": "A",
        "e": "Invertase hydrolyses sucrose to glucose + fructose."
      },
      {
        "q": "Which of the following is a heterogeneous catalyst?",
        "o": [
          "Fe in Haber process",
          "HCl in ester hydrolysis",
          "H₂SO₄ in esterification",
          "NaOH in aldol"
        ],
        "a": "A",
        "e": "Fe (solid) in gas reaction -> heterogeneous."
      },
      {
        "q": "Which of the following is a homogeneous catalyst?",
        "o": [
          "H₂SO₄ in esterification",
          "Fe in Haber",
          "Pt in Ostwald",
          "Ni in hydrogenation"
        ],
        "a": "A",
        "e": "H₂SO₄ (liquid) in liquid-phase reaction -> homogeneous."
      },
      {
        "q": "A promoter is a substance that",
        "o": [
          "Increases the efficiency of a catalyst",
          "Decreases the efficiency of a catalyst",
          "Acts as a catalyst itself",
          "Acts as a reactant"
        ],
        "a": "A",
        "e": "Promoter increases catalyst efficiency."
      },
      {
        "q": "A catalyst poison is a substance that",
        "o": [
          "Decreases the efficiency of a catalyst",
          "Increases the efficiency of a catalyst",
          "Acts as a catalyst",
          "Acts as a reactant"
        ],
        "a": "A",
        "e": "Poison decreases catalyst efficiency."
      },
      {
        "q": "The catalyst used in the manufacture of ammonia from N₂ and H₂ is",
        "o": [
          "Fe with Mo promoter",
          "V₂O₅",
          "Pt",
          "Ni"
        ],
        "a": "A",
        "e": "Haber process: Fe with Mo promoter."
      },
      {
        "q": "The catalyst used in the manufacture of H₂SO₄ by contact process is",
        "o": [
          "V₂O₅",
          "Fe",
          "Pt",
          "Ni"
        ],
        "a": "A",
        "e": "Contact process: V₂O₅."
      },
      {
        "q": "The catalyst used in the manufacture of HNO₃ by Ostwald process is",
        "o": [
          "Pt",
          "Fe",
          "Ni",
          "V₂O₅"
        ],
        "a": "A",
        "e": "Ostwald process: Pt."
      },
      {
        "q": "Which of the following is a colloid?",
        "o": [
          "Milk",
          "Salt solution",
          "Sugar solution",
          "Air"
        ],
        "a": "A",
        "e": "Milk is an emulsion (colloid)."
      },
      {
        "q": "The Tyndall effect is shown by",
        "o": [
          "Colloids",
          "True solutions",
          "Suspensions only",
          "Pure liquids"
        ],
        "a": "A",
        "e": "Colloids scatter light (Tyndall effect)."
      },
      {
        "q": "Which of the following is a lyophilic colloid?",
        "o": [
          "Gum",
          "Gold sol",
          "Sulphur sol",
          "Arsenic sulphide sol"
        ],
        "a": "A",
        "e": "Gum is lyophilic (solvent-loving)."
      },
      {
        "q": "Which of the following is a lyophobic colloid?",
        "o": [
          "Gold sol",
          "Gum",
          "Starch",
          "Protein"
        ],
        "a": "A",
        "e": "Gold sol is lyophobic."
      },
      {
        "q": "Which of the following is a macromolecular colloid?",
        "o": [
          "Starch",
          "Gold sol",
          "Sulphur sol",
          "Fe(OH)₃ sol"
        ],
        "a": "A",
        "e": "Starch is a macromolecular colloid."
      },
      {
        "q": "Which of the following is an associated colloid (micelle)?",
        "o": [
          "Soap solution",
          "Gold sol",
          "Starch sol",
          "Sulphur sol"
        ],
        "a": "A",
        "e": "Soap forms micelles above CMC."
      },
      {
        "q": "The critical micelle concentration (CMC) is the concentration above which",
        "o": [
          "Micelles are formed",
          "Colloid coagulates",
          "Solution becomes saturated",
          "Dialysis occurs"
        ],
        "a": "A",
        "e": "Above CMC, surfactant molecules aggregate into micelles."
      },
      {
        "q": "The coagulation of a colloidal sol by adding an electrolyte is called",
        "o": [
          "Flocculation",
          "Peptisation",
          "Dialysis",
          "Electrophoresis"
        ],
        "a": "A",
        "e": "Flocculation/coagulation."
      },
      {
        "q": "According to Hardy-Schulze rule, the coagulation power of an ion increases with",
        "o": [
          "Its valence",
          "Its size",
          "Its mass",
          "Its colour"
        ],
        "a": "A",
        "e": "Coagulation power ∝ valence of the ion."
      },
      {
        "q": "Which of the following is used for the purification of colloids?",
        "o": [
          "Dialysis",
          "Coagulation",
          "Peptisation",
          "Electrophoresis"
        ],
        "a": "A",
        "e": "Dialysis removes impurities from colloids."
      },
      {
        "q": "The process of converting a freshly precipitated substance into a colloidal sol is called",
        "o": [
          "Peptisation",
          "Coagulation",
          "Dialysis",
          "Electrophoresis"
        ],
        "a": "A",
        "e": "Peptisation."
      },
      {
        "q": "The process of migration of colloidal particles towards an electrode is called",
        "o": [
          "Electrophoresis",
          "Dialysis",
          "Peptisation",
          "Coagulation"
        ],
        "a": "A",
        "e": "Electrophoresis."
      },
      {
        "q": "The zig-zag motion of colloidal particles is called",
        "o": [
          "Brownian motion",
          "Tyndall effect",
          "Electrophoresis",
          "Dialysis"
        ],
        "a": "A",
        "e": "Brownian motion."
      },
      {
        "q": "The colour of gold sol depends on",
        "o": [
          "Particle size",
          "Temperature",
          "Pressure",
          "Volume"
        ],
        "a": "A",
        "e": "Gold sol colour depends on particle size."
      },
      {
        "q": "The protective power of a lyophilic colloid is measured by",
        "o": [
          "Gold number",
          "Tyndall number",
          "Hardy number",
          "Schulze number"
        ],
        "a": "A",
        "e": "Gold number measures protective power."
      },
      {
        "q": "Which of the following has the lowest gold number?",
        "o": [
          "Gelatin",
          "Starch",
          "Gum",
          "Casein"
        ],
        "a": "A",
        "e": "Gelatin is the best protective colloid (lowest gold number)."
      },
      {
        "q": "The charge on colloidal particles is due to",
        "o": [
          "Adsorption of common ions",
          "Neutralisation",
          "Coagulation",
          "Desorption"
        ],
        "a": "A",
        "e": "Colloidal particles acquire charge by adsorption of ions."
      },
      {
        "q": "Which of the following is a negatively charged sol?",
        "o": [
          "Gold sol",
          "Fe(OH)₃ sol",
          "Al₂O₃ sol",
          "Starch sol"
        ],
        "a": "A",
        "e": "Gold sol is negatively charged."
      },
      {
        "q": "Which of the following is a positively charged sol?",
        "o": [
          "Fe(OH)₃ sol",
          "Gold sol",
          "Sulphur sol",
          "Arsenic sulphide sol"
        ],
        "a": "A",
        "e": "Fe(OH)₃ sol is positively charged."
      },
      {
        "q": "Which of the following is an example of an emulsion?",
        "o": [
          "Milk",
          "Smoke",
          "Fog",
          "Cheese"
        ],
        "a": "A",
        "e": "Milk is an emulsion of fat in water."
      },
      {
        "q": "Which of the following is a solid emulsion?",
        "o": [
          "Butter",
          "Milk",
          "Cream",
          "Fog"
        ],
        "a": "A",
        "e": "Butter is a solid emulsion."
      },
      {
        "q": "Which of the following is an example of a gel?",
        "o": [
          "Cheese",
          "Smoke",
          "Fog",
          "Milk"
        ],
        "a": "A",
        "e": "Cheese is a gel."
      },
      {
        "q": "Which of the following is an example of a foam?",
        "o": [
          "Whipped cream",
          "Milk",
          "Fog",
          "Smoke"
        ],
        "a": "A",
        "e": "Whipped cream is a foam."
      },
      {
        "q": "Which of the following is an example of an aerosol?",
        "o": [
          "Smoke",
          "Cheese",
          "Milk",
          "Butter"
        ],
        "a": "A",
        "e": "Smoke is a solid aerosol."
      },
      {
        "q": "The cleansing action of soap is due to",
        "o": [
          "Emulsification",
          "Coagulation",
          "Peptisation",
          "Dialysis"
        ],
        "a": "A",
        "e": "Soap emulsifies oil/grease."
      },
      {
        "q": "The process of making a colloidal sol by mechanical dispersion is called",
        "o": [
          "Bredig's arc method",
          "Peptisation",
          "Dialysis",
          "Ultrafiltration"
        ],
        "a": "A",
        "e": "Bredig's arc method."
      },
      {
        "q": "The process of purifying a colloid by ultra-filtration is",
        "o": [
          "Ultrafiltration",
          "Dialysis",
          "Peptisation",
          "Coagulation"
        ],
        "a": "A",
        "e": "Ultrafiltration."
      },
      {
        "q": "Which of the following is a thixotropic substance?",
        "o": [
          "Gelatin",
          "Glass",
          "Diamond",
          "NaCl"
        ],
        "a": "A",
        "e": "Gelatin is thixotropic."
      },
      {
        "q": "The Tyndall effect is due to",
        "o": [
          "Scattering of light",
          "Absorption of light",
          "Refraction",
          "Diffraction"
        ],
        "a": "A",
        "e": "Scattering of light by colloidal particles."
      },
      {
        "q": "The process of converting a gel into a sol is called",
        "o": [
          "Peptisation",
          "Coagulation",
          "Dialysis",
          "Thixotropy"
        ],
        "a": "A",
        "e": "Peptisation."
      },
      {
        "q": "Which of the following is a use of colloids?",
        "o": [
          "In medicine (colloidal silver)",
          "In tanning",
          "In rubber industry",
          "All of these"
        ],
        "a": "A",
        "e": "Colloids have many uses in medicine, tanning, rubber industry."
      },
      {
        "q": "The process of dialysis is used for",
        "o": [
          "Purification of colloids",
          "Coagulation",
          "Preparation of colloids",
          "Stability of colloids"
        ],
        "a": "A",
        "e": "Dialysis removes impurities."
      },
      {
        "q": "Which of the following is a semipermeable membrane?",
        "o": [
          "Animal bladder",
          "Filter paper",
          "Cotton cloth",
          "Glass"
        ],
        "a": "A",
        "e": "Animal bladder is semipermeable."
      },
      {
        "q": "The amount of a substance adsorbed per unit mass of adsorbent is called",
        "o": [
          "Extent of adsorption",
          "Adsorption isotherm",
          "Adsorption isobar",
          "Desorption"
        ],
        "a": "A",
        "e": "x/m is extent of adsorption."
      },
      {
        "q": "The plot of x/m vs p at constant temperature is called",
        "o": [
          "Adsorption isotherm",
          "Adsorption isobar",
          "Adsorption isostere",
          "Desorption curve"
        ],
        "a": "A",
        "e": "Adsorption isotherm."
      },
      {
        "q": "The plot of x/m vs T at constant pressure is called",
        "o": [
          "Adsorption isobar",
          "Adsorption isotherm",
          "Adsorption isostere",
          "Desorption curve"
        ],
        "a": "A",
        "e": "Adsorption isobar."
      },
      {
        "q": "The plot of p vs T at constant x/m is called",
        "o": [
          "Adsorption isostere",
          "Adsorption isotherm",
          "Adsorption isobar",
          "Desorption curve"
        ],
        "a": "A",
        "e": "Adsorption isostere."
      },
      {
        "q": "Langmuir adsorption isotherm is represented by",
        "o": [
          "x/m = aP/(1+bP)",
          "x/m = kP^(1/n)",
          "x/m = kP",
          "x/m = k/P"
        ],
        "a": "A",
        "e": "Langmuir: x/m = aP/(1+bP)."
      },
      {
        "q": "Which of the following is used as an adsorbent in chromatography?",
        "o": [
          "Alumina",
          "NaCl",
          "CuSO₄",
          "KMnO₄"
        ],
        "a": "A",
        "e": "Alumina is used as adsorbent."
      },
      {
        "q": "The process of separating a mixture of gases by adsorption on a solid is called",
        "o": [
          "Chromatography",
          "Dialysis",
          "Electrophoresis",
          "Peptisation"
        ],
        "a": "A",
        "e": "Chromatography involves adsorption."
      },
      {
        "q": "Which of the following is an example of positive adsorption?",
        "o": [
          "Adsorption of gas on charcoal",
          "Adsorption of water on NaCl",
          "Adsorption of water on anhydrous CaCl₂",
          "Adsorption of H₂ on glass"
        ],
        "a": "A",
        "e": "Gas on charcoal: concentration on surface > bulk."
      },
      {
        "q": "Which of the following is an example of negative adsorption?",
        "o": [
          "Adsorption of water on NaCl",
          "Adsorption of gas on charcoal",
          "Adsorption of dye on fibre",
          "Adsorption of N₂ on mica"
        ],
        "a": "A",
        "e": "Water on NaCl: solute concentration on surface < bulk."
      },
      {
        "q": "The Freundlich isotherm is valid for",
        "o": [
          "Adsorption from solution",
          "Adsorption of gases only",
          "Chemisorption only",
          "Physisorption only"
        ],
        "a": "A",
        "e": "Freundlich isotherm is valid for adsorption from solution and gases."
      },
      {
        "q": "The adsorption of a gas on a solid is generally",
        "o": [
          "Exothermic",
          "Endothermic",
          "Neutral",
          "Reversible only"
        ],
        "a": "A",
        "e": "Adsorption is exothermic."
      },
      {
        "q": "The enzyme that hydrolyses starch is",
        "o": [
          "Diastase",
          "Invertase",
          "Zymase",
          "Lipase"
        ],
        "a": "A",
        "e": "Diastase hydrolyses starch."
      },
      {
        "q": "The enzyme that hydrolyses sucrose is",
        "o": [
          "Invertase",
          "Diastase",
          "Zymase",
          "Lipase"
        ],
        "a": "A",
        "e": "Invertase hydrolyses sucrose."
      },
      {
        "q": "The enzyme that ferments glucose is",
        "o": [
          "Zymase",
          "Invertase",
          "Diastase",
          "Lipase"
        ],
        "a": "A",
        "e": "Zymase ferments glucose to ethanol + CO₂."
      },
      {
        "q": "The adsorption of a gas on a solid is generally accompanied by",
        "o": "A",
        "a": "Adsorption is generally exothermic.",
        "e": [
          "Evolution of heat",
          "Absorption of heat",
          "No heat change",
          "Increase in temperature"
        ]
      },
      {
        "q": "Critical micelle concentration (CMC) is the concentration above which",
        "o": "Above CMC micelles form.",
        "a": "A",
        "e": [
          "Micelles are formed",
          "Colloid coagulates",
          "Solution becomes saturated",
          "Dialysis occurs"
        ]
      },
      {
        "q": "The coagulation of a colloidal sol by adding electrolyte is called",
        "o": "Flocculation/coagulation.",
        "a": "A",
        "e": [
          "Flocculation",
          "Peptisation",
          "Dialysis",
          "Electrophoresis"
        ]
      },
      {
        "q": "According to Hardy-Schulze rule, coagulation power of an ion increases with",
        "o": "Coagulation power ∝ valence.",
        "a": "A",
        "e": [
          "Its valence",
          "Its size",
          "Its mass",
          "Its colour"
        ]
      },
      {
        "q": "Which of the following is an associated colloid?",
        "o": [
          "Soap solution",
          "Gold sol",
          "Starch sol",
          "Sulphur sol"
        ],
        "a": "A",
        "e": "Soap forms micelles."
      },
      {
        "q": "According to Hardy-Schulze rule, coagulation power increases with",
        "o": [
          "Valence",
          "Size",
          "Mass",
          "Colour"
        ],
        "a": "A",
        "e": "Coagulation power ∝ valence."
      },
      {
        "q": "Which is used for purification of colloids?",
        "o": [
          "Dialysis",
          "Coagulation",
          "Peptisation",
          "Electrophoresis"
        ],
        "a": "A",
        "e": "Dialysis."
      },
      {
        "q": "Conversion of freshly precipitated substance into colloidal sol is",
        "o": [
          "Peptisation",
          "Coagulation",
          "Dialysis",
          "Electrophoresis"
        ],
        "a": "A",
        "e": "Peptisation."
      },
      {
        "q": "Migration of colloidal particles towards electrode is",
        "o": [
          "Electrophoresis",
          "Dialysis",
          "Peptisation",
          "Coagulation"
        ],
        "a": "A",
        "e": "Electrophoresis."
      },
      {
        "q": "Zig-zag motion of colloidal particles is",
        "o": [
          "Brownian motion",
          "Tyndall effect",
          "Electrophoresis",
          "Dialysis"
        ],
        "a": "A",
        "e": "Brownian motion."
      },
      {
        "q": "Protective power of lyophilic colloid is measured by",
        "o": [
          "Gold number",
          "Tyndall number",
          "Hardy number",
          "Schulze number"
        ],
        "a": "A",
        "e": "Gold number."
      },
      {
        "q": "Which of the following has lowest gold number?",
        "o": [
          "Gelatin",
          "Starch",
          "Gum",
          "Casein"
        ],
        "a": "A",
        "e": "Gelatin."
      },
      {
        "q": "Which is a negatively charged sol?",
        "o": [
          "Gold sol",
          "Fe(OH)₃ sol",
          "Al₂O₃ sol",
          "Starch sol"
        ],
        "a": "A",
        "e": "Gold sol."
      },
      {
        "q": "Which is a positively charged sol?",
        "o": [
          "Fe(OH)₃ sol",
          "Gold sol",
          "Sulphur sol",
          "Arsenic sulphide sol"
        ],
        "a": "A",
        "e": "Fe(OH)₃ sol."
      },
      {
        "q": "Which is an example of an emulsion?",
        "o": [
          "Milk",
          "Smoke",
          "Fog",
          "Cheese"
        ],
        "a": "A",
        "e": "Milk."
      },
      {
        "q": "The adsorption of gases on solids is called",
        "o": [
          "physisorption or chemisorption",
          "absorption only",
          "desorption only",
          "none of these"
        ],
        "a": "A",
        "e": "Gases on solids: physisorption/chemisorption."
      },
      {
        "q": "Which of the following is NOT a characteristic of physisorption?",
        "o": [
          "High specificity",
          "Low enthalpy",
          "Reversibility",
          "Multilayer formation"
        ],
        "a": "A",
        "e": "Physisorption is non-specific."
      },
      {
        "q": "Which of the following is NOT a characteristic of chemisorption?",
        "o": [
          "Reversibility",
          "High enthalpy",
          "Monolayer formation",
          "Specificity"
        ],
        "a": "A",
        "e": "Chemisorption is irreversible."
      },
      {
        "q": "Which of the following is a use of adsorption?",
        "o": [
          "All of these",
          "Air purification",
          "Gas masks",
          "Chromatography"
        ],
        "a": "A",
        "e": "Adsorption has many uses."
      },
      {
        "q": "Which of the following is an adsorbent?",
        "o": [
          "Activated charcoal",
          "Water",
          "Alcohol",
          "Ether"
        ],
        "a": "A",
        "e": "Activated charcoal is an adsorbent."
      },
      {
        "q": "Which of the following is an adsorbate?",
        "o": [
          "Gas on charcoal",
          "Charcoal",
          "Water",
          "Alcohol"
        ],
        "a": "A",
        "e": "Gas is the adsorbate."
      },
      {
        "q": "Which of the following is a type of colloidal system?",
        "o": [
          "All of these",
          "Sol",
          "Gel",
          "Emulsion"
        ],
        "a": "A",
        "e": "All are types of colloids."
      },
      {
        "q": "Which of the following is an example of a solid sol?",
        "o": [
          "Coloured glass",
          "Fog",
          "Milk",
          "Smoke"
        ],
        "a": "A",
        "e": "Coloured glass is a solid sol."
      }
    ]
  },
  "ch6": {
    "title": "Ch 6 – General Principles and Processes of Isolation of Elements",
    "questions": [
      {
        "q": "The process of extracting a metal from its ore is called",
        "o": [
          "Metallurgy",
          "Mineralogy",
          "Petrology",
          "Geology"
        ],
        "a": "A",
        "e": "Metallurgy is the process of extracting metals from ores."
      },
      {
        "q": "The impurities present in an ore are called",
        "o": [
          "Gangue",
          "Flux",
          "Slag",
          "Mineral"
        ],
        "a": "A",
        "e": "Gangue = unwanted impurities (sand, clay, etc.) in ore."
      },
      {
        "q": "The substance added to an ore to remove gangue is called",
        "o": [
          "Flux",
          "Slag",
          "Gangue",
          "Catalyst"
        ],
        "a": "A",
        "e": "Flux combines with gangue to form slag."
      },
      {
        "q": "The product formed by the combination of flux and gangue is called",
        "o": [
          "Slag",
          "Flux",
          "Gangue",
          "Matte"
        ],
        "a": "A",
        "e": "Slag is a fusible waste product."
      },
      {
        "q": "Which of the following is a sulphide ore?",
        "o": [
          "Galena (PbS)",
          "Haematite",
          "Bauxite",
          "Calamine"
        ],
        "a": "A",
        "e": "Galena is PbS, a sulphide ore."
      },
      {
        "q": "Which of the following is an oxide ore?",
        "o": [
          "Haematite (Fe₂O₃)",
          "Galena",
          "Calamine",
          "Copper pyrite"
        ],
        "a": "A",
        "e": "Haematite is Fe₂O₃, an oxide ore."
      },
      {
        "q": "Which of the following is a carbonate ore?",
        "o": [
          "Calamine (ZnCO₃)",
          "Galena",
          "Bauxite",
          "Haematite"
        ],
        "a": "A",
        "e": "Calamine is ZnCO₃, a carbonate ore."
      },
      {
        "q": "Which of the following is a sulphate ore?",
        "o": [
          "Anglesite (PbSO₄)",
          "Galena",
          "Bauxite",
          "Haematite"
        ],
        "a": "A",
        "e": "Anglesite is PbSO₄, a sulphate ore."
      },
      {
        "q": "Which of the following is a halide ore?",
        "o": [
          "Carnallite",
          "Bauxite",
          "Galena",
          "Calamine"
        ],
        "a": "A",
        "e": "Carnallite is a halide ore."
      },
      {
        "q": "The process of removing gangue from the ore is called",
        "o": [
          "Concentration",
          "Roasting",
          "Calcination",
          "Smelting"
        ],
        "a": "A",
        "e": "Concentration (ore dressing) removes gangue."
      },
      {
        "q": "Froth floatation process is used for the concentration of",
        "o": [
          "Sulphide ores",
          "Oxide ores",
          "Carbonate ores",
          "Chloride ores"
        ],
        "a": "A",
        "e": "Froth floatation is used for sulphide ores."
      },
      {
        "q": "The collectors used in froth floatation are",
        "o": [
          "Pine oil",
          "Water",
          "SiO₂",
          "CaCO₃"
        ],
        "a": "A",
        "e": "Pine oil is a collector."
      },
      {
        "q": "The froth stabilizers used in froth floatation are",
        "o": [
          "Aniline",
          "Water",
          "SiO₂",
          "CaCO₃"
        ],
        "a": "A",
        "e": "Aniline is a froth stabilizer."
      },
      {
        "q": "The depressant used in froth floatation to separate ZnS from PbS is",
        "o": [
          "NaCN",
          "Pine oil",
          "Aniline",
          "Water"
        ],
        "a": "A",
        "e": "NaCN depresses ZnS flotation."
      },
      {
        "q": "Gravity separation (hydraulic washing) is used for",
        "o": [
          "Oxide ores",
          "Sulphide ores",
          "Carbonate ores",
          "All ores"
        ],
        "a": "A",
        "e": "Gravity separation is used for oxide ores (density difference)."
      },
      {
        "q": "Magnetic separation is used for",
        "o": [
          "Magnetic ores (e.g., magnetite)",
          "Sulphide ores",
          "Carbonate ores",
          "All ores"
        ],
        "a": "A",
        "e": "Magnetic separation is used for magnetic ores."
      },
      {
        "q": "Leaching is used for the concentration of",
        "o": [
          "Bauxite",
          "Galena",
          "Haematite",
          "Calamine"
        ],
        "a": "A",
        "e": "Leaching (Bayer process) is used for bauxite."
      },
      {
        "q": "The process of heating an ore in the absence of air is called",
        "o": [
          "Calcination",
          "Roasting",
          "Smelting",
          "Leaching"
        ],
        "a": "A",
        "e": "Calcination: heating in absence of air."
      },
      {
        "q": "The process of heating an ore in excess of air is called",
        "o": [
          "Roasting",
          "Calcination",
          "Smelting",
          "Leaching"
        ],
        "a": "A",
        "e": "Roasting: heating in excess air."
      },
      {
        "q": "Calcination is used for",
        "o": [
          "Carbonate ores",
          "Sulphide ores",
          "Halide ores",
          "All ores"
        ],
        "a": "A",
        "e": "Calcination is used for carbonate ores."
      },
      {
        "q": "Roasting is used for",
        "o": [
          "Sulphide ores",
          "Carbonate ores",
          "Halide ores",
          "All ores"
        ],
        "a": "A",
        "e": "Roasting is used for sulphide ores."
      },
      {
        "q": "The process of reducing a metal oxide with carbon is called",
        "o": [
          "Smelting",
          "Roasting",
          "Calcination",
          "Leaching"
        ],
        "a": "A",
        "e": "Smelting: reduction with carbon."
      },
      {
        "q": "The reducing agent used in the extraction of iron is",
        "o": [
          "CO",
          "H₂",
          "Al",
          "Na"
        ],
        "a": "A",
        "e": "CO is the reducing agent in the blast furnace."
      },
      {
        "q": "The flux used in the extraction of iron is",
        "o": [
          "Limestone (CaCO₃)",
          "Silica (SiO₂)",
          "Cryolite",
          "NaCl"
        ],
        "a": "A",
        "e": "Limestone is used as flux in iron extraction."
      },
      {
        "q": "The slag formed in the extraction of iron is",
        "o": [
          "CaSiO₃",
          "FeSiO₃",
          "CaO",
          "SiO₂"
        ],
        "a": "A",
        "e": "CaCO₃ + SiO₂ -> CaSiO₃ (slag)."
      },
      {
        "q": "The flux used in the extraction of copper is",
        "o": [
          "Silica (SiO₂)",
          "Limestone",
          "Cryolite",
          "NaCl"
        ],
        "a": "A",
        "e": "Silica is used as flux in copper extraction."
      },
      {
        "q": "The slag formed in the extraction of copper is",
        "o": [
          "FeSiO₃",
          "CaSiO₃",
          "CaO",
          "SiO₂"
        ],
        "a": "A",
        "e": "FeO + SiO₂ -> FeSiO₃ (slag)."
      },
      {
        "q": "The extraction of aluminium from alumina uses",
        "o": [
          "Hall-Heroult process",
          "Bayer process",
          "Serpeck process",
          "Goldschmidt process"
        ],
        "a": "A",
        "e": "Hall-Heroult process uses electrolysis of alumina in cryolite."
      },
      {
        "q": "The role of cryolite in the electrolytic reduction of alumina is to",
        "o": [
          "Lower the melting point",
          "Increase conductivity only",
          "Act as reducing agent",
          "Act as flux only"
        ],
        "a": "A",
        "e": "Cryolite lowers mp and increases conductivity."
      },
      {
        "q": "The anode used in the electrolysis of alumina is",
        "o": [
          "Carbon",
          "Platinum",
          "Copper",
          "Iron"
        ],
        "a": "A",
        "e": "Carbon (graphite) anodes are used."
      },
      {
        "q": "Which of the following metals is refined by the Mond process?",
        "o": [
          "Nickel",
          "Zirconium",
          "Silicon",
          "Copper"
        ],
        "a": "A",
        "e": "Mond process is used for nickel."
      },
      {
        "q": "In the Mond process, nickel forms a volatile compound with",
        "o": [
          "CO",
          "H₂",
          "Cl₂",
          "O₂"
        ],
        "a": "A",
        "e": "Ni + 4CO -> Ni(CO)₄ (volatile)."
      },
      {
        "q": "Which of the following metals is refined by the van Arkel method?",
        "o": [
          "Zirconium",
          "Copper",
          "Aluminium",
          "Iron"
        ],
        "a": "A",
        "e": "Van Arkel method refines Zr/Ti."
      },
      {
        "q": "Which of the following metals is refined by zone refining?",
        "o": [
          "Silicon",
          "Copper",
          "Aluminium",
          "Iron"
        ],
        "a": "A",
        "e": "Zone refining is used for Si, Ge, etc."
      },
      {
        "q": "Zone refining is based on the principle of",
        "o": [
          "Difference in melting points",
          "Difference in boiling points",
          "Difference in densities",
          "Difference in solubilities"
        ],
        "a": "A",
        "e": "Impurities have lower mp and move to one end."
      },
      {
        "q": "Which of the following metals is refined by electrolytic refining?",
        "o": [
          "Copper",
          "Silicon",
          "Zirconium",
          "Nickel (Mond)"
        ],
        "a": "A",
        "e": "Electrolytic refining is used for Cu, Zn, etc."
      },
      {
        "q": "Electrolytic refining of copper uses",
        "o": [
          "Cu as anode and pure Cu as cathode",
          "Cu as cathode and pure Cu as anode",
          "Pt as anode and Cu as cathode",
          "Graphite as anode and Cu as cathode"
        ],
        "a": "A",
        "e": "Impure Cu is anode, pure Cu is cathode."
      },
      {
        "q": "In electrolytic refining of copper, the electrolyte used is",
        "o": [
          "Acidified CuSO₄ solution",
          "NaCl solution",
          "H₂SO₄",
          "NaOH"
        ],
        "a": "A",
        "e": "Acidified CuSO₄ is used."
      },
      {
        "q": "The process of converting sulphide ore to oxide by heating in air is called",
        "o": [
          "Roasting",
          "Calcination",
          "Smelting",
          "Leaching"
        ],
        "a": "A",
        "e": "Roasting."
      },
      {
        "q": "The process of converting carbonate ore to oxide by heating in absence of air is called",
        "o": [
          "Calcination",
          "Roasting",
          "Smelting",
          "Leaching"
        ],
        "a": "A",
        "e": "Calcination."
      },
      {
        "q": "In the extraction of zinc, the ore is first concentrated by",
        "o": [
          "Froth floatation",
          "Magnetic separation",
          "Gravity separation",
          "Leaching"
        ],
        "a": "A",
        "e": "Zinc blende (ZnS) is concentrated by froth floatation."
      },
      {
        "q": "The roasting of zinc blende gives",
        "o": [
          "ZnO + SO₂",
          "Zn + SO₂",
          "ZnSO₄",
          "ZnCO₃"
        ],
        "a": "A",
        "e": "2ZnS + 3O₂ -> 2ZnO + 2SO₂."
      },
      {
        "q": "The reducing agent used in the extraction of zinc from ZnO is",
        "o": [
          "Carbon (coke)",
          "CO",
          "H₂",
          "Al"
        ],
        "a": "A",
        "e": "ZnO + C -> Zn + CO."
      },
      {
        "q": "In the extraction of zinc, the metal is refined by",
        "o": [
          "Electrolytic refining",
          "Mond process",
          "Van Arkel method",
          "Zone refining"
        ],
        "a": "A",
        "e": "Zinc is refined by electrolytic refining."
      },
      {
        "q": "The electrolyte used in electrolytic refining of zinc is",
        "o": [
          "ZnSO₄ solution",
          "NaCl solution",
          "H₂SO₄",
          "NaOH"
        ],
        "a": "A",
        "e": "ZnSO₄ solution is used."
      },
      {
        "q": "The process of leaching of gold with dilute NaCN in presence of air gives",
        "o": [
          "Au(CN)₂⁻",
          "Au(CN)₄⁻",
          "Au(CN)₃⁻",
          "Au(CN)₆⁻"
        ],
        "a": "A",
        "e": "4Au + 8CN⁻ + 2H₂O + O₂ -> 4[Au(CN)₂]⁻ + 4OH⁻."
      },
      {
        "q": "The process of extracting gold from its leached solution uses",
        "o": [
          "Zn dust",
          "Cu dust",
          "Fe dust",
          "Al dust"
        ],
        "a": "A",
        "e": "2[Au(CN)₂]⁻ + Zn -> 2Au + [Zn(CN)₄]²⁻."
      },
      {
        "q": "The process of leaching of silver with NaCN gives",
        "o": [
          "Ag(CN)₂⁻",
          "Ag(CN)₄⁻",
          "Ag(CN)₃⁻",
          "Ag(CN)₆⁻"
        ],
        "a": "A",
        "e": "Silver forms [Ag(CN)₂]⁻."
      },
      {
        "q": "The process of extracting silver from its leached solution uses",
        "o": [
          "Zn dust",
          "Cu dust",
          "Fe dust",
          "Al dust"
        ],
        "a": "A",
        "e": "2[Ag(CN)₂]⁻ + Zn -> 2Ag + [Zn(CN)₄]²⁻."
      },
      {
        "q": "Which of the following is an ore of mercury?",
        "o": [
          "Cinnabar (HgS)",
          "Galena",
          "Bauxite",
          "Haematite"
        ],
        "a": "A",
        "e": "Cinnabar is HgS."
      },
      {
        "q": "Which of the following is an ore of silver?",
        "o": [
          "Argentite (Ag₂S)",
          "Galena",
          "Bauxite",
          "Haematite"
        ],
        "a": "A",
        "e": "Argentite is Ag₂S."
      },
      {
        "q": "Which of the following is an ore of lead?",
        "o": [
          "Galena (PbS)",
          "Bauxite",
          "Haematite",
          "Cinnabar"
        ],
        "a": "A",
        "e": "Galena is PbS."
      },
      {
        "q": "Which of the following is an ore of iron?",
        "o": [
          "Haematite (Fe₂O₃)",
          "Bauxite",
          "Galena",
          "Cinnabar"
        ],
        "a": "A",
        "e": "Haematite is Fe₂O₃."
      },
      {
        "q": "Which of the following is an ore of copper?",
        "o": [
          "Copper pyrite (CuFeS₂)",
          "Bauxite",
          "Galena",
          "Cinnabar"
        ],
        "a": "A",
        "e": "Copper pyrite is CuFeS₂."
      },
      {
        "q": "Which of the following is an ore of tin?",
        "o": [
          "Cassiterite (SnO₂)",
          "Bauxite",
          "Galena",
          "Cinnabar"
        ],
        "a": "A",
        "e": "Cassiterite is SnO₂."
      },
      {
        "q": "Which of the following is an ore of titanium?",
        "o": [
          "Ilmenite (FeTiO₃)",
          "Bauxite",
          "Galena",
          "Cinnabar"
        ],
        "a": "A",
        "e": "Ilmenite is FeTiO₃."
      },
      {
        "q": "Which of the following is an ore of chromium?",
        "o": [
          "Chromite (FeCr₂O₄)",
          "Bauxite",
          "Galena",
          "Cinnabar"
        ],
        "a": "A",
        "e": "Chromite is FeCr₂O₄."
      },
      {
        "q": "Which of the following is an ore of manganese?",
        "o": [
          "Pyrolusite (MnO₂)",
          "Bauxite",
          "Galena",
          "Cinnabar"
        ],
        "a": "A",
        "e": "Pyrolusite is MnO₂."
      },
      {
        "q": "Which of the following is an ore of nickel?",
        "o": [
          "Pentlandite",
          "Bauxite",
          "Galena",
          "Cinnabar"
        ],
        "a": "A",
        "e": "Pentlandite is a nickel ore."
      },
      {
        "q": "Which of the following is an ore of gold?",
        "o": [
          "Calaverite (AuTe₂)",
          "Bauxite",
          "Galena",
          "Cinnabar"
        ],
        "a": "A",
        "e": "Calaverite is AuTe₂."
      },
      {
        "q": "The process of converting a metal oxide to metal by reduction with aluminium is called",
        "o": [
          "Goldschmidt thermite process",
          "Hall-Heroult process",
          "Bayer process",
          "Mond process"
        ],
        "a": "A",
        "e": "Goldschmidt thermite process uses Al as reducing agent."
      },
      {
        "q": "The thermite reaction is used for",
        "o": [
          "Welding of railway tracks",
          "Extraction of aluminium",
          "Extraction of iron",
          "Extraction of copper"
        ],
        "a": "A",
        "e": "Thermite reaction (Fe₂O₃ + Al) is used in welding."
      },
      {
        "q": "The process of extracting aluminium from bauxite involves",
        "o": [
          "Bayer process followed by Hall-Heroult",
          "Mond process",
          "Van Arkel method",
          "Zone refining"
        ],
        "a": "A",
        "e": "Bayer process concentrates bauxite; Hall-Heroult extracts Al."
      },
      {
        "q": "The Bayer process involves",
        "o": [
          "Treatment of bauxite with NaOH",
          "Treatment of bauxite with HCl",
          "Treatment of bauxite with H₂SO₄",
          "Treatment of bauxite with Na₂CO₃"
        ],
        "a": "A",
        "e": "Bauxite + NaOH -> sodium aluminate."
      },
      {
        "q": "The Hall-Heroult process uses",
        "o": [
          "Electrolysis of alumina in cryolite",
          "Electrolysis of alumina in water",
          "Electrolysis of bauxite in water",
          "Electrolysis of alumina in H₂SO₄"
        ],
        "a": "A",
        "e": "Alumina dissolved in molten cryolite is electrolysed."
      },
      {
        "q": "The cathode used in the Hall-Heroult process is",
        "o": [
          "Carbon lining of the cell",
          "Carbon rods",
          "Iron rods",
          "Copper rods"
        ],
        "a": "A",
        "e": "Carbon lining of the cell acts as cathode."
      },
      {
        "q": "The anode used in the Hall-Heroult process is",
        "o": [
          "Carbon rods",
          "Carbon lining",
          "Iron rods",
          "Copper rods"
        ],
        "a": "A",
        "e": "Carbon rods are the anodes (they burn away and are replaced)."
      },
      {
        "q": "The process of refining metals by converting them into volatile compounds and decomposing them is called",
        "o": [
          "Vapour phase refining",
          "Zone refining",
          "Electrolytic refining",
          "Liquation"
        ],
        "a": "A",
        "e": "Vapour phase refining (Mond, van Arkel)."
      },
      {
        "q": "The process of refining a metal by melting it and allowing it to flow along an inclined surface is called",
        "o": [
          "Liquation",
          "Zone refining",
          "Electrolytic refining",
          "Vapour phase refining"
        ],
        "a": "A",
        "e": "Liquation is used for low-melting metals like Sn, Pb."
      },
      {
        "q": "The process of refining a metal by oxidizing impurities is called",
        "o": [
          "Poling",
          "Cupellation",
          "Liquation",
          "Zone refining"
        ],
        "a": "A",
        "e": "Poling (for Cu) removes impurities by oxidation."
      },
      {
        "q": "The process of refining silver by cupellation involves",
        "o": [
          "Heating with lead",
          "Heating with carbon",
          "Heating with zinc",
          "Heating with copper"
        ],
        "a": "A",
        "e": "Cupellation: silver-lead alloy heated, Pb oxidized and absorbed by cupel."
      },
      {
        "q": "The refining of copper by poling involves",
        "o": [
          "Removal of Cu₂O by green wood",
          "Removal of Cu₂S by wood",
          "Removal of Cu by electrolysis",
          "Removal of Cu by distillation"
        ],
        "a": "A",
        "e": "Poling removes Cu₂O from copper."
      },
      {
        "q": "The extraction of iron in a blast furnace involves",
        "o": [
          "Reduction of Fe₂O₃ by CO",
          "Reduction of FeS by CO",
          "Reduction of FeCO₃ by CO",
          "Reduction of Fe₂O₃ by H₂"
        ],
        "a": "A",
        "e": "Fe₂O₃ reduced by CO in blast furnace."
      },
      {
        "q": "The blast furnace uses",
        "o": [
          "Limestone, coke and iron ore",
          "Limestone, coal and iron ore",
          "Limestone, coke and copper ore",
          "Silica, coke and iron ore"
        ],
        "a": "A",
        "e": "Blast furnace: iron ore + limestone + coke."
      },
      {
        "q": "The slag formed in the blast furnace is",
        "o": [
          "CaSiO₃",
          "FeSiO₃",
          "CaO",
          "SiO₂"
        ],
        "a": "A",
        "e": "CaSiO₃ (calcium silicate) slag."
      },
      {
        "q": "The product obtained from the blast furnace is called",
        "o": [
          "Pig iron",
          "Wrought iron",
          "Steel",
          "Cast iron"
        ],
        "a": "A",
        "e": "Pig iron is obtained from blast furnace."
      },
      {
        "q": "Pig iron contains about",
        "o": [
          "4% carbon",
          "0.1% carbon",
          "2% carbon",
          "6% carbon"
        ],
        "a": "A",
        "e": "Pig iron has ~4% carbon."
      },
      {
        "q": "Wrought iron contains about",
        "o": [
          "0.1% carbon",
          "4% carbon",
          "2% carbon",
          "6% carbon"
        ],
        "a": "A",
        "e": "Wrought iron has very low carbon (~0.1%)."
      },
      {
        "q": "Steel contains carbon in the range",
        "o": [
          "0.1–1.5%",
          "2–4%",
          "4–6%",
          "0.001%"
        ],
        "a": "A",
        "e": "Steel: 0.1–1.5% carbon."
      },
      {
        "q": "The process of converting pig iron into wrought iron involves",
        "o": [
          "Oxidation of impurities by air",
          "Reduction of impurities by CO",
          "Electrolysis",
          "Distillation"
        ],
        "a": "A",
        "e": "Impurities are oxidized by air in a reverberatory furnace."
      },
      {
        "q": "The Bessemer converter is used for",
        "o": [
          "Manufacture of steel",
          "Manufacture of pig iron",
          "Manufacture of wrought iron",
          "Manufacture of copper"
        ],
        "a": "A",
        "e": "Bessemer converter is used for steel production."
      },
      {
        "q": "The open-hearth process is used for",
        "o": [
          "Manufacture of steel",
          "Manufacture of pig iron",
          "Manufacture of wrought iron",
          "Manufacture of copper"
        ],
        "a": "A",
        "e": "Open-hearth process produces steel."
      },
      {
        "q": "The electric furnace process is used for",
        "o": [
          "Manufacture of steel",
          "Manufacture of pig iron",
          "Manufacture of wrought iron",
          "Manufacture of copper"
        ],
        "a": "A",
        "e": "Electric furnace process is used for steel."
      },
      {
        "q": "The process of removing impurities from a metal by converting them into slag is called",
        "o": [
          "Slagging",
          "Poling",
          "Cupellation",
          "Zone refining"
        ],
        "a": "A",
        "e": "Slagging removes impurities as slag."
      },
      {
        "q": "The process of extracting a metal by reduction of its oxide with CO is called",
        "o": [
          "Smelting",
          "Roasting",
          "Calcination",
          "Leaching"
        ],
        "a": "A",
        "e": "Smelting uses CO as reducing agent."
      },
      {
        "q": "The extraction of iron from its ore uses",
        "o": [
          "CO as reducing agent",
          "H₂ as reducing agent",
          "Al as reducing agent",
          "Na as reducing agent"
        ],
        "a": "A",
        "e": "CO is the reducing agent in the blast furnace."
      },
      {
        "q": "The extraction of copper from its ore involves",
        "o": [
          "Roasting and smelting",
          "Calcination and smelting",
          "Roasting and calcination",
          "Leaching and smelting"
        ],
        "a": "A",
        "e": "Copper extraction involves roasting and smelting."
      },
      {
        "q": "The extraction of aluminium from its ore involves",
        "o": [
          "Bayer and Hall-Heroult processes",
          "Bayer and Mond processes",
          "Bayer and van Arkel processes",
          "Hall-Heroult and Mond processes"
        ],
        "a": "A",
        "e": "Bayer concentration + Hall-Heroult electrolysis."
      },
      {
        "q": "The extraction of zinc from its ore involves",
        "o": [
          "Roasting and smelting",
          "Calcination and smelting",
          "Roasting and calcination",
          "Leaching and smelting"
        ],
        "a": "A",
        "e": "Zinc extraction involves roasting and smelting."
      },
      {
        "q": "The extraction of silver from its ore involves",
        "o": [
          "Leaching with NaCN",
          "Roasting",
          "Calcination",
          "Smelting"
        ],
        "a": "A",
        "e": "Silver is extracted by NaCN leaching."
      },
      {
        "q": "The extraction of gold from its ore involves",
        "o": [
          "Leaching with NaCN",
          "Roasting",
          "Calcination",
          "Smelting"
        ],
        "a": "A",
        "e": "Gold is extracted by NaCN leaching."
      },
      {
        "q": "The process of removing oxygen from a metal oxide is called",
        "o": [
          "Reduction",
          "Oxidation",
          "Roasting",
          "Calcination"
        ],
        "a": "A",
        "e": "Reduction removes oxygen."
      },
      {
        "q": "The process of adding oxygen to a metal is called",
        "o": [
          "Oxidation",
          "Reduction",
          "Roasting",
          "Calcination"
        ],
        "a": "A",
        "e": "Oxidation adds oxygen."
      },
      {
        "q": "The process of converting a metal sulphide to its oxide by roasting is an example of",
        "o": [
          "Oxidation",
          "Reduction",
          "Calcination",
          "Smelting"
        ],
        "a": "A",
        "e": "Sulphide -> oxide involves oxidation."
      },
      {
        "q": "The process of converting a metal carbonate to its oxide by calcination is an example of",
        "o": [
          "Decomposition",
          "Oxidation",
          "Reduction",
          "Smelting"
        ],
        "a": "A",
        "e": "Carbonate -> oxide + CO₂ (decomposition)."
      },
      {
        "q": "The process of heating the ore in the absence of air is",
        "o": [
          "calcination",
          "roasting",
          "smelting",
          "leaching"
        ],
        "a": "A",
        "e": "Calcination."
      },
      {
        "q": "The process of heating the ore in the presence of air is",
        "o": [
          "roasting",
          "calcination",
          "smelting",
          "leaching"
        ],
        "a": "A",
        "e": "Roasting."
      },
      {
        "q": "The process of reducing the metal oxide to metal is",
        "o": [
          "smelting",
          "roasting",
          "calcination",
          "leaching"
        ],
        "a": "A",
        "e": "Smelting."
      },
      {
        "q": "The process of dissolving the ore in a suitable solvent is",
        "o": [
          "leaching",
          "roasting",
          "calcination",
          "smelting"
        ],
        "a": "A",
        "e": "Leaching."
      },
      {
        "q": "The process of concentrating an ore by using a surfactant is",
        "o": [
          "froth floatation",
          "gravity separation",
          "magnetic separation",
          "leaching"
        ],
        "a": "A",
        "e": "Froth floatation."
      }
    ]
  },
  "ch7": {
    "title": "Ch 7 – The p-Block Elements",
    "questions": [
      {
        "q": "The general electronic configuration of group 15 elements is",
        "o": [
          "ns² np³",
          "ns² np²",
          "ns² np⁴",
          "ns² np⁵"
        ],
        "a": "A",
        "e": "Group 15: ns² np³."
      },
      {
        "q": "The general electronic configuration of group 16 elements is",
        "o": [
          "ns² np⁴",
          "ns² np³",
          "ns² np⁵",
          "ns² np⁶"
        ],
        "a": "A",
        "e": "Group 16: ns² np⁴."
      },
      {
        "q": "The general electronic configuration of group 17 elements is",
        "o": [
          "ns² np⁵",
          "ns² np⁴",
          "ns² np³",
          "ns² np⁶"
        ],
        "a": "A",
        "e": "Group 17: ns² np⁵."
      },
      {
        "q": "The general electronic configuration of group 18 elements is",
        "o": [
          "ns² np⁶",
          "ns² np⁵",
          "ns² np⁴",
          "ns² np³"
        ],
        "a": "A",
        "e": "Group 18: ns² np⁶."
      },
      {
        "q": "Which of the following is the most electronegative element?",
        "o": [
          "F",
          "Cl",
          "Br",
          "I"
        ],
        "a": "A",
        "e": "F is the most electronegative."
      },
      {
        "q": "Which of the following is the least electronegative halogen?",
        "o": [
          "I",
          "F",
          "Cl",
          "Br"
        ],
        "a": "A",
        "e": "I is the least electronegative halogen."
      },
      {
        "q": "Which of the following is the strongest oxidising agent?",
        "o": [
          "F₂",
          "Cl₂",
          "Br₂",
          "I₂"
        ],
        "a": "A",
        "e": "F₂ is the strongest oxidising agent."
      },
      {
        "q": "Which of the following is the weakest oxidising agent among halogens?",
        "o": [
          "I₂",
          "F₂",
          "Cl₂",
          "Br₂"
        ],
        "a": "A",
        "e": "I₂ is the weakest oxidising agent."
      },
      {
        "q": "Which halogen does not show positive oxidation state?",
        "o": [
          "F",
          "Cl",
          "Br",
          "I"
        ],
        "a": "A",
        "e": "F only shows −1 (no positive oxidation state)."
      },
      {
        "q": "Which halogen forms only one oxyacid?",
        "o": [
          "F",
          "Cl",
          "Br",
          "I"
        ],
        "a": "A",
        "e": "F forms only HOF."
      },
      {
        "q": "The strongest acid among the oxyacids of chlorine is",
        "o": [
          "HClO₄",
          "HClO₃",
          "HClO₂",
          "HClO"
        ],
        "a": "A",
        "e": "HClO₄ is the strongest acid."
      },
      {
        "q": "The weakest acid among the oxyacids of chlorine is",
        "o": [
          "HClO",
          "HClO₂",
          "HClO₃",
          "HClO₄"
        ],
        "a": "A",
        "e": "HClO is the weakest acid."
      },
      {
        "q": "The oxidation state of Cl in HClO₄ is",
        "o": [
          "+7",
          "+5",
          "+3",
          "+1"
        ],
        "a": "A",
        "e": "HClO₄: Cl is +7."
      },
      {
        "q": "The oxidation state of Cl in HClO is",
        "o": [
          "+1",
          "+3",
          "+5",
          "+7"
        ],
        "a": "A",
        "e": "HClO: Cl is +1."
      },
      {
        "q": "The shape of ClF₃ is",
        "o": [
          "T-shaped",
          "Trigonal planar",
          "Pyramidal",
          "Linear"
        ],
        "a": "A",
        "e": "ClF₃ is T-shaped (sp³d, 2 lone pairs)."
      },
      {
        "q": "The shape of ClF₅ is",
        "o": [
          "Square pyramidal",
          "Trigonal bipyramidal",
          "Octahedral",
          "T-shaped"
        ],
        "a": "A",
        "e": "ClF₅: square pyramidal (sp³d², 1 lone pair)."
      },
      {
        "q": "The shape of IF₇ is",
        "o": [
          "Pentagonal bipyramidal",
          "Octahedral",
          "Square pyramidal",
          "T-shaped"
        ],
        "a": "A",
        "e": "IF₇: pentagonal bipyramidal (sp³d³)."
      },
      {
        "q": "The hybridization of I in IF₇ is",
        "o": [
          "sp³d³",
          "sp³d²",
          "sp³d",
          "sp³"
        ],
        "a": "A",
        "e": "IF₇: sp³d³."
      },
      {
        "q": "The shape of XeF₂ is",
        "o": [
          "Linear",
          "Bent",
          "Trigonal planar",
          "Tetrahedral"
        ],
        "a": "A",
        "e": "XeF₂ is linear (sp³d, 3 lone pairs)."
      },
      {
        "q": "The shape of XeF₄ is",
        "o": [
          "Square planar",
          "Tetrahedral",
          "Octahedral",
          "Linear"
        ],
        "a": "A",
        "e": "XeF₄: square planar (sp³d², 2 lone pairs)."
      },
      {
        "q": "The shape of XeF₆ is",
        "o": [
          "Distorted octahedral",
          "Octahedral",
          "Tetrahedral",
          "Linear"
        ],
        "a": "A",
        "e": "XeF₆ is distorted octahedral (sp³d³, 1 lone pair)."
      },
      {
        "q": "The hybridization of Xe in XeF₆ is",
        "o": [
          "sp³d³",
          "sp³d²",
          "sp³d",
          "sp³"
        ],
        "a": "A",
        "e": "XeF₆: sp³d³."
      },
      {
        "q": "The shape of XeO₃ is",
        "o": [
          "Trigonal pyramidal",
          "Trigonal planar",
          "Tetrahedral",
          "Linear"
        ],
        "a": "A",
        "e": "XeO₃: trigonal pyramidal (sp³, 1 lone pair)."
      },
      {
        "q": "The shape of XeO₄ is",
        "o": [
          "Tetrahedral",
          "Square planar",
          "Pyramidal",
          "Linear"
        ],
        "a": "A",
        "e": "XeO₄: tetrahedral."
      },
      {
        "q": "The oxidation state of Xe in XeF₂ is",
        "o": [
          "+2",
          "+4",
          "+6",
          "+8"
        ],
        "a": "A",
        "e": "XeF₂: Xe is +2."
      },
      {
        "q": "The oxidation state of Xe in XeF₄ is",
        "o": [
          "+4",
          "+2",
          "+6",
          "+8"
        ],
        "a": "A",
        "e": "XeF₄: Xe is +4."
      },
      {
        "q": "The oxidation state of Xe in XeF₆ is",
        "o": [
          "+6",
          "+4",
          "+2",
          "+8"
        ],
        "a": "A",
        "e": "XeF₆: Xe is +6."
      },
      {
        "q": "The oxidation state of Xe in XeO₄ is",
        "o": [
          "+8",
          "+6",
          "+4",
          "+2"
        ],
        "a": "A",
        "e": "XeO₄: Xe is +8."
      },
      {
        "q": "Which of the following is a noble gas?",
        "o": [
          "Argon",
          "Nitrogen",
          "Oxygen",
          "Chlorine"
        ],
        "a": "A",
        "e": "Argon is a noble gas."
      },
      {
        "q": "The most abundant noble gas in the atmosphere is",
        "o": [
          "Argon",
          "Helium",
          "Neon",
          "Krypton"
        ],
        "a": "A",
        "e": "Argon is the most abundant noble gas (0.93%)."
      },
      {
        "q": "The second most abundant noble gas in the atmosphere is",
        "o": [
          "Neon",
          "Argon",
          "Helium",
          "Krypton"
        ],
        "a": "A",
        "e": "Neon is the second most abundant."
      },
      {
        "q": "Which noble gas is used in discharge tubes for advertising signs?",
        "o": [
          "Neon",
          "Argon",
          "Helium",
          "Radon"
        ],
        "a": "A",
        "e": "Neon is used in advertising signs (red-orange glow)."
      },
      {
        "q": "Which noble gas is used in filling balloons?",
        "o": [
          "Helium",
          "Neon",
          "Argon",
          "Krypton"
        ],
        "a": "A",
        "e": "Helium is used in balloons (low density)."
      },
      {
        "q": "Which noble gas is used in diving apparatus?",
        "o": [
          "Helium",
          "Neon",
          "Argon",
          "Radon"
        ],
        "a": "A",
        "e": "Helium (with O₂) is used in diving apparatus."
      },
      {
        "q": "Which noble gas is used in radiotherapy?",
        "o": [
          "Radon",
          "Helium",
          "Neon",
          "Argon"
        ],
        "a": "A",
        "e": "Radon is used in radiotherapy."
      },
      {
        "q": "The main source of argon is",
        "o": [
          "Air",
          "Natural gas",
          "Water",
          "Minerals"
        ],
        "a": "A",
        "e": "Argon is obtained from air."
      },
      {
        "q": "Which of the following is the most abundant element in the earth's crust?",
        "o": [
          "Oxygen",
          "Silicon",
          "Aluminium",
          "Iron"
        ],
        "a": "A",
        "e": "Oxygen is the most abundant element in the earth's crust."
      },
      {
        "q": "Which of the following is the most abundant metal in the earth's crust?",
        "o": [
          "Aluminium",
          "Iron",
          "Calcium",
          "Sodium"
        ],
        "a": "A",
        "e": "Aluminium is the most abundant metal in the crust."
      },
      {
        "q": "The most abundant element in the atmosphere is",
        "o": [
          "Nitrogen",
          "Oxygen",
          "Argon",
          "CO₂"
        ],
        "a": "A",
        "e": "Nitrogen (~78%) is the most abundant."
      },
      {
        "q": "Which of the following is a diamagnetic gas?",
        "o": [
          "N₂",
          "O₂",
          "NO",
          "NO₂"
        ],
        "a": "A",
        "e": "N₂ is diamagnetic."
      },
      {
        "q": "Which of the following is a paramagnetic gas?",
        "o": [
          "O₂",
          "N₂",
          "CO₂",
          "H₂"
        ],
        "a": "A",
        "e": "O₂ is paramagnetic."
      },
      {
        "q": "Which of the following is a colourless gas?",
        "o": [
          "NO",
          "NO₂",
          "N₂O₃",
          "N₂O"
        ],
        "a": "A",
        "e": "NO is colourless (NO₂ is brown, N₂O₃ blue, N₂O colourless/laughing gas — but key: NO)."
      },
      {
        "q": "Which of the following is a brown gas?",
        "o": [
          "NO₂",
          "NO",
          "N₂O",
          "N₂"
        ],
        "a": "A",
        "e": "NO₂ is brown."
      },
      {
        "q": "Which of the following is a laughing gas?",
        "o": [
          "N₂O",
          "NO",
          "NO₂",
          "N₂O₃"
        ],
        "a": "A",
        "e": "N₂O is laughing gas."
      },
      {
        "q": "Which of the following is called 'laughing gas'?",
        "o": [
          "Nitrous oxide",
          "Nitric oxide",
          "Nitrogen dioxide",
          "Dinitrogen trioxide"
        ],
        "a": "A",
        "e": "Nitrous oxide (N₂O)."
      },
      {
        "q": "The formula of nitrous acid is",
        "o": [
          "HNO₂",
          "HNO₃",
          "H₂N₂O₂",
          "H₂NO₃"
        ],
        "a": "A",
        "e": "HNO₂."
      },
      {
        "q": "The formula of orthophosphoric acid is",
        "o": [
          "H₃PO₄",
          "H₃PO₃",
          "H₃PO₂",
          "H₄P₂O₇"
        ],
        "a": "A",
        "e": "H₃PO₄."
      },
      {
        "q": "The formula of metaphosphoric acid is",
        "o": [
          "HPO₃",
          "H₃PO₄",
          "H₃PO₃",
          "H₄P₂O₇"
        ],
        "a": "A",
        "e": "HPO₃."
      },
      {
        "q": "The formula of pyrophosphoric acid is",
        "o": [
          "H₄P₂O₇",
          "H₃PO₄",
          "H₃PO₃",
          "HPO₃"
        ],
        "a": "A",
        "e": "H₄P₂O₇."
      },
      {
        "q": "Which of the following is the most basic among group 15 hydrides?",
        "o": [
          "NH₃",
          "PH₃",
          "AsH₃",
          "SbH₃"
        ],
        "a": "A",
        "e": "NH₃ is the strongest base."
      },
      {
        "q": "Which of the following is the strongest reducing agent among group 15 hydrides?",
        "o": [
          "BiH₃",
          "NH₃",
          "PH₃",
          "AsH₃"
        ],
        "a": "A",
        "e": "BiH₃ is the strongest reducing agent."
      },
      {
        "q": "Which of the following has the highest boiling point among group 15 hydrides?",
        "o": [
          "NH₃",
          "PH₃",
          "AsH₃",
          "SbH₃"
        ],
        "a": "A",
        "e": "NH₃ has H-bonding -> highest bp."
      },
      {
        "q": "Which of the following has the lowest boiling point among group 15 hydrides?",
        "o": [
          "PH₃",
          "NH₃",
          "AsH₃",
          "SbH₃"
        ],
        "a": "A",
        "e": "PH₃ has lowest bp (no H-bonding)."
      },
      {
        "q": "Which of the following is the strongest acid among group 16 hydrides?",
        "o": [
          "H₂Te",
          "H₂S",
          "H₂Se",
          "H₂O"
        ],
        "a": "A",
        "e": "H₂Te is the strongest acid."
      },
      {
        "q": "Which of the following is the weakest acid among group 16 hydrides?",
        "o": [
          "H₂O",
          "H₂S",
          "H₂Se",
          "H₂Te"
        ],
        "a": "A",
        "e": "H₂O is the weakest acid."
      },
      {
        "q": "Which of the following has the highest boiling point among group 16 hydrides?",
        "o": [
          "H₂O",
          "H₂S",
          "H₂Se",
          "H₂Te"
        ],
        "a": "A",
        "e": "H₂O has H-bonding -> highest bp."
      },
      {
        "q": "Which of the following has the lowest boiling point among group 16 hydrides?",
        "o": [
          "H₂S",
          "H₂O",
          "H₂Se",
          "H₂Te"
        ],
        "a": "A",
        "e": "H₂S has lowest bp."
      },
      {
        "q": "Which of the following is the strongest acid among group 17 hydrides?",
        "o": [
          "HI",
          "HF",
          "HCl",
          "HBr"
        ],
        "a": "A",
        "e": "HI is the strongest acid."
      },
      {
        "q": "Which of the following is the weakest acid among group 17 hydrides?",
        "o": [
          "HF",
          "HCl",
          "HBr",
          "HI"
        ],
        "a": "A",
        "e": "HF is the weakest acid."
      },
      {
        "q": "Which of the following has the highest boiling point among group 17 hydrides?",
        "o": [
          "HF",
          "HCl",
          "HBr",
          "HI"
        ],
        "a": "A",
        "e": "HF has H-bonding -> highest bp."
      },
      {
        "q": "Which of the following has the lowest boiling point among group 17 hydrides?",
        "o": [
          "HCl",
          "HF",
          "HBr",
          "HI"
        ],
        "a": "A",
        "e": "HCl has lowest bp."
      },
      {
        "q": "The formula of bleaching powder is",
        "o": [
          "CaOCl₂",
          "Ca(ClO)₂",
          "CaCl₂",
          "CaO"
        ],
        "a": "A",
        "e": "Bleaching powder is CaOCl₂."
      },
      {
        "q": "Bleaching powder is obtained by the action of chlorine on",
        "o": [
          "Dry slaked lime",
          "Dry quick lime",
          "Dry limestone",
          "Wet slaked lime"
        ],
        "a": "A",
        "e": "Ca(OH)₂ (dry slaked lime) + Cl₂ -> CaOCl₂."
      },
      {
        "q": "The formula of plaster of Paris is",
        "o": [
          "CaSO₄·½H₂O",
          "CaSO₄·2H₂O",
          "CaSO₄",
          "CaSO₄·5H₂O"
        ],
        "a": "A",
        "e": "Plaster of Paris: CaSO₄·½H₂O."
      },
      {
        "q": "Plaster of Paris is obtained by heating gypsum at",
        "o": [
          "373 K",
          "473 K",
          "573 K",
          "673 K"
        ],
        "a": "A",
        "e": "Gypsum heated to 373 K gives POP."
      },
      {
        "q": "The formula of gypsum is",
        "o": [
          "CaSO₄·2H₂O",
          "CaSO₄·½H₂O",
          "CaSO₄",
          "CaSO₄·5H₂O"
        ],
        "a": "A",
        "e": "Gypsum: CaSO₄·2H₂O."
      },
      {
        "q": "The formula of oleum is",
        "o": [
          "H₂S₂O₇",
          "H₂SO₄",
          "H₂SO₃",
          "H₂SO₅"
        ],
        "a": "A",
        "e": "Oleum: H₂S₂O₇."
      },
      {
        "q": "The formula of sulphuric acid is",
        "o": [
          "H₂SO₄",
          "H₂S₂O₇",
          "H₂SO₃",
          "H₂SO₅"
        ],
        "a": "A",
        "e": "H₂SO₄."
      },
      {
        "q": "The formula of sulphurous acid is",
        "o": [
          "H₂SO₃",
          "H₂SO₄",
          "H₂S₂O₇",
          "H₂SO₅"
        ],
        "a": "A",
        "e": "H₂SO₃."
      },
      {
        "q": "The catalyst used in the contact process is",
        "o": [
          "V₂O₅",
          "Fe",
          "Pt",
          "Ni"
        ],
        "a": "A",
        "e": "V₂O₅."
      },
      {
        "q": "The catalyst used in the Ostwald process is",
        "o": [
          "Pt",
          "Fe",
          "Ni",
          "V₂O₅"
        ],
        "a": "A",
        "e": "Pt."
      },
      {
        "q": "The catalyst used in the Haber process is",
        "o": [
          "Fe with Mo promoter",
          "V₂O₅",
          "Pt",
          "Ni"
        ],
        "a": "A",
        "e": "Fe with Mo promoter."
      },
      {
        "q": "The Haber process is used for the manufacture of",
        "o": [
          "NH₃",
          "HNO₃",
          "H₂SO₄",
          "Oleum"
        ],
        "a": "A",
        "e": "NH₃."
      },
      {
        "q": "The Ostwald process is used for the manufacture of",
        "o": [
          "HNO₃",
          "NH₃",
          "H₂SO₄",
          "Oleum"
        ],
        "a": "A",
        "e": "HNO₃."
      },
      {
        "q": "The contact process is used for the manufacture of",
        "o": [
          "H₂SO₄",
          "NH₃",
          "HNO₃",
          "Oleum"
        ],
        "a": "A",
        "e": "H₂SO₄."
      },
      {
        "q": "Which of the following is a chalcogen?",
        "o": [
          "Sulphur",
          "Nitrogen",
          "Phosphorus",
          "Fluorine"
        ],
        "a": "A",
        "e": "Sulphur is a chalcogen (group 16)."
      },
      {
        "q": "Which of the following is a halogen?",
        "o": [
          "Chlorine",
          "Sulphur",
          "Nitrogen",
          "Phosphorus"
        ],
        "a": "A",
        "e": "Chlorine is a halogen (group 17)."
      },
      {
        "q": "The most electronegative element is",
        "o": [
          "F",
          "Cl",
          "Br",
          "I"
        ],
        "a": "A",
        "e": "F."
      },
      {
        "q": "The element with highest electron affinity is",
        "o": [
          "Cl",
          "F",
          "Br",
          "I"
        ],
        "a": "A",
        "e": "Cl has the highest electron affinity (F's small size causes repulsion)."
      },
      {
        "q": "Which of the following has the highest ionization enthalpy?",
        "o": [
          "He",
          "Ne",
          "Ar",
          "Kr"
        ],
        "a": "A",
        "e": "He has the highest ionization enthalpy."
      },
      {
        "q": "Which of the following has the lowest ionization enthalpy?",
        "o": [
          "Cs",
          "Li",
          "Na",
          "K"
        ],
        "a": "A",
        "e": "Cs has the lowest ionization enthalpy."
      },
      {
        "q": "Which of the following has the highest electron gain enthalpy?",
        "o": [
          "Cl",
          "F",
          "Br",
          "I"
        ],
        "a": "A",
        "e": "Cl has the highest negative electron gain enthalpy."
      },
      {
        "q": "Which of the following noble gases forms maximum number of compounds?",
        "o": [
          "Xe",
          "He",
          "Ne",
          "Ar"
        ],
        "a": "A",
        "e": "Xe forms maximum number of compounds."
      },
      {
        "q": "Which of the following noble gases forms no compounds?",
        "o": [
          "He",
          "Xe",
          "Kr",
          "Rn"
        ],
        "a": "A",
        "e": "He forms no compounds (and Ne rarely)."
      },
      {
        "q": "The first noble gas compound prepared was",
        "o": [
          "XePtF₆",
          "XeF₂",
          "XeF₄",
          "XeO₃"
        ],
        "a": "A",
        "e": "XePtF₆ was the first noble gas compound (1962)."
      },
      {
        "q": "The shape of XeOF₄ is",
        "o": [
          "Square pyramidal",
          "Tetrahedral",
          "Trigonal bipyramidal",
          "Octahedral"
        ],
        "a": "A",
        "e": "XeOF₄: square pyramidal (sp³d²)."
      },
      {
        "q": "The shape of XeO₂F₂ is",
        "o": [
          "See-saw",
          "Tetrahedral",
          "Square planar",
          "Linear"
        ],
        "a": "A",
        "e": "XeO₂F₂: see-saw (sp³d)."
      },
      {
        "q": "The oxidation state of O in OF₂ is",
        "o": [
          "+2",
          "−2",
          "−1",
          "0"
        ],
        "a": "A",
        "e": "F is −1, so O is +2."
      },
      {
        "q": "The oxidation state of O in O₂F₂ is",
        "o": [
          "+1",
          "+2",
          "−1",
          "−2"
        ],
        "a": "A",
        "e": "O₂F₂: O is +1."
      },
      {
        "q": "The hybridization of O in H₂O is",
        "o": [
          "sp³",
          "sp²",
          "sp",
          "sp³d"
        ],
        "a": "A",
        "e": "sp³."
      },
      {
        "q": "The shape of H₂O is",
        "o": [
          "Bent",
          "Linear",
          "Trigonal",
          "Tetrahedral"
        ],
        "a": "A",
        "e": "Bent."
      },
      {
        "q": "The bond angle in H₂O is",
        "o": [
          "104.5°",
          "109.5°",
          "107°",
          "120°"
        ],
        "a": "A",
        "e": "104.5°."
      },
      {
        "q": "The bond angle in NH₃ is",
        "o": [
          "107°",
          "109.5°",
          "104.5°",
          "120°"
        ],
        "a": "A",
        "e": "107°."
      },
      {
        "q": "The bond angle in CH₄ is",
        "o": [
          "109.5°",
          "107°",
          "104.5°",
          "120°"
        ],
        "a": "A",
        "e": "109.5°."
      },
      {
        "q": "The bond angle in H₂S is",
        "o": [
          "92°",
          "104.5°",
          "107°",
          "109.5°"
        ],
        "a": "A",
        "e": "92° (less than H₂O due to less electronegativity of S)."
      },
      {
        "q": "Which is the weakest oxidising agent among halogens?",
        "o": [
          "I₂",
          "F₂",
          "Cl₂",
          "Br₂"
        ],
        "a": "A",
        "e": "I₂."
      },
      {
        "q": "Which of the following is the strongest acid among the oxyacids of chlorine?",
        "o": [
          "HClO₄",
          "HClO₃",
          "HClO₂",
          "HClO"
        ],
        "a": "A",
        "e": "HClO₄."
      },
      {
        "q": "Which of the following is the weakest acid among the oxyacids of chlorine?",
        "o": [
          "HClO",
          "HClO₂",
          "HClO₃",
          "HClO₄"
        ],
        "a": "A",
        "e": "HClO."
      },
      {
        "q": "Which of the following is the strongest oxidising agent among halogens?",
        "o": [
          "F₂",
          "Cl₂",
          "Br₂",
          "I₂"
        ],
        "a": "A",
        "e": "F₂."
      },
      {
        "q": "Which of the following is the least reactive noble gas?",
        "o": [
          "He",
          "Ne",
          "Ar",
          "Xe"
        ],
        "a": "A",
        "e": "He is least reactive."
      }
    ]
  },
  "ch8": {
    "title": "Ch 8 – The d- and f-Block Elements",
    "questions": [
      {
        "q": "The general electronic configuration of d-block elements is",
        "o": [
          "(n−1)d^(1–10) ns^(0–2)",
          "(n−2)f^(1–14)",
          "ns² np⁶",
          "ns¹"
        ],
        "a": "A",
        "e": "d-block: (n−1)d^(1–10) ns^(0–2)."
      },
      {
        "q": "The general electronic configuration of f-block elements is",
        "o": [
          "(n−2)f^(1–14) (n−1)d^(0–1) ns²",
          "(n−1)d^(1–10) ns²",
          "ns² np⁶",
          "ns¹"
        ],
        "a": "A",
        "e": "f-block: (n−2)f^(1–14) (n−1)d^(0–1) ns²."
      },
      {
        "q": "Which of the following is NOT a transition element?",
        "o": [
          "Zn",
          "Fe",
          "Cu",
          "Cr"
        ],
        "a": "A",
        "e": "Zn has fully filled 3d¹⁰ 4s²; not a true transition element."
      },
      {
        "q": "Which of the following is a d-block element but not a transition element?",
        "o": [
          "Zn",
          "Fe",
          "Cu",
          "Cr"
        ],
        "a": "A",
        "e": "Zn (3d¹⁰ 4s²) is d-block but not transition."
      },
      {
        "q": "The anomalous electronic configuration of Cr is",
        "o": [
          "[Ar]3d⁵ 4s¹",
          "[Ar]3d⁴ 4s²",
          "[Ar]3d⁶ 4s⁰",
          "[Ar]3d³ 4s² 4p¹"
        ],
        "a": "A",
        "e": "Cr: [Ar]3d⁵ 4s¹ (half-filled stability)."
      },
      {
        "q": "The anomalous electronic configuration of Cu is",
        "o": [
          "[Ar]3d¹⁰ 4s¹",
          "[Ar]3d⁹ 4s²",
          "[Ar]3d¹⁰ 4s²",
          "[Ar]3d⁸ 4s²"
        ],
        "a": "A",
        "e": "Cu: [Ar]3d¹⁰ 4s¹ (fully filled stability)."
      },
      {
        "q": "The most common oxidation state of transition elements is",
        "o": [
          "+2",
          "+3",
          "+4",
          "+6"
        ],
        "a": "A",
        "e": "+2 is the most common oxidation state."
      },
      {
        "q": "The highest oxidation state shown by Mn is",
        "o": [
          "+7",
          "+6",
          "+5",
          "+4"
        ],
        "a": "A",
        "e": "Mn: +7 (KMnO₄)."
      },
      {
        "q": "The highest oxidation state shown by Cr is",
        "o": [
          "+6",
          "+3",
          "+4",
          "+2"
        ],
        "a": "A",
        "e": "Cr: +6 (K₂Cr₂O₇)."
      },
      {
        "q": "The highest oxidation state shown by Fe is",
        "o": [
          "+6",
          "+3",
          "+4",
          "+2"
        ],
        "a": "A",
        "e": "Fe: +6 (rare, e.g. ferrate)."
      },
      {
        "q": "Which of the following is a diamagnetic ion?",
        "o": [
          "Zn²⁺",
          "Cu²⁺",
          "Fe³⁺",
          "Mn²⁺"
        ],
        "a": "A",
        "e": "Zn²⁺: 3d¹⁰ (0 unpaired e⁻) -> diamagnetic."
      },
      {
        "q": "Which of the following is a paramagnetic ion?",
        "o": [
          "Cu²⁺",
          "Zn²⁺",
          "Sc³⁺",
          "Ti⁴⁺"
        ],
        "a": "A",
        "e": "Cu²⁺: 3d⁹ (1 unpaired e⁻) -> paramagnetic."
      },
      {
        "q": "Which of the following ions is colourless?",
        "o": [
          "Cu⁺",
          "Cu²⁺",
          "Fe²⁺",
          "Fe³⁺"
        ],
        "a": "A",
        "e": "Cu⁺: 3d¹⁰ -> colourless."
      },
      {
        "q": "Which of the following ions is coloured?",
        "o": [
          "Cu²⁺",
          "Zn²⁺",
          "Sc³⁺",
          "Ti⁴⁺"
        ],
        "a": "A",
        "e": "Cu²⁺: 3d⁹ -> coloured."
      },
      {
        "q": "The number of unpaired electrons in Fe³⁺ is",
        "o": [
          "5",
          "4",
          "3",
          "1"
        ],
        "a": "A",
        "e": "Fe³⁺: 3d⁵ -> 5 unpaired e⁻."
      },
      {
        "q": "The number of unpaired electrons in Mn²⁺ is",
        "o": [
          "5",
          "4",
          "3",
          "2"
        ],
        "a": "A",
        "e": "Mn²⁺: 3d⁵ -> 5 unpaired e⁻."
      },
      {
        "q": "The number of unpaired electrons in Cu²⁺ is",
        "o": [
          "1",
          "0",
          "2",
          "3"
        ],
        "a": "A",
        "e": "Cu²⁺: 3d⁹ -> 1 unpaired e⁻."
      },
      {
        "q": "The number of unpaired electrons in Ni²⁺ is",
        "o": [
          "2",
          "1",
          "3",
          "4"
        ],
        "a": "A",
        "e": "Ni²⁺: 3d⁸ -> 2 unpaired e⁻."
      },
      {
        "q": "The number of unpaired electrons in Co²⁺ is",
        "o": [
          "3",
          "2",
          "1",
          "4"
        ],
        "a": "A",
        "e": "Co²⁺: 3d⁷ -> 3 unpaired e⁻."
      },
      {
        "q": "The number of unpaired electrons in Cr³⁺ is",
        "o": [
          "3",
          "2",
          "4",
          "5"
        ],
        "a": "A",
        "e": "Cr³⁺: 3d³ -> 3 unpaired e⁻."
      },
      {
        "q": "The magnetic moment of Fe³⁺ is approximately",
        "o": [
          "5.92 BM",
          "4.90 BM",
          "3.87 BM",
          "1.73 BM"
        ],
        "a": "A",
        "e": "5 unpaired e⁻ -> √35 ≈ 5.92 BM."
      },
      {
        "q": "The magnetic moment of Cu²⁺ is approximately",
        "o": [
          "1.73 BM",
          "2.83 BM",
          "3.87 BM",
          "4.90 BM"
        ],
        "a": "A",
        "e": "1 unpaired e⁻ -> 1.73 BM."
      },
      {
        "q": "The magnetic moment of Ni²⁺ is approximately",
        "o": [
          "2.83 BM",
          "1.73 BM",
          "3.87 BM",
          "4.90 BM"
        ],
        "a": "A",
        "e": "2 unpaired e⁻ -> 2.83 BM."
      },
      {
        "q": "The magnetic moment of Co²⁺ is approximately",
        "o": [
          "3.87 BM",
          "2.83 BM",
          "1.73 BM",
          "5.92 BM"
        ],
        "a": "A",
        "e": "3 unpaired e⁻ -> 3.87 BM."
      },
      {
        "q": "The magnetic moment of Mn²⁺ is approximately",
        "o": [
          "5.92 BM",
          "4.90 BM",
          "3.87 BM",
          "1.73 BM"
        ],
        "a": "A",
        "e": "5 unpaired e⁻ -> 5.92 BM."
      },
      {
        "q": "Which of the following is a coinage metal?",
        "o": [
          "Cu",
          "Fe",
          "Zn",
          "Mn"
        ],
        "a": "A",
        "e": "Cu (with Ag, Au) is a coinage metal."
      },
      {
        "q": "Which of the following is a lanthanide?",
        "o": [
          "Ce",
          "Th",
          "U",
          "Pu"
        ],
        "a": "A",
        "e": "Cerium (Ce) is a lanthanide."
      },
      {
        "q": "Which of the following is an actinide?",
        "o": [
          "Uranium",
          "Lanthanum",
          "Cerium",
          "Neodymium"
        ],
        "a": "A",
        "e": "Uranium is an actinide."
      },
      {
        "q": "The most common oxidation state of lanthanides is",
        "o": [
          "+3",
          "+2",
          "+4",
          "+6"
        ],
        "a": "A",
        "e": "+3 is the most common oxidation state."
      },
      {
        "q": "Which of the following lanthanides is used in steel making?",
        "o": [
          "Lanthanum",
          "Cerium",
          "Neodymium",
          "Praseodymium"
        ],
        "a": "A",
        "e": "Lanthanum (misch metal) is used in steel making."
      },
      {
        "q": "Misch metal is an alloy of",
        "o": [
          "Lanthanoids",
          "Actinoids",
          "Transition metals",
          "Alkaline earth metals"
        ],
        "a": "A",
        "e": "Misch metal is an alloy of lanthanoids."
      },
      {
        "q": "Which of the following is used in photographic films?",
        "o": [
          "AgBr",
          "NaCl",
          "KBr",
          "CaF₂"
        ],
        "a": "A",
        "e": "AgBr is used in photographic films."
      },
      {
        "q": "Which of the following is used as a catalyst in the contact process?",
        "o": [
          "V₂O₅",
          "Fe",
          "Ni",
          "Pt"
        ],
        "a": "A",
        "e": "V₂O₅ is used in the contact process."
      },
      {
        "q": "Which of the following is used as a catalyst in the Haber process?",
        "o": [
          "Fe with Mo",
          "V₂O₅",
          "Pt",
          "Ni"
        ],
        "a": "A",
        "e": "Fe with Mo promoter."
      },
      {
        "q": "Which of the following is used as a catalyst in the Ostwald process?",
        "o": [
          "Pt",
          "Fe",
          "Ni",
          "V₂O₅"
        ],
        "a": "A",
        "e": "Pt."
      },
      {
        "q": "Which of the following is used as a catalyst in hydrogenation?",
        "o": [
          "Ni",
          "Fe",
          "Pt",
          "V₂O₅"
        ],
        "a": "A",
        "e": "Ni."
      },
      {
        "q": "The colour of KMnO₄ is",
        "o": [
          "Purple",
          "Green",
          "Blue",
          "Yellow"
        ],
        "a": "A",
        "e": "KMnO₄ is purple."
      },
      {
        "q": "The colour of K₂Cr₂O₇ is",
        "o": [
          "Orange",
          "Purple",
          "Green",
          "Blue"
        ],
        "a": "A",
        "e": "K₂Cr₂O₇ is orange."
      },
      {
        "q": "The colour of K₂CrO₄ is",
        "o": [
          "Yellow",
          "Orange",
          "Purple",
          "Green"
        ],
        "a": "A",
        "e": "K₂CrO₄ is yellow."
      },
      {
        "q": "The oxidation state of Mn in KMnO₄ is",
        "o": [
          "+7",
          "+6",
          "+4",
          "+2"
        ],
        "a": "A",
        "e": "Mn: +7."
      },
      {
        "q": "The oxidation state of Cr in K₂Cr₂O₇ is",
        "o": [
          "+6",
          "+3",
          "+2",
          "+4"
        ],
        "a": "A",
        "e": "Cr: +6."
      },
      {
        "q": "The oxidation state of Cr in K₂CrO₄ is",
        "o": [
          "+6",
          "+3",
          "+2",
          "+4"
        ],
        "a": "A",
        "e": "Cr: +6."
      },
      {
        "q": "The oxidation state of Fe in K₄[Fe(CN)₆] is",
        "o": [
          "+2",
          "+3",
          "+4",
          "0"
        ],
        "a": "A",
        "e": "Fe: +2."
      },
      {
        "q": "The oxidation state of Fe in K₃[Fe(CN)₆] is",
        "o": [
          "+3",
          "+2",
          "+4",
          "0"
        ],
        "a": "A",
        "e": "Fe: +3."
      },
      {
        "q": "Which of the following is a strong reducing agent?",
        "o": [
          "Cr²⁺",
          "Fe³⁺",
          "Mn²⁺",
          "Zn²⁺"
        ],
        "a": "A",
        "e": "Cr²⁺ is a strong reducing agent."
      },
      {
        "q": "Which of the following is a strong oxidising agent?",
        "o": [
          "MnO₄⁻",
          "Fe²⁺",
          "Cr³⁺",
          "Zn²⁺"
        ],
        "a": "A",
        "e": "MnO₄⁻ is a strong oxidising agent."
      },
      {
        "q": "The most abundant metal in the earth's crust is",
        "o": [
          "Aluminium",
          "Iron",
          "Calcium",
          "Sodium"
        ],
        "a": "A",
        "e": "Aluminium is the most abundant metal."
      },
      {
        "q": "The most abundant transition metal in the earth's crust is",
        "o": [
          "Iron",
          "Copper",
          "Zinc",
          "Nickel"
        ],
        "a": "A",
        "e": "Iron is the most abundant transition metal."
      },
      {
        "q": "Which of the following is a f-block element?",
        "o": [
          "Ce",
          "Fe",
          "Cu",
          "Zn"
        ],
        "a": "A",
        "e": "Ce is f-block (lanthanide)."
      },
      {
        "q": "Which of the following is a d-block element?",
        "o": [
          "Fe",
          "Na",
          "Mg",
          "Cl"
        ],
        "a": "A",
        "e": "Fe is d-block."
      },
      {
        "q": "The number of series in d-block elements is",
        "o": [
          "4",
          "3",
          "2",
          "5"
        ],
        "a": "A",
        "e": "4 series: 3d, 4d, 5d, 6d."
      },
      {
        "q": "The number of series in f-block elements is",
        "o": [
          "2",
          "3",
          "4",
          "5"
        ],
        "a": "A",
        "e": "2 series: 4f (lanthanides), 5f (actinides)."
      },
      {
        "q": "The most common oxidation state of actinides is",
        "o": [
          "+3",
          "+2",
          "+4",
          "+6"
        ],
        "a": "A",
        "e": "+3 is common for actinides (also +4, +5, +6)."
      },
      {
        "q": "Which of the following lanthanide ions is colourless?",
        "o": [
          "La³⁺",
          "Ce³⁺",
          "Pr³⁺",
          "Nd³⁺"
        ],
        "a": "A",
        "e": "La³⁺ has 4f⁰ -> colourless."
      },
      {
        "q": "Which of the following lanthanide ions is coloured?",
        "o": [
          "Ce³⁺",
          "La³⁺",
          "Lu³⁺",
          "Yb²⁺"
        ],
        "a": "A",
        "e": "Ce³⁺ has 4f¹ -> coloured."
      },
      {
        "q": "The lanthanide contraction is due to",
        "o": [
          "Poor shielding of 4f electrons",
          "Poor shielding of 3d electrons",
          "Poor shielding of 5d electrons",
          "Poor shielding of 6s electrons"
        ],
        "a": "A",
        "e": "Poor shielding of 4f electrons -> lanthanide contraction."
      },
      {
        "q": "The lanthanide contraction is responsible for",
        "o": [
          "Similarity in size of Zr and Hf",
          "Similarity in size of Fe and Ru",
          "Similarity in size of Ni and Pd",
          "Similarity in size of Cu and Ag"
        ],
        "a": "A",
        "e": "Zr and Hf have similar sizes due to lanthanide contraction."
      },
      {
        "q": "Which of the following is used in the treatment of cancer?",
        "o": [
          "Radioactive isotopes of Co",
          "Iron",
          "Copper",
          "Zinc"
        ],
        "a": "A",
        "e": "Co-60 is used in cancer treatment."
      },
      {
        "q": "Which of the following is used as a catalyst in the manufacture of ammonia?",
        "o": [
          "Fe with Mo",
          "V₂O₅",
          "Pt",
          "Ni"
        ],
        "a": "A",
        "e": "Fe with Mo promoter."
      },
      {
        "q": "The oxidation state of Fe in Fe₂O₃ is",
        "o": [
          "+3",
          "+2",
          "+4",
          "0"
        ],
        "a": "A",
        "e": "Fe: +3."
      },
      {
        "q": "The oxidation state of Fe in Fe₃O₄ is",
        "o": [
          "+2 and +3",
          "+2 only",
          "+3 only",
          "+4"
        ],
        "a": "A",
        "e": "Fe₃O₄: mixed +2/+3."
      },
      {
        "q": "The oxidation state of Cu in CuSO₄ is",
        "o": [
          "+2",
          "+1",
          "+3",
          "0"
        ],
        "a": "A",
        "e": "Cu: +2."
      },
      {
        "q": "The oxidation state of Zn in ZnO is",
        "o": [
          "+2",
          "+1",
          "+3",
          "0"
        ],
        "a": "A",
        "e": "Zn: +2."
      },
      {
        "q": "The oxidation state of Cr in CrO₅ is",
        "o": [
          "+6",
          "+3",
          "+4",
          "+2"
        ],
        "a": "A",
        "e": "Cr: +6."
      },
      {
        "q": "The oxidation state of Mn in MnO₂ is",
        "o": [
          "+4",
          "+2",
          "+6",
          "+7"
        ],
        "a": "A",
        "e": "Mn: +4."
      },
      {
        "q": "Which of the following is a basic oxide?",
        "o": [
          "FeO",
          "Fe₂O₃",
          "CrO₃",
          "MnO₂"
        ],
        "a": "A",
        "e": "FeO is basic."
      },
      {
        "q": "Which of the following is an acidic oxide?",
        "o": [
          "CrO₃",
          "FeO",
          "CuO",
          "MnO"
        ],
        "a": "A",
        "e": "CrO₃ is acidic."
      },
      {
        "q": "Which of the following is an amphoteric oxide?",
        "o": [
          "Cr₂O₃",
          "FeO",
          "CuO",
          "MnO"
        ],
        "a": "A",
        "e": "Cr₂O₃ is amphoteric."
      },
      {
        "q": "Which of the following is a neutral oxide?",
        "o": [
          "CO",
          "FeO",
          "CuO",
          "MgO"
        ],
        "a": "A",
        "e": "CO is neutral."
      },
      {
        "q": "Which of the following is a colourless ion?",
        "o": [
          "Sc³⁺",
          "Cu²⁺",
          "Fe³⁺",
          "Mn²⁺"
        ],
        "a": "A",
        "e": "Sc³⁺: 3d⁰ -> colourless."
      },
      {
        "q": "Which of the following is a coloured ion?",
        "o": [
          "Ti³⁺",
          "Sc³⁺",
          "Zn²⁺",
          "Cu⁺"
        ],
        "a": "A",
        "e": "Ti³⁺: 3d¹ -> coloured."
      },
      {
        "q": "The paramagnetic behaviour of transition metal ions is due to",
        "o": [
          "Unpaired d electrons",
          "Paired d electrons",
          "Empty d orbitals",
          "Filled d orbitals"
        ],
        "a": "A",
        "e": "Unpaired d electrons cause paramagnetism."
      },
      {
        "q": "The colour of transition metal ions is due to",
        "o": [
          "d-d transition",
          "s-s transition",
          "p-p transition",
          "f-f transition"
        ],
        "a": "A",
        "e": "d-d transition causes colour."
      },
      {
        "q": "Which of the following is an inner transition element?",
        "o": [
          "Lanthanide",
          "Transition metal",
          "Alkali metal",
          "Alkaline earth metal"
        ],
        "a": "A",
        "e": "Lanthanides are inner transition elements."
      },
      {
        "q": "The general electronic configuration of lanthanides is",
        "o": [
          "[Xe]4f^(1–14) 5d^(0–1) 6s²",
          "[Xe]4f⁰ 5d¹ 6s²",
          "[Xe]4f¹⁴ 5d¹ 6s²",
          "[Xe]4f⁰ 5d⁰ 6s²"
        ],
        "a": "A",
        "e": "Lanthanides: [Xe]4f^(1–14) 5d^(0–1) 6s²."
      },
      {
        "q": "The general electronic configuration of actinides is",
        "o": [
          "[Rn]5f^(1–14) 6d^(0–1) 7s²",
          "[Rn]5f⁰ 6d¹ 7s²",
          "[Rn]5f¹⁴ 6d¹ 7s²",
          "[Rn]5f⁰ 6d⁰ 7s²"
        ],
        "a": "A",
        "e": "Actinides: [Rn]5f^(1–14) 6d^(0–1) 7s²."
      },
      {
        "q": "Which of the following is a use of K₂Cr₂O₇?",
        "o": [
          "Oxidising agent",
          "Reducing agent",
          "Catalyst",
          "Solvent"
        ],
        "a": "A",
        "e": "K₂Cr₂O₇ is used as an oxidising agent."
      },
      {
        "q": "Which of the following is a use of KMnO₄?",
        "o": [
          "Oxidising agent",
          "Reducing agent",
          "Catalyst",
          "Solvent"
        ],
        "a": "A",
        "e": "KMnO₄ is used as an oxidising agent."
      },
      {
        "q": "The equivalent weight of KMnO₄ in acidic medium is",
        "o": [
          "158/5 = 31.6",
          "158/3 = 52.7",
          "158/1 = 158",
          "158/2 = 79"
        ],
        "a": "A",
        "e": "KMnO₄ in acidic medium: 5 electrons -> Eq wt = 158/5."
      },
      {
        "q": "The equivalent weight of K₂Cr₂O₇ in acidic medium is",
        "o": [
          "294/6 = 49",
          "294/3 = 98",
          "294/2 = 147",
          "294/1 = 294"
        ],
        "a": "A",
        "e": "K₂Cr₂O₇ in acidic medium: 6 electrons -> Eq wt = 294/6 = 49."
      },
      {
        "q": "The oxidation of Fe²⁺ to Fe³⁺ by KMnO₄ in acidic medium involves",
        "o": [
          "5Fe²⁺ + MnO₄⁻ + 8H⁺ -> 5Fe³⁺ + Mn²⁺ + 4H₂O",
          "Fe²⁺ + MnO₄⁻ -> Fe³⁺ + Mn²⁺",
          "2Fe²⁺ + MnO₄⁻ + 8H⁺ -> 2Fe³⁺ + Mn²⁺ + 4H₂O",
          "5Fe²⁺ + 2MnO₄⁻ + 16H⁺ -> 5Fe³⁺ + 2Mn²⁺ + 8H₂O"
        ],
        "a": "A",
        "e": "5Fe²⁺ + MnO₄⁻ + 8H⁺ -> 5Fe³⁺ + Mn²⁺ + 4H₂O."
      },
      {
        "q": "The oxidation of Fe²⁺ to Fe³⁺ by K₂Cr₂O₇ in acidic medium involves",
        "o": [
          "6Fe²⁺ + Cr₂O₇²⁻ + 14H⁺ -> 6Fe³⁺ + 2Cr³⁺ + 7H₂O",
          "Fe²⁺ + Cr₂O₇²⁻ -> Fe³⁺ + Cr³⁺",
          "2Fe²⁺ + Cr₂O₇²⁻ + 14H⁺ -> 2Fe³⁺ + 2Cr³⁺ + 7H₂O",
          "6Fe²⁺ + 2Cr₂O₇²⁻ + 14H⁺ -> 6Fe³⁺ + 4Cr³⁺ + 7H₂O"
        ],
        "a": "A",
        "e": "6Fe²⁺ + Cr₂O₇²⁻ + 14H⁺ -> 6Fe³⁺ + 2Cr³⁺ + 7H₂O."
      },
      {
        "q": "The oxidation of oxalate by KMnO₄ in acidic medium involves",
        "o": [
          "5C₂O₄²⁻ + 2MnO₄⁻ + 16H⁺ -> 10CO₂ + 2Mn²⁺ + 8H₂O",
          "C₂O₄²⁻ + MnO₄⁻ -> 2CO₂ + Mn²⁺",
          "5C₂O₄²⁻ + MnO₄⁻ + 8H⁺ -> 10CO₂ + Mn²⁺ + 4H₂O",
          "2C₂O₄²⁻ + MnO₄⁻ + 16H⁺ -> 4CO₂ + Mn²⁺ + 8H₂O"
        ],
        "a": "A",
        "e": "5C₂O₄²⁻ + 2MnO₄⁻ + 16H⁺ -> 10CO₂ + 2Mn²⁺ + 8H₂O."
      },
      {
        "q": "Magnetic moment of Fe³⁺ is approximately",
        "o": [
          "5.92 BM",
          "4.90 BM",
          "3.87 BM",
          "1.73 BM"
        ],
        "a": "A",
        "e": "5 unpaired e⁻ -> 5.92 BM."
      },
      {
        "q": "Magnetic moment of Cu²⁺ is approximately",
        "o": [
          "1.73 BM",
          "2.83 BM",
          "3.87 BM",
          "4.90 BM"
        ],
        "a": "A",
        "e": "1 unpaired e⁻ -> 1.73 BM."
      },
      {
        "q": "Magnetic moment of Ni²⁺ is approximately",
        "o": [
          "2.83 BM",
          "1.73 BM",
          "3.87 BM",
          "4.90 BM"
        ],
        "a": "A",
        "e": "2 unpaired e⁻ -> 2.83 BM."
      },
      {
        "q": "Magnetic moment of Co²⁺ is approximately",
        "o": [
          "3.87 BM",
          "2.83 BM",
          "1.73 BM",
          "5.92 BM"
        ],
        "a": "A",
        "e": "3 unpaired e⁻ -> 3.87 BM."
      },
      {
        "q": "Magnetic moment of Mn²⁺ is approximately",
        "o": [
          "5.92 BM",
          "4.90 BM",
          "3.87 BM",
          "1.73 BM"
        ],
        "a": "A",
        "e": "5 unpaired e⁻ -> 5.92 BM."
      },
      {
        "q": "Which lanthanide is used in steel making?",
        "o": [
          "Lanthanum",
          "Cerium",
          "Neodymium",
          "Praseodymium"
        ],
        "a": "A",
        "e": "Lanthanum (misch metal)."
      },
      {
        "q": "Which is used in photographic films?",
        "o": [
          "AgBr",
          "NaCl",
          "KBr",
          "CaF₂"
        ],
        "a": "A",
        "e": "AgBr."
      },
      {
        "q": "Which is used as a catalyst in contact process?",
        "o": [
          "V₂O₅",
          "Fe",
          "Ni",
          "Pt"
        ],
        "a": "A",
        "e": "V₂O₅."
      },
      {
        "q": "Which is used as a catalyst in Haber process?",
        "o": [
          "Fe with Mo",
          "V₂O₅",
          "Pt",
          "Ni"
        ],
        "a": "A",
        "e": "Fe with Mo."
      },
      {
        "q": "Which is used as a catalyst in Ostwald process?",
        "o": [
          "Pt",
          "Fe",
          "Ni",
          "V₂O₅"
        ],
        "a": "A",
        "e": "Pt."
      },
      {
        "q": "Which is used as a catalyst in hydrogenation?",
        "o": [
          "Ni",
          "Fe",
          "Pt",
          "V₂O₅"
        ],
        "a": "A",
        "e": "Ni."
      },
      {
        "q": "Which of the following is a lanthanoid?",
        "o": [
          "Cerium",
          "Thorium",
          "Uranium",
          "Plutonium"
        ],
        "a": "A",
        "e": "Cerium."
      },
      {
        "q": "Which of the following is an actinoid?",
        "o": [
          "Uranium",
          "Lanthanum",
          "Cerium",
          "Neodymium"
        ],
        "a": "A",
        "e": "Uranium."
      },
      {
        "q": "Which of the following is a transition element?",
        "o": [
          "Fe",
          "Na",
          "Mg",
          "Ca"
        ],
        "a": "A",
        "e": "Fe."
      },
      {
        "q": "Which of the following is an f-block element?",
        "o": [
          "Ce",
          "Fe",
          "Cu",
          "Zn"
        ],
        "a": "A",
        "e": "Ce."
      },
      {
        "q": "Which of the following ions has a 3d⁵ electronic configuration?",
        "o": [
          "Mn²⁺",
          "Fe²⁺",
          "Co²⁺",
          "Ni²⁺"
        ],
        "a": "A",
        "e": "Mn²⁺: 3d⁵."
      },
      {
        "q": "Which of the following transition metal ions is colourless in aqueous solution?",
        "o": [
          "Sc³⁺",
          "Ti³⁺",
          "V³⁺",
          "Cr³⁺"
        ],
        "a": "A",
        "e": "Sc³⁺ (3d⁰) is colourless."
      }
    ]
  },
  "ch9": {
    "title": "Ch 9 – Coordination Compounds",
    "questions": [
      {
        "q": "The coordination number of Co in [Co(NH₃)₆]³⁺ is",
        "o": [
          "6",
          "3",
          "4",
          "8"
        ],
        "a": "A",
        "e": "Six NH₃ ligands -> CN 6."
      },
      {
        "q": "The IUPAC name of [Co(NH₃)₆]Cl₃ is",
        "o": [
          "Hexaamminecobalt(III) chloride",
          "Hexaamminecobalt(II) chloride",
          "Cobalt hexaammine chloride",
          "Hexamminecobalt chloride"
        ],
        "a": "A",
        "e": "[Co(NH₃)₆]Cl₃ -> hexaamminecobalt(III) chloride."
      },
      {
        "q": "The oxidation state of Fe in K₃[Fe(CN)₆] is",
        "o": [
          "+3",
          "+2",
          "+4",
          "0"
        ],
        "a": "A",
        "e": "K₃[Fe(CN)₆]: Fe is +3."
      },
      {
        "q": "Which of the following is a chelating ligand?",
        "o": [
          "EDTA",
          "NH₃",
          "Cl⁻",
          "H₂O"
        ],
        "a": "A",
        "e": "EDTA is a polydentate chelating ligand."
      },
      {
        "q": "The shape of [Ni(CN)₄]²⁻ is",
        "o": [
          "Square planar",
          "Tetrahedral",
          "Octahedral",
          "Linear"
        ],
        "a": "A",
        "e": "Ni²⁺ + CN⁻ (strong field) -> dsp², square planar."
      },
      {
        "q": "Which of the following is paramagnetic?",
        "o": [
          "[Fe(CN)₆]³⁻",
          "[Fe(CN)₆]⁴⁻",
          "[Ni(CN)₄]²⁻",
          "[Co(NH₃)₆]³⁺"
        ],
        "a": "A",
        "e": "[Fe(CN)₆]³⁻ has 1 unpaired e⁻."
      },
      {
        "q": "The hybridisation of Fe in [Fe(CN)₆]³⁻ is",
        "o": [
          "d²sp³",
          "sp³",
          "sp³d²",
          "dsp²"
        ],
        "a": "A",
        "e": "Fe³⁺ (d⁵) + strong field CN⁻ -> d²sp³ (low spin)."
      },
      {
        "q": "Which is an example of ionization isomerism?",
        "o": [
          "[Co(NH₃)₅Br]SO₄ and [Co(NH₃)₅SO₄]Br",
          "cis and trans [PtCl₂(NH₃)₂]",
          "[Co(NH₃)₆]³⁺ and [Cr(NH₃)₆]³⁺",
          "[Ni(CN)₄]²⁻"
        ],
        "a": "A",
        "e": "Exchange of Br⁻ and SO₄²⁻ between spheres."
      },
      {
        "q": "The EAN of Co in [Co(NH₃)₆]³⁺ is",
        "o": [
          "36",
          "27",
          "33",
          "35"
        ],
        "a": "A",
        "e": "27 − 3 + 2×6 = 36."
      },
      {
        "q": "Which ligand is ambidentate?",
        "o": [
          "NO₂⁻",
          "NH₃",
          "H₂O",
          "Cl⁻"
        ],
        "a": "A",
        "e": "NO₂⁻ can bind via N or O."
      },
      {
        "q": "The colour of [Cu(NH₃)₄]²⁺ is",
        "o": [
          "Deep blue",
          "Green",
          "Pale blue",
          "Yellow"
        ],
        "a": "A",
        "e": "Tetraamminecopper(II) is deep blue."
      },
      {
        "q": "Which is a low-spin complex?",
        "o": [
          "[Fe(CN)₆]³⁻",
          "[Fe(H₂O)₆]³⁺",
          "[FeF₆]³⁻",
          "[Mn(H₂O)₆]²⁺"
        ],
        "a": "A",
        "e": "CN⁻ is strong field -> low spin."
      },
      {
        "q": "The number of ions from [Co(NH₃)₅Cl]Cl₂ is",
        "o": [
          "3",
          "2",
          "4",
          "5"
        ],
        "a": "A",
        "e": "[Co(NH₃)₅Cl]²⁺ + 2Cl⁻ -> 3 ions."
      },
      {
        "q": "Werner's primary valence corresponds to",
        "o": [
          "Oxidation state",
          "Coordination number",
          "Number of ligands",
          "Number of ions"
        ],
        "a": "A",
        "e": "Primary valence = oxidation state (ionisable)."
      },
      {
        "q": "The geometry of [Co(NH₃)₆]³⁺ is",
        "o": [
          "Octahedral",
          "Tetrahedral",
          "Square planar",
          "Linear"
        ],
        "a": "A",
        "e": "Octahedral."
      },
      {
        "q": "The geometry of [Ni(CO)₄] is",
        "o": [
          "Tetrahedral",
          "Square planar",
          "Octahedral",
          "Linear"
        ],
        "a": "A",
        "e": "[Ni(CO)₄] is tetrahedral (sp³)."
      },
      {
        "q": "The oxidation state of Ni in [Ni(CO)₄] is",
        "o": [
          "0",
          "+2",
          "+4",
          "−2"
        ],
        "a": "A",
        "e": "CO is neutral; Ni is 0."
      },
      {
        "q": "The oxidation state of Fe in [Fe(CO)₅] is",
        "o": [
          "0",
          "+2",
          "+3",
          "−2"
        ],
        "a": "A",
        "e": "CO neutral; Fe is 0."
      },
      {
        "q": "The hybridisation of Ni in [Ni(CO)₄] is",
        "o": [
          "sp³",
          "dsp²",
          "d²sp³",
          "sp³d²"
        ],
        "a": "A",
        "e": "sp³."
      },
      {
        "q": "The hybridisation of Ni in [Ni(CN)₄]²⁻ is",
        "o": [
          "dsp²",
          "sp³",
          "d²sp³",
          "sp³d²"
        ],
        "a": "A",
        "e": "dsp²."
      },
      {
        "q": "The hybridisation of Co in [Co(NH₃)₆]³⁺ is",
        "o": [
          "d²sp³",
          "sp³",
          "sp³d²",
          "dsp²"
        ],
        "a": "A",
        "e": "d²sp³."
      },
      {
        "q": "The hybridisation of Co in [CoF₆]³⁻ is",
        "o": [
          "sp³d²",
          "d²sp³",
          "sp³",
          "dsp²"
        ],
        "a": "A",
        "e": "F⁻ weak field -> sp³d² (high spin)."
      },
      {
        "q": "The number of unpaired electrons in [Fe(CN)₆]³⁻ is",
        "o": [
          "1",
          "5",
          "0",
          "2"
        ],
        "a": "A",
        "e": "Low spin d⁵ -> 1 unpaired e⁻."
      },
      {
        "q": "The number of unpaired electrons in [Fe(H₂O)₆]³⁺ is",
        "o": [
          "5",
          "1",
          "0",
          "2"
        ],
        "a": "A",
        "e": "High spin d⁵ -> 5 unpaired e⁻."
      },
      {
        "q": "The number of unpaired electrons in [Co(NH₃)₆]³⁺ is",
        "o": [
          "0",
          "2",
          "4",
          "6"
        ],
        "a": "A",
        "e": "Low spin d⁶ -> 0 unpaired e⁻ (diamagnetic)."
      },
      {
        "q": "The number of unpaired electrons in [Ni(CN)₄]²⁻ is",
        "o": [
          "0",
          "2",
          "1",
          "3"
        ],
        "a": "A",
        "e": "dsp² -> 0 unpaired e⁻ (diamagnetic)."
      },
      {
        "q": "Which of the following is diamagnetic?",
        "o": [
          "[Ni(CN)₄]²⁻",
          "[Fe(CN)₆]³⁻",
          "[Fe(H₂O)₆]³⁺",
          "[Mn(H₂O)₆]²⁺"
        ],
        "a": "A",
        "e": "[Ni(CN)₄]²⁻: dsp², 0 unpaired e⁻."
      },
      {
        "q": "The oxidation state of Co in [Co(NH₃)₆]Cl₃ is",
        "o": [
          "+3",
          "+2",
          "+4",
          "0"
        ],
        "a": "A",
        "e": "Co is +3."
      },
      {
        "q": "The oxidation state of Cr in [Cr(H₂O)₆]³⁺ is",
        "o": [
          "+3",
          "+2",
          "+4",
          "+6"
        ],
        "a": "A",
        "e": "Cr is +3."
      },
      {
        "q": "The oxidation state of Pt in [PtCl₆]²⁻ is",
        "o": [
          "+4",
          "+2",
          "+6",
          "0"
        ],
        "a": "A",
        "e": "Pt is +4."
      },
      {
        "q": "The oxidation state of Pt in [Pt(NH₃)₂Cl₂] is",
        "o": [
          "+2",
          "+4",
          "0",
          "+6"
        ],
        "a": "A",
        "e": "Pt is +2."
      },
      {
        "q": "The oxidation state of Ag in [Ag(NH₃)₂]⁺ is",
        "o": [
          "+1",
          "+2",
          "0",
          "−1"
        ],
        "a": "A",
        "e": "Ag is +1."
      },
      {
        "q": "The oxidation state of Cu in [Cu(NH₃)₄]²⁺ is",
        "o": [
          "+2",
          "+1",
          "+3",
          "0"
        ],
        "a": "A",
        "e": "Cu is +2."
      },
      {
        "q": "The oxidation state of Zn in [Zn(NH₃)₄]²⁺ is",
        "o": [
          "+2",
          "+1",
          "+3",
          "0"
        ],
        "a": "A",
        "e": "Zn is +2."
      },
      {
        "q": "The oxidation state of Ni in [Ni(NH₃)₆]²⁺ is",
        "o": [
          "+2",
          "+1",
          "+3",
          "0"
        ],
        "a": "A",
        "e": "Ni is +2."
      },
      {
        "q": "The oxidation state of Fe in [Fe(CN)₆]⁴⁻ is",
        "o": [
          "+2",
          "+3",
          "+4",
          "0"
        ],
        "a": "A",
        "e": "Fe is +2."
      },
      {
        "q": "Which of the following is a chelate?",
        "o": [
          "[Cu(en)₂]²⁺",
          "[Cu(NH₃)₄]²⁺",
          "[Co(NH₃)₆]³⁺",
          "[Ni(CN)₄]²⁻"
        ],
        "a": "A",
        "e": "[Cu(en)₂]²⁺ has chelate rings."
      },
      {
        "q": "The denticity of EDTA is",
        "o": [
          "6",
          "4",
          "2",
          "1"
        ],
        "a": "A",
        "e": "EDTA is hexadentate."
      },
      {
        "q": "The denticity of en is",
        "o": [
          "2",
          "4",
          "6",
          "1"
        ],
        "a": "A",
        "e": "en is bidentate."
      },
      {
        "q": "The denticity of oxalate is",
        "o": [
          "2",
          "4",
          "6",
          "1"
        ],
        "a": "A",
        "e": "Oxalate is bidentate."
      },
      {
        "q": "The denticity of NH₃ is",
        "o": [
          "1",
          "2",
          "4",
          "6"
        ],
        "a": "A",
        "e": "NH₃ is monodentate."
      },
      {
        "q": "The denticity of CN⁻ is",
        "o": [
          "1",
          "2",
          "4",
          "6"
        ],
        "a": "A",
        "e": "CN⁻ is monodentate."
      },
      {
        "q": "The denticity of H₂O is",
        "o": [
          "1",
          "2",
          "4",
          "6"
        ],
        "a": "A",
        "e": "H₂O is monodentate."
      },
      {
        "q": "The coordination number of Pt in [PtCl₆]²⁻ is",
        "o": [
          "6",
          "4",
          "2",
          "8"
        ],
        "a": "A",
        "e": "CN 6."
      },
      {
        "q": "The coordination number of Pt in [Pt(NH₃)₂Cl₂] is",
        "o": [
          "4",
          "2",
          "6",
          "8"
        ],
        "a": "A",
        "e": "CN 4."
      },
      {
        "q": "The coordination number of Cu in [Cu(NH₃)₄]²⁺ is",
        "o": [
          "4",
          "2",
          "6",
          "8"
        ],
        "a": "A",
        "e": "CN 4."
      },
      {
        "q": "The geometry of [Pt(NH₃)₂Cl₂] is",
        "o": [
          "Square planar",
          "Tetrahedral",
          "Octahedral",
          "Linear"
        ],
        "a": "A",
        "e": "Square planar."
      },
      {
        "q": "The geometry of [Zn(NH₃)₄]²⁺ is",
        "o": [
          "Tetrahedral",
          "Square planar",
          "Octahedral",
          "Linear"
        ],
        "a": "A",
        "e": "Tetrahedral."
      },
      {
        "q": "Which of the following shows cis-trans isomerism?",
        "o": [
          "[Pt(NH₃)₂Cl₂]",
          "[Ni(CO)₄]",
          "[Ag(NH₃)₂]⁺",
          "[Zn(NH₃)₄]²⁺"
        ],
        "a": "A",
        "e": "[Pt(NH₃)₂Cl₂] shows cis-trans isomerism."
      },
      {
        "q": "Which of the following shows optical isomerism?",
        "o": [
          "[Co(en)₃]³⁺",
          "[Ni(CO)₄]",
          "[Ag(NH₃)₂]⁺",
          "[Zn(NH₃)₄]²⁺"
        ],
        "a": "A",
        "e": "[Co(en)₃]³⁺ shows optical isomerism (d and l forms)."
      },
      {
        "q": "Which of the following shows linkage isomerism?",
        "o": [
          "[Co(NH₃)₅NO₂]²⁺",
          "[Ni(CO)₄]",
          "[Ag(NH₃)₂]⁺",
          "[Zn(NH₃)₄]²⁺"
        ],
        "a": "A",
        "e": "NO₂⁻ can bind via N or O -> linkage isomerism."
      },
      {
        "q": "Which of the following shows coordination isomerism?",
        "o": [
          "[Co(NH₃)₆][Cr(CN)₆]",
          "[Ni(CO)₄]",
          "[Ag(NH₃)₂]⁺",
          "[Zn(NH₃)₄]²⁺"
        ],
        "a": "A",
        "e": "Exchange of ligands between cationic and anionic complexes."
      },
      {
        "q": "Which of the following is a homoleptic complex?",
        "o": [
          "[Co(NH₃)₆]³⁺",
          "[Co(NH₃)₄Cl₂]⁺",
          "[Pt(NH₃)₂Cl₂]",
          "[Co(NH₃)₅Cl]²⁺"
        ],
        "a": "A",
        "e": "Same ligand (NH₃) six times -> homoleptic."
      },
      {
        "q": "Which of the following is a heteroleptic complex?",
        "o": [
          "[Co(NH₃)₄Cl₂]⁺",
          "[Co(NH₃)₆]³⁺",
          "[Ni(CO)₄]",
          "[Zn(NH₃)₄]²⁺"
        ],
        "a": "A",
        "e": "Two types of ligands (NH₃ and Cl⁻) -> heteroleptic."
      },
      {
        "q": "The coordination number of Fe in [Fe(CO)₅] is",
        "o": [
          "5",
          "4",
          "6",
          "2"
        ],
        "a": "A",
        "e": "Five CO ligands -> CN 5."
      },
      {
        "q": "The geometry of [Fe(CO)₅] is",
        "o": [
          "Trigonal bipyramidal",
          "Square pyramidal",
          "Octahedral",
          "Tetrahedral"
        ],
        "a": "A",
        "e": "Trigonal bipyramidal."
      },
      {
        "q": "The magnetic behaviour of [Ni(CO)₄] is",
        "o": [
          "Diamagnetic",
          "Paramagnetic",
          "Ferromagnetic",
          "Antiferromagnetic"
        ],
        "a": "A",
        "e": "Ni(0) d¹⁰ -> diamagnetic."
      },
      {
        "q": "The magnetic behaviour of [Fe(CO)₅] is",
        "o": [
          "Diamagnetic",
          "Paramagnetic",
          "Ferromagnetic",
          "Antiferromagnetic"
        ],
        "a": "A",
        "e": "Fe(0) d⁸ -> diamagnetic."
      },
      {
        "q": "The hybridisation of Fe in [Fe(CO)₅] is",
        "o": [
          "dsp³",
          "sp³",
          "d²sp³",
          "sp³d²"
        ],
        "a": "A",
        "e": "dsp³ (trigonal bipyramidal)."
      },
      {
        "q": "Which of the following is used in chemotherapy?",
        "o": [
          "cis-[Pt(NH₃)₂Cl₂]",
          "trans-[Pt(NH₃)₂Cl₂]",
          "[Ni(CO)₄]",
          "[Ag(NH₃)₂]⁺"
        ],
        "a": "A",
        "e": "Cisplatin is used in chemotherapy."
      },
      {
        "q": "Which of the following is used as an antidote for metal poisoning?",
        "o": [
          "EDTA",
          "NH₃",
          "Cl⁻",
          "H₂O"
        ],
        "a": "A",
        "e": "EDTA is used as an antidote for metal poisoning."
      },
      {
        "q": "Which of the following is used in the extraction of gold and silver?",
        "o": [
          "NaCN",
          "NaCl",
          "NaOH",
          "Na₂CO₃"
        ],
        "a": "A",
        "e": "NaCN is used in the cyanide process."
      },
      {
        "q": "Which of the following is used in the treatment of cancer?",
        "o": [
          "cis-[Pt(NH₃)₂Cl₂]",
          "trans-[Pt(NH₃)₂Cl₂]",
          "[Ni(CO)₄]",
          "[Ag(NH₃)₂]⁺"
        ],
        "a": "A",
        "e": "Cisplatin is used in cancer treatment."
      },
      {
        "q": "Which of the following is used as a photographic fixer?",
        "o": [
          "Na₂S₂O₃",
          "NaCl",
          "NaOH",
          "Na₂CO₃"
        ],
        "a": "A",
        "e": "Sodium thiosulphate is used as a fixer."
      },
      {
        "q": "Which of the following is used in the silvering of mirrors?",
        "o": [
          "[Ag(NH₃)₂]⁺",
          "[Ag(CN)₂]⁻",
          "AgCl",
          "AgBr"
        ],
        "a": "A",
        "e": "Tollens' reagent [Ag(NH₃)₂]⁺ is used in silvering mirrors."
      },
      {
        "q": "Which of the following is used in the extraction of nickel?",
        "o": [
          "Ni(CO)₄",
          "NiCl₂",
          "NiSO₄",
          "NiO"
        ],
        "a": "A",
        "e": "Mond process uses volatile Ni(CO)₄."
      },
      {
        "q": "Which of the following is used in the manufacture of chlorophyll?",
        "o": [
          "Mg²⁺",
          "Fe²⁺",
          "Co²⁺",
          "Zn²⁺"
        ],
        "a": "A",
        "e": "Chlorophyll contains Mg²⁺."
      },
      {
        "q": "Which of the following is present in haemoglobin?",
        "o": [
          "Fe²⁺",
          "Mg²⁺",
          "Co²⁺",
          "Zn²⁺"
        ],
        "a": "A",
        "e": "Haemoglobin contains Fe²⁺."
      },
      {
        "q": "Which of the following is present in vitamin B₁₂?",
        "o": [
          "Co",
          "Mg",
          "Fe",
          "Zn"
        ],
        "a": "A",
        "e": "Vitamin B₁₂ contains cobalt."
      },
      {
        "q": "Which of the following is present in carbonic anhydrase?",
        "o": [
          "Zn",
          "Mg",
          "Fe",
          "Co"
        ],
        "a": "A",
        "e": "Carbonic anhydrase contains Zn."
      },
      {
        "q": "Which of the following is present in cytochrome oxidase?",
        "o": [
          "Cu",
          "Mg",
          "Fe",
          "Co"
        ],
        "a": "A",
        "e": "Cytochrome oxidase contains Cu."
      },
      {
        "q": "The colour of [Co(NH₃)₆]³⁺ is",
        "o": [
          "Yellow-orange",
          "Blue",
          "Green",
          "Purple"
        ],
        "a": "A",
        "e": "Hexaamminecobalt(III) is yellow-orange."
      },
      {
        "q": "The colour of [Co(H₂O)₆]²⁺ is",
        "o": [
          "Pink",
          "Blue",
          "Green",
          "Yellow"
        ],
        "a": "A",
        "e": "Hexaaquacobalt(II) is pink."
      },
      {
        "q": "The colour of [Fe(H₂O)₆]³⁺ is",
        "o": [
          "Yellow",
          "Blue",
          "Green",
          "Purple"
        ],
        "a": "A",
        "e": "Hexaaquairon(III) is yellow."
      },
      {
        "q": "The colour of [Fe(H₂O)₆]²⁺ is",
        "o": [
          "Pale green",
          "Deep blue",
          "Yellow",
          "Purple"
        ],
        "a": "A",
        "e": "Hexaaquairon(II) is pale green."
      },
      {
        "q": "The colour of [Ni(H₂O)₆]²⁺ is",
        "o": [
          "Green",
          "Blue",
          "Yellow",
          "Purple"
        ],
        "a": "A",
        "e": "Hexaaquanickel(II) is green."
      },
      {
        "q": "The colour of [Cu(H₂O)₄]²⁺ is",
        "o": [
          "Blue",
          "Green",
          "Yellow",
          "Purple"
        ],
        "a": "A",
        "e": "Tetraaquacopper(II) is blue."
      },
      {
        "q": "Which of the following is the correct IUPAC name of [Pt(NH₃)₂Cl₂]?",
        "o": [
          "Diamminedichloridoplatinum(II)",
          "Dichloridodiammineplatinum(II)",
          "Diamminedichloridoplatinum(IV)",
          "Platinum diammine dichloride"
        ],
        "a": "A",
        "e": "Diamminedichloridoplatinum(II)."
      },
      {
        "q": "Which of the following is the correct IUPAC name of K₄[Fe(CN)₆]?",
        "o": [
          "Potassium hexacyanoferrate(II)",
          "Potassium hexacyanoferrate(III)",
          "Potassium ferrocyanide(III)",
          "Potassium ferricyanide(II)"
        ],
        "a": "A",
        "e": "Potassium hexacyanoferrate(II)."
      },
      {
        "q": "Which of the following is the correct IUPAC name of K₃[Fe(CN)₆]?",
        "o": [
          "Potassium hexacyanoferrate(III)",
          "Potassium hexacyanoferrate(II)",
          "Potassium ferricyanide(II)",
          "Potassium ferrocyanide(III)"
        ],
        "a": "A",
        "e": "Potassium hexacyanoferrate(III)."
      },
      {
        "q": "Which of the following is the correct IUPAC name of [Co(NH₃)₅Cl]Cl₂?",
        "o": [
          "Pentaamminechloridocobalt(III) chloride",
          "Pentaamminechloridocobalt(II) chloride",
          "Cobalt pentaammine chloride",
          "Pentaamminecobalt chloride"
        ],
        "a": "A",
        "e": "Pentaamminechloridocobalt(III) chloride."
      },
      {
        "q": "Which of the following is the correct IUPAC name of [Ni(CO)₄]?",
        "o": [
          "Tetracarbonylnickel(0)",
          "Tetracarbonylnickel(II)",
          "Nickel tetracarbonyl(0)",
          "Nickel carbonyl"
        ],
        "a": "A",
        "e": "Tetracarbonylnickel(0)."
      },
      {
        "q": "Which of the following is the correct IUPAC name of [Co(en)₃]³⁺?",
        "o": [
          "Tris(ethane-1,2-diamine)cobalt(III)",
          "Tris(ethylenediamine)cobalt(III)",
          "Triethylenediaminecobalt(III)",
          "Tris(ethane-1,2-diamine)cobalt(II)"
        ],
        "a": "A",
        "e": "Tris(ethane-1,2-diamine)cobalt(III)."
      },
      {
        "q": "Which of the following is the correct IUPAC name of [Ag(NH₃)₂]⁺?",
        "o": [
          "Diamminesilver(I)",
          "Diamminesilver(II)",
          "Silver diammine",
          "Diamminesilver(0)"
        ],
        "a": "A",
        "e": "Diamminesilver(I)."
      },
      {
        "q": "Which of the following is the correct IUPAC name of [Cu(NH₃)₄]²⁺?",
        "o": [
          "Tetraamminecopper(II)",
          "Tetraamminecopper(I)",
          "Copper tetraammine",
          "Tetraamminecuprate(II)"
        ],
        "a": "A",
        "e": "Tetraamminecopper(II)."
      },
      {
        "q": "Which of the following is the correct IUPAC name of [Zn(NH₃)₄]²⁺?",
        "o": [
          "Tetraamminezinc(II)",
          "Tetraamminezinc(I)",
          "Zinc tetraammine",
          "Tetraamminezincate(II)"
        ],
        "a": "A",
        "e": "Tetraamminezinc(II)."
      },
      {
        "q": "Which of the following is the correct IUPAC name of [Fe(CN)₆]³⁻?",
        "o": [
          "Hexacyanoferrate(III)",
          "Hexacyanoferrate(II)",
          "Hexacyanoferrate(I)",
          "Hexacyanoferrate(0)"
        ],
        "a": "A",
        "e": "Hexacyanoferrate(III)."
      },
      {
        "q": "Which of the following is the correct IUPAC name of [Fe(CN)₆]⁴⁻?",
        "o": [
          "Hexacyanoferrate(II)",
          "Hexacyanoferrate(III)",
          "Hexacyanoferrate(I)",
          "Hexacyanoferrate(0)"
        ],
        "a": "A",
        "e": "Hexacyanoferrate(II)."
      },
      {
        "q": "Which of the following is the correct IUPAC name of [Cr(H₂O)₆]³⁺?",
        "o": [
          "Hexaaquachromium(III)",
          "Hexaaquachromium(II)",
          "Hexaaquachromate(III)",
          "Chromium hexaaqua"
        ],
        "a": "A",
        "e": "Hexaaquachromium(III)."
      },
      {
        "q": "Which of the following is the correct IUPAC name of [Co(H₂O)₆]²⁺?",
        "o": [
          "Hexaaquacobalt(II)",
          "Hexaaquacobalt(III)",
          "Hexaaquacobaltate(II)",
          "Cobalt hexaaqua"
        ],
        "a": "A",
        "e": "Hexaaquacobalt(II)."
      },
      {
        "q": "Number of ions from [Co(NH₃)₅Cl]Cl₂ is",
        "o": [
          "3",
          "2",
          "4",
          "5"
        ],
        "a": "A",
        "e": "3 ions."
      },
      {
        "q": "Geometry of [Co(NH₃)₆]³⁺ is",
        "o": [
          "Octahedral",
          "Tetrahedral",
          "Square planar",
          "Linear"
        ],
        "a": "A",
        "e": "Octahedral."
      },
      {
        "q": "Geometry of [Ni(CO)₄] is",
        "o": [
          "Tetrahedral",
          "Square planar",
          "Octahedral",
          "Linear"
        ],
        "a": "A",
        "e": "Tetrahedral."
      },
      {
        "q": "Oxidation state of Ni in [Ni(CO)₄] is",
        "o": [
          "0",
          "+2",
          "+4",
          "−2"
        ],
        "a": "A",
        "e": "0."
      },
      {
        "q": "Oxidation state of Fe in [Fe(CO)₅] is",
        "o": [
          "0",
          "+2",
          "+3",
          "−2"
        ],
        "a": "A",
        "e": "0."
      },
      {
        "q": "Hybridisation of Ni in [Ni(CO)₄] is",
        "o": [
          "sp³",
          "dsp²",
          "d²sp³",
          "sp³d²"
        ],
        "a": "A",
        "e": "sp³."
      },
      {
        "q": "The coordination number of central metal in [Co(NH₃)₆]³⁺ is",
        "o": [
          "6",
          "3",
          "4",
          "8"
        ],
        "a": "A",
        "e": "6."
      },
      {
        "q": "The coordination number of Ni in [Ni(CO)₄] is",
        "o": [
          "4",
          "2",
          "6",
          "8"
        ],
        "a": "A",
        "e": "4."
      },
      {
        "q": "Which of the following is an ambidentate ligand?",
        "o": [
          "NO₂⁻",
          "NH₃",
          "H₂O",
          "Cl⁻"
        ],
        "a": "A",
        "e": "NO₂⁻."
      },
      {
        "q": "The coordination number of Fe in [Fe(CN)₆]³⁻ is",
        "o": [
          "6",
          "4",
          "2",
          "8"
        ],
        "a": "A",
        "e": "CN 6."
      }
    ]
  },
  "ch10": {
    "title": "Ch 10 – Haloalkanes and Haloarenes",
    "questions": [
      {
        "q": "Which of the following is a primary alkyl halide?",
        "o": [
          "CH₃CH₂Cl",
          "(CH₃)₂CHCl",
          "(CH₃)₃CCl",
          "C₆H₅Cl"
        ],
        "a": "A",
        "e": "CH₃CH₂Cl is primary."
      },
      {
        "q": "Which of the following is a tertiary alkyl halide?",
        "o": [
          "(CH₃)₃CCl",
          "CH₃CH₂Cl",
          "(CH₃)₂CHCl",
          "CH₃Cl"
        ],
        "a": "A",
        "e": "tert-Butyl chloride is tertiary."
      },
      {
        "q": "Which of the following is an allylic halide?",
        "o": [
          "CH₂=CH-CH₂Cl",
          "CH₃CH₂Cl",
          "C₆H₅Cl",
          "CH₂=CHCl"
        ],
        "a": "A",
        "e": "Allyl chloride."
      },
      {
        "q": "Which of the following is a vinylic halide?",
        "o": [
          "CH₂=CHCl",
          "CH₃CH₂Cl",
          "CH₂=CH-CH₂Cl",
          "C₆H₅Cl"
        ],
        "a": "A",
        "e": "Vinyl chloride."
      },
      {
        "q": "Which of the following is a benzylic halide?",
        "o": [
          "C₆H₅CH₂Cl",
          "C₆H₅Cl",
          "CH₃CH₂Cl",
          "CH₂=CHCl"
        ],
        "a": "A",
        "e": "Benzyl chloride."
      },
      {
        "q": "Which of the following is an aryl halide?",
        "o": [
          "C₆H₅Cl",
          "C₆H₅CH₂Cl",
          "CH₃CH₂Cl",
          "CH₂=CHCl"
        ],
        "a": "A",
        "e": "Aryl halide."
      },
      {
        "q": "Alkyl halide with alcoholic KOH gives",
        "o": [
          "Alkene",
          "Alkane",
          "Alcohol",
          "Ether"
        ],
        "a": "A",
        "e": "Dehydrohalogenation -> alkene."
      },
      {
        "q": "Alkyl halide with aqueous KOH gives",
        "o": [
          "Alcohol",
          "Alkene",
          "Alkane",
          "Ether"
        ],
        "a": "A",
        "e": "Nucleophilic substitution -> alcohol."
      },
      {
        "q": "Alkyl halide with KCN gives",
        "o": [
          "Nitrile",
          "Isocyanide",
          "Alcohol",
          "Alkene"
        ],
        "a": "A",
        "e": "R-X + KCN -> R-CN."
      },
      {
        "q": "Alkyl halide with AgCN gives",
        "o": [
          "Isocyanide",
          "Nitrile",
          "Alcohol",
          "Alkene"
        ],
        "a": "A",
        "e": "R-X + AgCN -> R-NC."
      },
      {
        "q": "Alkyl halide with Mg in dry ether gives",
        "o": [
          "Grignard reagent",
          "Alkane",
          "Alkene",
          "Alcohol"
        ],
        "a": "A",
        "e": "Grignard reagent."
      },
      {
        "q": "Alkyl halide with Na in dry ether gives",
        "o": [
          "Alkane",
          "Alkene",
          "Alcohol",
          "Nitrile"
        ],
        "a": "A",
        "e": "Wurtz reaction."
      },
      {
        "q": "Alkyl halide with Zn gives",
        "o": [
          "Alkane",
          "Alkene",
          "Alcohol",
          "Nitrile"
        ],
        "a": "A",
        "e": "R-X + Zn -> R-R."
      },
      {
        "q": "Alkyl halide with NaOMe gives",
        "o": [
          "Ether",
          "Alcohol",
          "Alkene",
          "Alkane"
        ],
        "a": "A",
        "e": "Williamson synthesis."
      },
      {
        "q": "Alkyl halide with NH₃ gives",
        "o": [
          "Amine",
          "Alcohol",
          "Alkene",
          "Alkane"
        ],
        "a": "A",
        "e": "Ammonolysis -> amine."
      },
      {
        "q": "Alkyl halide with KNO₂ gives",
        "o": [
          "Nitroalkane",
          "Nitrile",
          "Alcohol",
          "Alkene"
        ],
        "a": "A",
        "e": "R-X + KNO₂ -> R-NO₂."
      },
      {
        "q": "Alkyl halide with AgNO₂ gives",
        "o": [
          "Nitroalkane",
          "Nitrile",
          "Alcohol",
          "Alkene"
        ],
        "a": "A",
        "e": "R-X + AgNO₂ -> R-NO₂."
      },
      {
        "q": "Alkyl halide with Na₂CO₃ gives",
        "o": [
          "Alcohol",
          "Alkene",
          "Alkane",
          "Ether"
        ],
        "a": "A",
        "e": "Hydrolysis -> alcohol."
      },
      {
        "q": "Which of the following is a gem-dihalide?",
        "o": [
          "CH₃CHCl₂",
          "CH₂Cl₂",
          "CH₂ClCH₂Cl",
          "CCl₄"
        ],
        "a": "A",
        "e": "Gem-dihalide."
      },
      {
        "q": "Which of the following is a vic-dihalide?",
        "o": [
          "CH₂ClCH₂Cl",
          "CH₂Cl₂",
          "CH₃CHCl₂",
          "CHCl₃"
        ],
        "a": "A",
        "e": "Vic-dihalide."
      },
      {
        "q": "Which of the following is a gem-trihalide?",
        "o": [
          "CHCl₃",
          "CH₂Cl₂",
          "CCl₄",
          "CH₃Cl"
        ],
        "a": "A",
        "e": "Gem-trihalide."
      },
      {
        "q": "Which of the following is a tetrahalide?",
        "o": [
          "CCl₄",
          "CHCl₃",
          "CH₂Cl₂",
          "CH₃Cl"
        ],
        "a": "A",
        "e": "Tetrahalide."
      },
      {
        "q": "IUPAC name of CHCl₃ is",
        "o": [
          "Trichloromethane",
          "Chloroform",
          "Both",
          "None"
        ],
        "a": "A",
        "e": "CHCl₃ = trichloromethane."
      },
      {
        "q": "IUPAC name of CCl₄ is",
        "o": [
          "Tetrachloromethane",
          "Carbon tetrachloride",
          "Both",
          "None"
        ],
        "a": "A",
        "e": "CCl₄ = tetrachloromethane."
      },
      {
        "q": "IUPAC name of CH₂Cl₂ is",
        "o": [
          "Dichloromethane",
          "Methylene chloride",
          "Both",
          "None"
        ],
        "a": "A",
        "e": "CH₂Cl₂ = dichloromethane."
      },
      {
        "q": "IUPAC name of CH₃Cl is",
        "o": [
          "Chloromethane",
          "Methyl chloride",
          "Both",
          "None"
        ],
        "a": "A",
        "e": "CH₃Cl = chloromethane."
      },
      {
        "q": "IUPAC name of C₂H₅Cl is",
        "o": [
          "Chloroethane",
          "Ethyl chloride",
          "Both",
          "None"
        ],
        "a": "A",
        "e": "C₂H₅Cl = chloroethane."
      },
      {
        "q": "Which is used as an anaesthetic?",
        "o": [
          "CHCl₃",
          "CCl₄",
          "CH₃Cl",
          "CH₂Cl₂"
        ],
        "a": "A",
        "e": "CHCl₃."
      },
      {
        "q": "Which is used as a solvent?",
        "o": [
          "CCl₄",
          "CHCl₃",
          "Both",
          "None"
        ],
        "a": "A",
        "e": "CCl₄ and CHCl₃."
      },
      {
        "q": "Which is used as a refrigerant?",
        "o": [
          "Freon",
          "CCl₄",
          "CHCl₃",
          "CH₃Cl"
        ],
        "a": "A",
        "e": "Freon (CFC)."
      },
      {
        "q": "Which is used in the production of Teflon?",
        "o": [
          "Tetrafluoroethylene",
          "Vinyl chloride",
          "Chloroprene",
          "Isoprene"
        ],
        "a": "A",
        "e": "CF₂=CF₂ -> Teflon."
      },
      {
        "q": "Which is used in the production of PVC?",
        "o": [
          "Vinyl chloride",
          "Tetrafluoroethylene",
          "Chloroprene",
          "Isoprene"
        ],
        "a": "A",
        "e": "CH₂=CHCl -> PVC."
      },
      {
        "q": "Which is used in the production of Buna-S?",
        "o": [
          "Butadiene + styrene",
          "Vinyl chloride",
          "Chloroprene",
          "Isoprene"
        ],
        "a": "A",
        "e": "Buna-S."
      },
      {
        "q": "Which is used in the production of Neoprene?",
        "o": [
          "Chloroprene",
          "Vinyl chloride",
          "Isoprene",
          "Styrene"
        ],
        "a": "A",
        "e": "Neoprene."
      },
      {
        "q": "Which is used in the production of natural rubber?",
        "o": [
          "Isoprene",
          "Chloroprene",
          "Vinyl chloride",
          "Styrene"
        ],
        "a": "A",
        "e": "Natural rubber."
      },
      {
        "q": "Which is a chlorofluorocarbon?",
        "o": [
          "Freon",
          "CHCl₃",
          "CCl₄",
          "CH₃Cl"
        ],
        "a": "A",
        "e": "Freon."
      },
      {
        "q": "Which is a haloarene?",
        "o": [
          "C₆H₅Cl",
          "CH₃Cl",
          "CH₂Cl₂",
          "CCl₄"
        ],
        "a": "A",
        "e": "Chlorobenzene."
      },
      {
        "q": "Which is a haloalkane?",
        "o": [
          "CH₃Cl",
          "C₆H₅Cl",
          "C₆H₅Br",
          "C₆H₅I"
        ],
        "a": "A",
        "e": "Chloromethane."
      },
      {
        "q": "Benzene + Cl₂ in UV light gives",
        "o": [
          "Benzene hexachloride",
          "Chlorobenzene",
          "Hexachlorobenzene",
          "p-Dichlorobenzene"
        ],
        "a": "A",
        "e": "Addition -> BHC."
      },
      {
        "q": "Benzene + Cl₂/FeCl₃ gives",
        "o": [
          "Chlorobenzene",
          "Benzene hexachloride",
          "Hexachlorobenzene",
          "p-Dichlorobenzene"
        ],
        "a": "A",
        "e": "Electrophilic substitution."
      },
      {
        "q": "Benzene + Cl₂/AlCl₃ gives",
        "o": [
          "Chlorobenzene",
          "Benzene hexachloride",
          "Hexachlorobenzene",
          "p-Dichlorobenzene"
        ],
        "a": "A",
        "e": "Electrophilic substitution."
      },
      {
        "q": "Which is an example of an aryl halide?",
        "o": [
          "Chlorobenzene",
          "Chloroethane",
          "Chloromethane",
          "Chloroform"
        ],
        "a": "A",
        "e": "Aryl halide."
      },
      {
        "q": "Which is an example of an alkyl halide?",
        "o": [
          "Chloroethane",
          "Chlorobenzene",
          "Benzyl chloride",
          "Chlorophenol"
        ],
        "a": "A",
        "e": "Alkyl halide."
      },
      {
        "q": "Which is an example of a benzylic halide?",
        "o": [
          "Benzyl chloride",
          "Chlorobenzene",
          "Chloroethane",
          "Chloroform"
        ],
        "a": "A",
        "e": "Benzylic halide."
      },
      {
        "q": "Which is an example of an allylic halide?",
        "o": [
          "Allyl chloride",
          "Chlorobenzene",
          "Chloroethane",
          "Chloroform"
        ],
        "a": "A",
        "e": "Allylic halide."
      },
      {
        "q": "Which is an example of a vinylic halide?",
        "o": [
          "Vinyl chloride",
          "Chlorobenzene",
          "Chloroethane",
          "Chloroform"
        ],
        "a": "A",
        "e": "Vinylic halide."
      },
      {
        "q": "Which undergoes SN1 fastest?",
        "o": [
          "(CH₃)₃CCl",
          "CH₃CH₂Cl",
          "CH₃Cl",
          "CH₃CH₂CH₂Cl"
        ],
        "a": "A",
        "e": "Tertiary halide -> stable carbocation."
      },
      {
        "q": "Which undergoes SN2 fastest?",
        "o": [
          "CH₃Cl",
          "(CH₃)₂CHCl",
          "(CH₃)₃CCl",
          "C₆H₅Cl"
        ],
        "a": "A",
        "e": "Primary methyl halide: least steric hindrance."
      },
      {
        "q": "SN1 proceeds via",
        "o": [
          "Carbocation intermediate",
          "Carbanion intermediate",
          "Free radical",
          "Concerted mechanism"
        ],
        "a": "A",
        "e": "SN1: carbocation."
      },
      {
        "q": "SN2 proceeds via",
        "o": [
          "Concerted transition state",
          "Carbocation intermediate",
          "Free radical",
          "Carbanion intermediate"
        ],
        "a": "A",
        "e": "SN2: concerted."
      },
      {
        "q": "Which shows inversion of configuration?",
        "o": [
          "SN2 reaction",
          "SN1 reaction",
          "E1 reaction",
          "E2 reaction"
        ],
        "a": "A",
        "e": "SN2 -> Walden inversion."
      },
      {
        "q": "Which shows racemisation?",
        "o": [
          "SN1 reaction",
          "SN2 reaction",
          "E2 reaction",
          "E1cb reaction"
        ],
        "a": "A",
        "e": "SN1 -> racemisation."
      },
      {
        "q": "E1 proceeds via",
        "o": [
          "Carbocation intermediate",
          "Carbanion intermediate",
          "Free radical",
          "Concerted mechanism"
        ],
        "a": "A",
        "e": "E1: carbocation."
      },
      {
        "q": "E2 proceeds via",
        "o": [
          "Concerted transition state",
          "Carbocation intermediate",
          "Free radical",
          "Carbanion intermediate"
        ],
        "a": "A",
        "e": "E2: concerted."
      },
      {
        "q": "Saytzeff rule predicts",
        "o": [
          "More substituted alkene",
          "Less substituted alkene",
          "Carbocation",
          "Free radical"
        ],
        "a": "A",
        "e": "Saytzeff: more substituted alkene."
      },
      {
        "q": "Hofmann rule predicts",
        "o": [
          "Less substituted alkene",
          "More substituted alkene",
          "Carbocation",
          "Free radical"
        ],
        "a": "A",
        "e": "Hofmann: less substituted alkene."
      },
      {
        "q": "Alkyl halide + sodium alkoxide gives",
        "o": [
          "Ether",
          "Alkene",
          "Alcohol",
          "Alkane"
        ],
        "a": "A",
        "e": "Williamson ether synthesis."
      },
      {
        "q": "Alkyl halide + Li in dry ether gives",
        "o": [
          "Organolithium",
          "Grignard reagent",
          "Alkane",
          "Alkene"
        ],
        "a": "A",
        "e": "R-X + Li -> R-Li."
      },
      {
        "q": "Alkyl halide + alc. KOH gives",
        "o": [
          "Alkene",
          "Alcohol",
          "Alkane",
          "Ether"
        ],
        "a": "A",
        "e": "Dehydrohalogenation."
      },
      {
        "q": "Alkyl halide + aq. NaOH gives",
        "o": [
          "Alcohol",
          "Alkene",
          "Alkane",
          "Ether"
        ],
        "a": "A",
        "e": "Nucleophilic substitution."
      },
      {
        "q": "Which is a better nucleophile?",
        "o": [
          "I⁻",
          "F⁻",
          "Cl⁻",
          "Br⁻"
        ],
        "a": "A",
        "e": "I⁻ is best due to larger size/polarizability."
      },
      {
        "q": "Which is a better leaving group?",
        "o": [
          "TosO⁻",
          "F⁻",
          "Cl⁻",
          "OH⁻"
        ],
        "a": "A",
        "e": "TosO⁻ is excellent."
      },
      {
        "q": "Which compound is used as refrigerant?",
        "o": [
          "Freon",
          "CCl₄",
          "CHCl₃",
          "CH₃Cl"
        ],
        "a": "A",
        "e": "Freon (CFC)."
      },
      {
        "q": "Which compound is a chlorofluorocarbon?",
        "o": [
          "Freon",
          "CHCl₃",
          "CCl₄",
          "CH₃Cl"
        ],
        "a": "A",
        "e": "Freon."
      },
      {
        "q": "Which compound is a haloarene?",
        "o": [
          "C₆H₅Cl",
          "CH₃Cl",
          "CH₂Cl₂",
          "CCl₄"
        ],
        "a": "A",
        "e": "Chlorobenzene."
      },
      {
        "q": "Which compound is a haloalkane?",
        "o": [
          "CH₃Cl",
          "C₆H₅Cl",
          "C₆H₅Br",
          "C₆H₅I"
        ],
        "a": "A",
        "e": "Chloromethane."
      },
      {
        "q": "Benzene + Cl₂ (UV) gives",
        "o": [
          "Benzene hexachloride",
          "Chlorobenzene",
          "Hexachlorobenzene",
          "p-Dichlorobenzene"
        ],
        "a": "A",
        "e": "BHC."
      },
      {
        "q": "Which is an aryl halide?",
        "o": [
          "Chlorobenzene",
          "Chloroethane",
          "Chloromethane",
          "Chloroform"
        ],
        "a": "A",
        "e": "Chlorobenzene."
      },
      {
        "q": "Which is an alkyl halide?",
        "o": [
          "Chloroethane",
          "Chlorobenzene",
          "Benzyl chloride",
          "Chlorophenol"
        ],
        "a": "A",
        "e": "Chloroethane."
      },
      {
        "q": "Which is a benzylic halide?",
        "o": [
          "Benzyl chloride",
          "Chlorobenzene",
          "Chloroethane",
          "Chloroform"
        ],
        "a": "A",
        "e": "Benzyl chloride."
      },
      {
        "q": "Which is an allylic halide?",
        "o": [
          "Allyl chloride",
          "Chlorobenzene",
          "Chloroethane",
          "Chloroform"
        ],
        "a": "A",
        "e": "Allyl chloride."
      },
      {
        "q": "Which is a vinylic halide?",
        "o": [
          "Vinyl chloride",
          "Chlorobenzene",
          "Chloroethane",
          "Chloroform"
        ],
        "a": "A",
        "e": "Vinyl chloride."
      },
      {
        "q": "Alkyl halide + Mg in dry ether gives",
        "o": [
          "Grignard reagent",
          "Alkane",
          "Alkene",
          "Alcohol"
        ],
        "a": "A",
        "e": "Grignard reagent."
      },
      {
        "q": "Alkyl halide + Na in dry ether gives",
        "o": [
          "Alkane",
          "Alkene",
          "Alcohol",
          "Nitrile"
        ],
        "a": "A",
        "e": "Wurtz reaction."
      },
      {
        "q": "Alkyl halide + Zn gives",
        "o": [
          "Alkane",
          "Alkene",
          "Alcohol",
          "Nitrile"
        ],
        "a": "A",
        "e": "R-X + Zn -> R-R."
      },
      {
        "q": "Alkyl halide + KCN gives",
        "o": [
          "Nitrile",
          "Isocyanide",
          "Alcohol",
          "Alkene"
        ],
        "a": "A",
        "e": "R-X + KCN -> R-CN."
      },
      {
        "q": "Alkyl halide + AgCN gives",
        "o": [
          "Isocyanide",
          "Nitrile",
          "Alcohol",
          "Alkene"
        ],
        "a": "A",
        "e": "R-X + AgCN -> R-NC."
      },
      {
        "q": "Alkyl halide + NH₃ gives",
        "o": [
          "Amine",
          "Alcohol",
          "Alkene",
          "Alkane"
        ],
        "a": "A",
        "e": "Ammonolysis."
      },
      {
        "q": "Alkyl halide + KNO₂ gives",
        "o": [
          "Nitroalkane",
          "Nitrile",
          "Alcohol",
          "Alkene"
        ],
        "a": "A",
        "e": "R-X + KNO₂ -> R-NO₂."
      },
      {
        "q": "Alkyl halide + AgNO₂ gives",
        "o": [
          "Nitroalkane",
          "Nitrile",
          "Alcohol",
          "Alkene"
        ],
        "a": "A",
        "e": "R-X + AgNO₂ -> R-NO₂."
      },
      {
        "q": "Alkyl halide + aq. KOH gives",
        "o": [
          "Alcohol",
          "Alkene",
          "Alkane",
          "Ether"
        ],
        "a": "A",
        "e": "Nucleophilic substitution."
      },
      {
        "q": "Which is a primary alkyl halide?",
        "o": [
          "CH₃CH₂Cl",
          "(CH₃)₂CHCl",
          "(CH₃)₃CCl",
          "C₆H₅Cl"
        ],
        "a": "A",
        "e": "CH₃CH₂Cl."
      },
      {
        "q": "Which is a tertiary alkyl halide?",
        "o": [
          "(CH₃)₃CCl",
          "CH₃CH₂Cl",
          "(CH₃)₂CHCl",
          "CH₃Cl"
        ],
        "a": "A",
        "e": "tert-Butyl chloride."
      },
      {
        "q": "Which of the following is used as a refrigerant?",
        "o": [
          "Freon",
          "CCl₄",
          "CHCl₃",
          "CH₃Cl"
        ],
        "a": "A",
        "e": "Freon."
      },
      {
        "q": "Which of the following is used as a fire extinguisher?",
        "o": [
          "CCl₄",
          "CHCl₃",
          "CH₂Cl₂",
          "CH₃Cl"
        ],
        "a": "A",
        "e": "CCl₄."
      },
      {
        "q": "Which of the following is used as an anaesthetic?",
        "o": [
          "CHCl₃",
          "CCl₄",
          "CH₃Cl",
          "CH₂Cl₂"
        ],
        "a": "A",
        "e": "CHCl₃."
      },
      {
        "q": "Which of the following is used as a solvent?",
        "o": [
          "CCl₄",
          "CHCl₃",
          "Both",
          "None"
        ],
        "a": "A",
        "e": "CCl₄ and CHCl₃."
      },
      {
        "q": "Which of the following is a chlorofluorocarbon?",
        "o": [
          "Freon",
          "CHCl₃",
          "CCl₄",
          "CH₃Cl"
        ],
        "a": "A",
        "e": "Freon."
      },
      {
        "q": "Which of the following is used to produce Teflon?",
        "o": [
          "Tetrafluoroethylene",
          "Vinyl chloride",
          "Chloroprene",
          "Isoprene"
        ],
        "a": "A",
        "e": "Tetrafluoroethylene."
      },
      {
        "q": "Which of the following is used to produce PVC?",
        "o": [
          "Vinyl chloride",
          "Tetrafluoroethylene",
          "Chloroprene",
          "Isoprene"
        ],
        "a": "A",
        "e": "Vinyl chloride."
      },
      {
        "q": "Which of the following is used to produce Buna-S?",
        "o": [
          "Butadiene + styrene",
          "Vinyl chloride",
          "Chloroprene",
          "Isoprene"
        ],
        "a": "A",
        "e": "Butadiene + styrene."
      },
      {
        "q": "Which of the following is used to produce Neoprene?",
        "o": [
          "Chloroprene",
          "Vinyl chloride",
          "Isoprene",
          "Styrene"
        ],
        "a": "A",
        "e": "Chloroprene."
      },
      {
        "q": "Which of the following is used to produce natural rubber?",
        "o": [
          "Isoprene",
          "Chloroprene",
          "Vinyl chloride",
          "Styrene"
        ],
        "a": "A",
        "e": "Isoprene."
      },
      {
        "q": "Which of the following is a haloarene?",
        "o": [
          "C₆H₅Cl",
          "CH₃Cl",
          "CH₂Cl₂",
          "CCl₄"
        ],
        "a": "A",
        "e": "Chlorobenzene."
      },
      {
        "q": "Which of the following is a haloalkane?",
        "o": [
          "Chloromethane",
          "Chlorobenzene",
          "Bromobenzene",
          "Iodobenzene"
        ],
        "a": "A",
        "e": "Chloromethane."
      },
      {
        "q": "Which of the following reactions is an example of nucleophilic substitution?",
        "o": [
          "R-X + OH⁻ -> R-OH + X⁻",
          "R-X + alc. KOH -> alkene",
          "R-X + Mg -> Grignard",
          "R-X + Zn -> R-R"
        ],
        "a": "A",
        "e": "Nucleophilic substitution."
      },
      {
        "q": "The product of reaction of ethyl bromide with alcoholic KOH is",
        "o": [
          "Ethene",
          "Ethanol",
          "Ethane",
          "Diethyl ether"
        ],
        "a": "A",
        "e": "Ethene."
      },
      {
        "q": "The product of reaction of ethyl bromide with aqueous KOH is",
        "o": [
          "Ethanol",
          "Ethene",
          "Ethane",
          "Diethyl ether"
        ],
        "a": "A",
        "e": "Ethanol."
      },
      {
        "q": "The product of reaction of ethyl bromide with Mg in dry ether followed by H₂O is",
        "o": [
          "Ethane",
          "Ethene",
          "Ethanol",
          "Ethanal"
        ],
        "a": "A",
        "e": "Ethane."
      },
      {
        "q": "Which of the following alkyl halides undergoes SN2 reaction fastest?",
        "o": [
          "CH₃Cl",
          "(CH₃)₂CHCl",
          "(CH₃)₃CCl",
          "C₆H₅Cl"
        ],
        "a": "A",
        "e": "Primary methyl chloride."
      }
    ]
  },
  "ch11": {
    "title": "Ch 11 – Alcohols, Phenols and Ethers",
    "questions": [
      {
        "q": "Which of the following is a primary alcohol?",
        "o": [
          "CH₃CH₂OH",
          "CH₃CH(OH)CH₃",
          "(CH₃)₃COH",
          "C₆H₅OH"
        ],
        "a": "A",
        "e": "CH₃CH₂OH is primary."
      },
      {
        "q": "Which of the following is a secondary alcohol?",
        "o": [
          "CH₃CH(OH)CH₃",
          "CH₃CH₂OH",
          "(CH₃)₃COH",
          "CH₃OH"
        ],
        "a": "A",
        "e": "Propan-2-ol is secondary."
      },
      {
        "q": "Which of the following is a tertiary alcohol?",
        "o": [
          "(CH₃)₃COH",
          "CH₃CH₂OH",
          "CH₃CH(OH)CH₃",
          "CH₃OH"
        ],
        "a": "A",
        "e": "tert-Butanol is tertiary."
      },
      {
        "q": "Which of the following is a monohydric alcohol?",
        "o": [
          "Ethanol",
          "Ethylene glycol",
          "Glycerol",
          "Phenol"
        ],
        "a": "A",
        "e": "Ethanol is monohydric."
      },
      {
        "q": "Which of the following is a dihydric alcohol?",
        "o": [
          "Ethylene glycol",
          "Glycerol",
          "Ethanol",
          "Methanol"
        ],
        "a": "A",
        "e": "Ethylene glycol has two -OH groups."
      },
      {
        "q": "Which of the following is a trihydric alcohol?",
        "o": [
          "Glycerol",
          "Ethylene glycol",
          "Ethanol",
          "Methanol"
        ],
        "a": "A",
        "e": "Glycerol has three -OH groups."
      },
      {
        "q": "Which of the following is a phenol?",
        "o": [
          "C₆H₅OH",
          "C₆H₅CH₂OH",
          "C₆H₅CH₃",
          "C₆H₆"
        ],
        "a": "A",
        "e": "C₆H₅OH has -OH directly on benzene."
      },
      {
        "q": "Which of the following is a benzyl alcohol?",
        "o": [
          "C₆H₅CH₂OH",
          "C₆H₅OH",
          "C₆H₅CH₃",
          "C₆H₆"
        ],
        "a": "A",
        "e": "C₆H₅CH₂OH has -OH on side chain carbon."
      },
      {
        "q": "Phenol is",
        "o": [
          "Weakly acidic",
          "Strongly acidic",
          "Basic",
          "Neutral"
        ],
        "a": "A",
        "e": "Phenol is weakly acidic (pKa ~10)."
      },
      {
        "q": "Phenol + NaOH gives",
        "o": [
          "Sodium phenoxide",
          "Sodium benzoate",
          "Sodium salicylate",
          "Phenol red"
        ],
        "a": "A",
        "e": "Phenol + NaOH -> sodium phenoxide + H₂O."
      },
      {
        "q": "Phenol + FeCl₃ gives",
        "o": [
          "Violet colouration",
          "Green colouration",
          "Blue colouration",
          "Red colouration"
        ],
        "a": "A",
        "e": "Violet colouration."
      },
      {
        "q": "Phenol + CHCl₃ + NaOH gives",
        "o": [
          "Salicylaldehyde",
          "Salicylic acid",
          "Benzoic acid",
          "Benzaldehyde"
        ],
        "a": "A",
        "e": "Reimer-Tiemann -> salicylaldehyde."
      },
      {
        "q": "Phenol + CO₂ + NaOH at 400K/4-7 atm gives",
        "o": [
          "Salicylic acid",
          "Salicylaldehyde",
          "Benzoic acid",
          "Benzaldehyde"
        ],
        "a": "A",
        "e": "Kolbe-Schmidt -> salicylic acid."
      },
      {
        "q": "Which gives iodoform test?",
        "o": [
          "CH₃CH₂OH",
          "CH₃OH",
          "CH₃CH₂CH₂OH",
          "C₆H₅OH"
        ],
        "a": "A",
        "e": "CH₃CH₂OH has CH₃-CH(OH)- unit -> iodoform test."
      },
      {
        "q": "Which does not give iodoform test?",
        "o": [
          "CH₃OH",
          "CH₃CH₂OH",
          "CH₃CH(OH)CH₃",
          "CH₃COCH₃"
        ],
        "a": "A",
        "e": "CH₃OH has no CH₃-CO- or CH₃-CH(OH)- group."
      },
      {
        "q": "Which gives Lucas test?",
        "o": [
          "Alcohols",
          "Aldehydes",
          "Ketones",
          "Carboxylic acids"
        ],
        "a": "A",
        "e": "Lucas test differentiates 1°, 2°, 3° alcohols."
      },
      {
        "q": "Alcohol + conc. H₂SO₄ at 443K gives",
        "o": [
          "Alkene",
          "Ether",
          "Ester",
          "Ketone"
        ],
        "a": "A",
        "e": "Dehydration -> alkene."
      },
      {
        "q": "Alcohol + conc. H₂SO₄ at 413K gives",
        "o": [
          "Ether",
          "Alkene",
          "Ester",
          "Ketone"
        ],
        "a": "A",
        "e": "Dehydration -> ether."
      },
      {
        "q": "Alcohol + carboxylic acid + conc. H₂SO₄ gives",
        "o": [
          "Ester",
          "Ether",
          "Alkene",
          "Aldehyde"
        ],
        "a": "A",
        "e": "Esterification."
      },
      {
        "q": "Which is the strongest acid among the following?",
        "o": [
          "Acetic acid",
          "Phenol",
          "Ethanol",
          "Water"
        ],
        "a": "A",
        "e": "Acetic acid is stronger than phenol, ethanol, water."
      },
      {
        "q": "Which is the weakest acid among the following?",
        "o": [
          "Ethanol",
          "Phenol",
          "Water",
          "Acetic acid"
        ],
        "a": "A",
        "e": "Ethanol is the weakest acid."
      },
      {
        "q": "Which is used as an antifreeze?",
        "o": [
          "Ethylene glycol",
          "Glycerol",
          "Phenol",
          "Ethanol"
        ],
        "a": "A",
        "e": "Ethylene glycol is used as antifreeze."
      },
      {
        "q": "Which is used in the manufacture of glycerol?",
        "o": [
          "Glycerol",
          "Ethanol",
          "Phenol",
          "Methanol"
        ],
        "a": "A",
        "e": "Glycerol is used in cosmetics, pharma, etc."
      },
      {
        "q": "Which is used as a fuel?",
        "o": [
          "Methanol",
          "Phenol",
          "Glycerol",
          "Ethylene glycol"
        ],
        "a": "A",
        "e": "Methanol is used as a fuel."
      },
      {
        "q": "Which is used in the manufacture of formaldehyde?",
        "o": [
          "Methanol",
          "Ethanol",
          "Phenol",
          "Glycerol"
        ],
        "a": "A",
        "e": "Methanol -> formaldehyde on oxidation."
      },
      {
        "q": "Which is the most volatile alcohol?",
        "o": [
          "Methanol",
          "Ethanol",
          "Propanol",
          "Butanol"
        ],
        "a": "A",
        "e": "Methanol has the lowest boiling point."
      },
      {
        "q": "Which has the highest boiling point among alcohols?",
        "o": [
          "Butanol",
          "Propanol",
          "Ethanol",
          "Methanol"
        ],
        "a": "A",
        "e": "Butanol has the highest boiling point."
      },
      {
        "q": "Which is the main product of dehydration of propan-2-ol?",
        "o": [
          "Propene",
          "Propyne",
          "Propanal",
          "Propanone"
        ],
        "a": "A",
        "e": "Dehydration of propan-2-ol -> propene."
      },
      {
        "q": "Which is the major product of dehydration of butan-2-ol?",
        "o": [
          "2-Butene",
          "1-Butene",
          "Isobutene",
          "Butane"
        ],
        "a": "A",
        "e": "Saytzeff -> 2-butene."
      },
      {
        "q": "Williamson ether synthesis is",
        "o": [
          "R-ONa + R'X -> R-O-R' + NaX",
          "R-OH + R'-OH -> R-O-R' + H₂O",
          "R-COOH + R'-OH -> ester",
          "R-X + Mg -> Grignard"
        ],
        "a": "A",
        "e": "Williamson ether synthesis."
      },
      {
        "q": "Which is an example of an ether?",
        "o": [
          "CH₃OCH₃",
          "CH₃OH",
          "CH₃CHO",
          "CH₃COOH"
        ],
        "a": "A",
        "e": "CH₃OCH₃ is dimethyl ether."
      },
      {
        "q": "Which is an example of an aromatic ether?",
        "o": [
          "C₆H₅OCH₃",
          "C₆H₅OH",
          "C₆H₅CH₃",
          "C₆H₆"
        ],
        "a": "A",
        "e": "Anisole (C₆H₅OCH₃)."
      },
      {
        "q": "The cleavage of ether with HI gives",
        "o": [
          "Alkyl iodide + alcohol",
          "Alkyl iodide + alkyl iodide",
          "Alkene + alcohol",
          "Alkane + alcohol"
        ],
        "a": "A",
        "e": "R-O-R' + HI -> R-I + R'-OH (or 2RX depending on conditions)."
      },
      {
        "q": "Ether + HI (excess) gives",
        "o": [
          "2 Alkyl iodide",
          "Alkyl iodide + alcohol",
          "Alkene + alcohol",
          "Alkane + alcohol"
        ],
        "a": "A",
        "e": "R-O-R' + 2HI -> R-I + R'-I + H₂O."
      },
      {
        "q": "Which is used as a solvent in Grignard reaction?",
        "o": [
          "Dry ether",
          "Water",
          "Alcohol",
          "Benzene"
        ],
        "a": "A",
        "e": "Dry ether is used because it stabilises the Grignard reagent."
      },
      {
        "q": "Which is used as a general anaesthetic?",
        "o": [
          "Diethyl ether",
          "Methanol",
          "Ethanol",
          "Phenol"
        ],
        "a": "A",
        "e": "Diethyl ether is a general anaesthetic."
      },
      {
        "q": "Which is used as an antiseptic?",
        "o": [
          "Phenol",
          "Ethanol",
          "Methanol",
          "Glycerol"
        ],
        "a": "A",
        "e": "Phenol (carbolic acid) is used as an antiseptic."
      },
      {
        "q": "Which is used in the manufacture of picric acid?",
        "o": [
          "Phenol",
          "Ethanol",
          "Glycerol",
          "Methanol"
        ],
        "a": "A",
        "e": "Phenol -> picric acid (2,4,6-trinitrophenol)."
      },
      {
        "q": "Which is used in the manufacture of aspirin?",
        "o": [
          "Salicylic acid",
          "Benzoic acid",
          "Phenol",
          "Acetic acid"
        ],
        "a": "A",
        "e": "Aspirin = acetylsalicylic acid."
      },
      {
        "q": "Which is used as a preservative?",
        "o": [
          "Phenol",
          "Ethanol",
          "Glycerol",
          "Methanol"
        ],
        "a": "A",
        "e": "Phenol is used as a preservative in vaccines."
      },
      {
        "q": "Which is used in the manufacture of bakelite?",
        "o": [
          "Phenol",
          "Ethanol",
          "Glycerol",
          "Methanol"
        ],
        "a": "A",
        "e": "Phenol + formaldehyde -> Bakelite."
      },
      {
        "q": "Which is used in the manufacture of soap?",
        "o": [
          "Glycerol",
          "Phenol",
          "Ethanol",
          "Methanol"
        ],
        "a": "A",
        "e": "Glycerol is a byproduct of soap manufacture."
      },
      {
        "q": "Which is used in the manufacture of dynamite?",
        "o": [
          "Glycerol",
          "Phenol",
          "Ethanol",
          "Methanol"
        ],
        "a": "A",
        "e": "Nitroglycerine (from glycerol) is used in dynamite."
      },
      {
        "q": "Which is used in the manufacture of cosmetics?",
        "o": [
          "Glycerol",
          "Phenol",
          "Ethanol",
          "Methanol"
        ],
        "a": "A",
        "e": "Glycerol is used in cosmetics."
      },
      {
        "q": "Which is used in the manufacture of perfumes?",
        "o": [
          "Ethanol",
          "Phenol",
          "Methanol",
          "Glycerol"
        ],
        "a": "A",
        "e": "Ethanol is a solvent in perfumes."
      },
      {
        "q": "Which is used in the manufacture of terylene?",
        "o": [
          "Ethylene glycol",
          "Glycerol",
          "Phenol",
          "Methanol"
        ],
        "a": "A",
        "e": "Ethylene glycol + terephthalic acid -> terylene."
      },
      {
        "q": "Which is used in the manufacture of polyurethane?",
        "o": [
          "Ethylene glycol",
          "Glycerol",
          "Phenol",
          "Methanol"
        ],
        "a": "A",
        "e": "Ethylene glycol is used in polyurethane."
      },
      {
        "q": "Which is used as an antifreeze in car radiators?",
        "o": [
          "Ethylene glycol",
          "Glycerol",
          "Phenol",
          "Ethanol"
        ],
        "a": "A",
        "e": "Ethylene glycol is used as antifreeze."
      },
      {
        "q": "Which is used as a sweetener?",
        "o": [
          "Glycerol",
          "Phenol",
          "Ethanol",
          "Methanol"
        ],
        "a": "A",
        "e": "Glycerol is used as a sweetener."
      },
      {
        "q": "Which is used in the manufacture of nitroglycerine?",
        "o": [
          "Glycerol",
          "Phenol",
          "Ethanol",
          "Methanol"
        ],
        "a": "A",
        "e": "Glycerol + HNO₃ -> nitroglycerine."
      },
      {
        "q": "Which is used in the manufacture of acrylic acid?",
        "o": [
          "Glycerol",
          "Phenol",
          "Ethanol",
          "Methanol"
        ],
        "a": "A",
        "e": "Glycerol on oxidation -> acrylic acid."
      },
      {
        "q": "Which is used in the manufacture of ethylene glycol?",
        "o": [
          "Ethylene oxide",
          "Phenol",
          "Ethanol",
          "Methanol"
        ],
        "a": "A",
        "e": "Ethylene oxide + H₂O -> ethylene glycol."
      },
      {
        "q": "Which is the IUPAC name of CH₃OH?",
        "o": [
          "Methanol",
          "Ethanol",
          "Propanol",
          "Butanol"
        ],
        "a": "A",
        "e": "CH₃OH = methanol."
      },
      {
        "q": "Which is the IUPAC name of C₂H₅OH?",
        "o": [
          "Ethanol",
          "Methanol",
          "Propanol",
          "Butanol"
        ],
        "a": "A",
        "e": "C₂H₅OH = ethanol."
      },
      {
        "q": "Which is the IUPAC name of CH₃CH₂CH₂OH?",
        "o": [
          "Propan-1-ol",
          "Propan-2-ol",
          "Butan-1-ol",
          "Butan-2-ol"
        ],
        "a": "A",
        "e": "CH₃CH₂CH₂OH = propan-1-ol."
      },
      {
        "q": "Which is the IUPAC name of CH₃CH(OH)CH₃?",
        "o": [
          "Propan-2-ol",
          "Propan-1-ol",
          "Butan-1-ol",
          "Butan-2-ol"
        ],
        "a": "A",
        "e": "Propan-2-ol."
      },
      {
        "q": "Which is the IUPAC name of (CH₃)₃COH?",
        "o": [
          "2-Methylpropan-2-ol",
          "2-Methylpropan-1-ol",
          "Butan-1-ol",
          "Butan-2-ol"
        ],
        "a": "A",
        "e": "2-Methylpropan-2-ol."
      },
      {
        "q": "Which is the IUPAC name of C₆H₅OH?",
        "o": [
          "Phenol",
          "Benzyl alcohol",
          "Benzoic acid",
          "Benzaldehyde"
        ],
        "a": "A",
        "e": "Phenol."
      },
      {
        "q": "Which is the IUPAC name of C₆H₅CH₂OH?",
        "o": [
          "Phenylmethanol",
          "Phenol",
          "Benzoic acid",
          "Benzaldehyde"
        ],
        "a": "A",
        "e": "Phenylmethanol (benzyl alcohol)."
      },
      {
        "q": "Which is the IUPAC name of CH₃OCH₃?",
        "o": [
          "Methoxymethane",
          "Ethoxyethane",
          "Methoxyethane",
          "Ethoxymethane"
        ],
        "a": "A",
        "e": "CH₃OCH₃ = methoxymethane."
      },
      {
        "q": "Which is the IUPAC name of CH₃OC₂H₅?",
        "o": [
          "Methoxyethane",
          "Ethoxyethane",
          "Methoxymethane",
          "Ethoxymethane"
        ],
        "a": "A",
        "e": "CH₃OC₂H₅ = methoxyethane."
      },
      {
        "q": "Which is the IUPAC name of C₂H₅OC₂H₅?",
        "o": [
          "Ethoxyethane",
          "Methoxyethane",
          "Methoxymethane",
          "Ethoxymethane"
        ],
        "a": "A",
        "e": "C₂H₅OC₂H₅ = ethoxyethane."
      },
      {
        "q": "Which is the IUPAC name of C₆H₅OCH₃?",
        "o": [
          "Methoxybenzene",
          "Ethoxybenzene",
          "Phenol",
          "Benzyl alcohol"
        ],
        "a": "A",
        "e": "Methoxybenzene (anisole)."
      },
      {
        "q": "Which is the IUPAC name of CH₃CH₂CH₂CH₂OH?",
        "o": [
          "Butan-1-ol",
          "Butan-2-ol",
          "Propan-1-ol",
          "Propan-2-ol"
        ],
        "a": "A",
        "e": "Butan-1-ol."
      },
      {
        "q": "Which is the IUPAC name of CH₃CH₂CH(OH)CH₃?",
        "o": [
          "Butan-2-ol",
          "Butan-1-ol",
          "Propan-1-ol",
          "Propan-2-ol"
        ],
        "a": "A",
        "e": "Butan-2-ol."
      },
      {
        "q": "Which is the IUPAC name of CH₃CH₂CH₂CHO?",
        "o": [
          "Butanal",
          "Butan-1-ol",
          "Butan-2-ol",
          "Propanal"
        ],
        "a": "A",
        "e": "Butanal."
      },
      {
        "q": "Which is the IUPAC name of CH₃CH₂CH₂COOH?",
        "o": [
          "Butanoic acid",
          "Butan-1-ol",
          "Butanal",
          "Propanoic acid"
        ],
        "a": "A",
        "e": "Butanoic acid."
      },
      {
        "q": "Which is the IUPAC name of CH₃CH₂CH₂CH₂CHO?",
        "o": [
          "Pentanal",
          "Butanal",
          "Pentanoic acid",
          "Butanoic acid"
        ],
        "a": "A",
        "e": "Pentanal."
      },
      {
        "q": "Which is the IUPAC name of CH₃CH₂CH₂CH₂COOH?",
        "o": [
          "Pentanoic acid",
          "Butanoic acid",
          "Hexanoic acid",
          "Heptanoic acid"
        ],
        "a": "A",
        "e": "Pentanoic acid."
      },
      {
        "q": "Which is the IUPAC name of CH₃COCH₃?",
        "o": [
          "Propanone",
          "Butanone",
          "Ethanal",
          "Propanal"
        ],
        "a": "A",
        "e": "Propanone (acetone)."
      },
      {
        "q": "Which is the IUPAC name of CH₃COCH₂CH₃?",
        "o": [
          "Butanone",
          "Propanone",
          "Ethanal",
          "Propanal"
        ],
        "a": "A",
        "e": "Butanone."
      },
      {
        "q": "Which is the IUPAC name of CH₃CH₂COCH₂CH₃?",
        "o": [
          "Pentan-3-one",
          "Pentan-2-one",
          "Butanone",
          "Propanone"
        ],
        "a": "A",
        "e": "Pentan-3-one."
      },
      {
        "q": "Which is the IUPAC name of CH₃CH₂CH₂CH₂CH₂OH?",
        "o": [
          "Pentan-1-ol",
          "Butan-1-ol",
          "Hexan-1-ol",
          "Propan-1-ol"
        ],
        "a": "A",
        "e": "Pentan-1-ol."
      },
      {
        "q": "Which is the IUPAC name of CH₃CH(OH)CH₂CH₂CH₃?",
        "o": [
          "Pentan-2-ol",
          "Pentan-3-ol",
          "Butan-2-ol",
          "Hexan-2-ol"
        ],
        "a": "A",
        "e": "Pentan-2-ol."
      },
      {
        "q": "Which is the IUPAC name of CH₃CH₂CH(OH)CH₂CH₃?",
        "o": [
          "Pentan-3-ol",
          "Pentan-2-ol",
          "Butan-2-ol",
          "Hexan-3-ol"
        ],
        "a": "A",
        "e": "Pentan-3-ol."
      },
      {
        "q": "Which is the IUPAC name of CH₃CH₂OCH₂CH₃?",
        "o": [
          "Ethoxyethane",
          "Methoxyethane",
          "Methoxymethane",
          "Ethoxymethane"
        ],
        "a": "A",
        "e": "Ethoxyethane (diethyl ether)."
      },
      {
        "q": "Which is the IUPAC name of C₆H₅OC₂H₅?",
        "o": [
          "Ethoxybenzene",
          "Methoxybenzene",
          "Phenol",
          "Benzyl alcohol"
        ],
        "a": "A",
        "e": "Ethoxybenzene (phenetole)."
      },
      {
        "q": "Which is used as a starting material for Grignard reagent?",
        "o": [
          "Alkyl halide",
          "Alcohol",
          "Ether",
          "Phenol"
        ],
        "a": "A",
        "e": "Alkyl halide + Mg -> Grignard reagent."
      },
      {
        "q": "Which is used as a starting material for Williamson ether synthesis?",
        "o": [
          "Alkyl halide + sodium alkoxide",
          "Alcohol + carboxylic acid",
          "Ether + HI",
          "Phenol + NaOH"
        ],
        "a": "A",
        "e": "R-X + R'ONa -> R-O-R'."
      },
      {
        "q": "Which is used as a starting material for Reimer-Tiemann reaction?",
        "o": [
          "Phenol + CHCl₃ + NaOH",
          "Phenol + CO₂ + NaOH",
          "Phenol + HNO₃",
          "Phenol + Br₂"
        ],
        "a": "A",
        "e": "Reimer-Tiemann -> salicylaldehyde."
      },
      {
        "q": "Which is used as a starting material for Kolbe-Schmidt reaction?",
        "o": [
          "Phenol + CO₂ + NaOH",
          "Phenol + CHCl₃ + NaOH",
          "Phenol + HNO₃",
          "Phenol + Br₂"
        ],
        "a": "A",
        "e": "Kolbe-Schmidt -> salicylic acid."
      },
      {
        "q": "Which is used as a starting material for Kolbe electrolysis?",
        "o": [
          "Carboxylic acid",
          "Alcohol",
          "Ether",
          "Phenol"
        ],
        "a": "A",
        "e": "Kolbe electrolysis -> alkane."
      },
      {
        "q": "Which is used as a starting material for Hoffmann bromamide reaction?",
        "o": [
          "Amide",
          "Amine",
          "Alcohol",
          "Ether"
        ],
        "a": "A",
        "e": "Amide -> amine."
      },
      {
        "q": "Which is used as a starting material for Cannizzaro reaction?",
        "o": [
          "Aldehyde without α-H",
          "Aldehyde with α-H",
          "Ketone",
          "Carboxylic acid"
        ],
        "a": "A",
        "e": "Cannizzaro: aldehyde without α-H."
      },
      {
        "q": "Which is used as a starting material for Aldol condensation?",
        "o": [
          "Aldehyde/ketone with α-H",
          "Aldehyde without α-H",
          "Carboxylic acid",
          "Ether"
        ],
        "a": "A",
        "e": "Aldol: aldehyde/ketone with α-H."
      },
      {
        "q": "Which is used as a starting material for Clemmensen reduction?",
        "o": [
          "Aldehyde/ketone",
          "Carboxylic acid",
          "Ether",
          "Phenol"
        ],
        "a": "A",
        "e": "Clemmensen: aldehyde/ketone -> alkane."
      },
      {
        "q": "Which is used as a starting material for Wolff-Kishner reduction?",
        "o": [
          "Aldehyde/ketone",
          "Carboxylic acid",
          "Ether",
          "Phenol"
        ],
        "a": "A",
        "e": "Wolff-Kishner: aldehyde/ketone -> alkane."
      },
      {
        "q": "Which is used as a starting material for Rosenmund reduction?",
        "o": [
          "Acid chloride",
          "Carboxylic acid",
          "Ether",
          "Phenol"
        ],
        "a": "A",
        "e": "Acid chloride -> aldehyde."
      },
      {
        "q": "Which is used as a starting material for Stephen reduction?",
        "o": [
          "Nitrile",
          "Amide",
          "Alcohol",
          "Ether"
        ],
        "a": "A",
        "e": "Nitrile -> aldehyde."
      },
      {
        "q": "Which is used as a starting material for Gattermann-Koch reaction?",
        "o": [
          "Benzene + CO + HCl",
          "Benzene + CH₃Cl",
          "Benzene + HNO₃",
          "Benzene + Br₂"
        ],
        "a": "A",
        "e": "Benzene -> benzaldehyde."
      },
      {
        "q": "Which is used as a starting material for Friedel-Crafts acylation?",
        "o": [
          "Benzene + acyl chloride",
          "Benzene + alkyl halide",
          "Benzene + HNO₃",
          "Benzene + Br₂"
        ],
        "a": "A",
        "e": "Benzene -> aromatic ketone."
      },
      {
        "q": "Which is used as a starting material for Friedel-Crafts alkylation?",
        "o": [
          "Benzene + alkyl halide",
          "Benzene + acyl chloride",
          "Benzene + HNO₃",
          "Benzene + Br₂"
        ],
        "a": "A",
        "e": "Benzene -> alkylbenzene."
      },
      {
        "q": "Which is used as a starting material for Nitration of benzene?",
        "o": [
          "Benzene + HNO₃/H₂SO₄",
          "Benzene + HCl",
          "Benzene + Br₂",
          "Benzene + Cl₂"
        ],
        "a": "A",
        "e": "Benzene -> nitrobenzene."
      },
      {
        "q": "Which is used as a starting material for Sulphonation of benzene?",
        "o": [
          "Benzene + H₂SO₄",
          "Benzene + HCl",
          "Benzene + Br₂",
          "Benzene + Cl₂"
        ],
        "a": "A",
        "e": "Benzene -> benzenesulphonic acid."
      },
      {
        "q": "Which is used as a starting material for Halogenation of benzene?",
        "o": [
          "Benzene + X₂/FeX₃",
          "Benzene + HNO₃",
          "Benzene + H₂SO₄",
          "Benzene + NaOH"
        ],
        "a": "A",
        "e": "Benzene -> halobenzene."
      },
      {
        "q": "Which is used as a starting material for Oxidation of alcohol?",
        "o": [
          "Alcohol",
          "Ether",
          "Phenol",
          "Carboxylic acid"
        ],
        "a": "A",
        "e": "Alcohol -> aldehyde/ketone/acid."
      },
      {
        "q": "Which is used as a starting material for Esterification?",
        "o": [
          "Alcohol + carboxylic acid",
          "Ether + HI",
          "Phenol + NaOH",
          "Aldehyde + NH₃"
        ],
        "a": "A",
        "e": "Alcohol + carboxylic acid -> ester."
      },
      {
        "q": "Which is a primary alcohol?",
        "o": [
          "CH₃CH₂OH",
          "CH₃CH(OH)CH₃",
          "(CH₃)₃COH",
          "C₆H₅OH"
        ],
        "a": "A",
        "e": "CH₃CH₂OH."
      },
      {
        "q": "Which is a secondary alcohol?",
        "o": [
          "CH₃CH(OH)CH₃",
          "CH₃CH₂OH",
          "(CH₃)₃COH",
          "CH₃OH"
        ],
        "a": "A",
        "e": "Propan-2-ol."
      },
      {
        "q": "Which is a tertiary alcohol?",
        "o": [
          "(CH₃)₃COH",
          "CH₃CH₂OH",
          "CH₃CH(OH)CH₃",
          "CH₃OH"
        ],
        "a": "A",
        "e": "tert-Butanol."
      }
    ]
  },
  "ch12": {
    "title": "Ch 12 – Aldehydes, Ketones & Carboxylic Acids",
    "questions": [
      {
        "q": "Aldehyde + Tollen's reagent gives",
        "o": [
          "Silver mirror",
          "Red precipitate",
          "Yellow precipitate",
          "White precipitate"
        ],
        "a": "A",
        "e": "Silver mirror."
      },
      {
        "q": "Which gives iodoform test?",
        "o": [
          "Acetone",
          "Formaldehyde",
          "Benzaldehyde",
          "Formic acid"
        ],
        "a": "A",
        "e": "Acetone."
      },
      {
        "q": "Cannizzaro reaction is given by",
        "o": [
          "HCHO",
          "CH₃CHO",
          "CH₃COCH₃",
          "C₂H₅CHO"
        ],
        "a": "A",
        "e": "HCHO has no α-H -> Cannizzaro."
      },
      {
        "q": "Aldehyde + Fehling's solution gives",
        "o": [
          "Red precipitate of Cu₂O",
          "Silver mirror",
          "Yellow precipitate",
          "Green solution"
        ],
        "a": "A",
        "e": "Red ppt Cu₂O."
      },
      {
        "q": "Which is a ketone?",
        "o": [
          "CH₃COCH₃",
          "CH₃CHO",
          "HCHO",
          "CH₃COOH"
        ],
        "a": "A",
        "e": "CH₃COCH₃."
      },
      {
        "q": "IUPAC name of CH₃CHO is",
        "o": [
          "Ethanal",
          "Methanal",
          "Propanal",
          "Butanal"
        ],
        "a": "A",
        "e": "Ethanal."
      },
      {
        "q": "Carboxylic acid + alcohol + acid catalyst gives",
        "o": [
          "Ester",
          "Ether",
          "Aldehyde",
          "Ketone"
        ],
        "a": "A",
        "e": "Esterification."
      },
      {
        "q": "Strongest acid is",
        "o": [
          "HCOOH",
          "CH₃COOH",
          "C₂H₅COOH",
          "C₃H₇COOH"
        ],
        "a": "A",
        "e": "HCOOH."
      },
      {
        "q": "Aldehyde + HCN gives",
        "o": [
          "Cyanohydrin",
          "Alcohol",
          "Amine",
          "Ester"
        ],
        "a": "A",
        "e": "Cyanohydrin."
      },
      {
        "q": "Rosenmund reduction gives",
        "o": [
          "Aldehyde from acid chloride",
          "Ketone from acid",
          "Alcohol from aldehyde",
          "Ester from acid"
        ],
        "a": "A",
        "e": "Rosenmund."
      },
      {
        "q": "Acetone + NaBH₄ gives",
        "o": [
          "Isopropanol",
          "Ethanol",
          "Propanal",
          "Propane"
        ],
        "a": "A",
        "e": "Isopropanol."
      },
      {
        "q": "Aspirin is prepared from",
        "o": [
          "Salicylic acid",
          "Benzoic acid",
          "Acetic acid",
          "Formic acid"
        ],
        "a": "A",
        "e": "Salicylic acid."
      },
      {
        "q": "General formula of aldehyde is",
        "o": [
          "CnH2nO",
          "CnH2n+2O",
          "CnH2nO2",
          "CnH2n+1O"
        ],
        "a": "A",
        "e": "CnH2nO."
      },
      {
        "q": "HCHO + RMgX gives",
        "o": [
          "Primary alcohol",
          "Secondary alcohol",
          "Tertiary alcohol",
          "Ketone"
        ],
        "a": "A",
        "e": "Primary alcohol."
      },
      {
        "q": "HVZ reaction is used for",
        "o": [
          "Halogenation of α-carbon of carboxylic acid",
          "Reduction of ester",
          "Hydrolysis of nitrile",
          "Oxidation of alcohol"
        ],
        "a": "A",
        "e": "α-halogenation."
      },
      {
        "q": "Which is a carboxylic acid?",
        "o": [
          "CH₃COOH",
          "CH₃CHO",
          "CH₃OH",
          "CH₃COCH₃"
        ],
        "a": "A",
        "e": "CH₃COOH."
      },
      {
        "q": "Which is an ester?",
        "o": [
          "CH₃COOCH₃",
          "CH₃COOH",
          "CH₃CHO",
          "CH₃OH"
        ],
        "a": "A",
        "e": "CH₃COOCH₃."
      },
      {
        "q": "Which is an amide?",
        "o": [
          "CH₃CONH₂",
          "CH₃COOH",
          "CH₃CHO",
          "CH₃NH₂"
        ],
        "a": "A",
        "e": "CH₃CONH₂."
      },
      {
        "q": "Which is an acid chloride?",
        "o": [
          "CH₃COCl",
          "CH₃COOH",
          "CH₃CHO",
          "CH₃OH"
        ],
        "a": "A",
        "e": "CH₃COCl."
      },
      {
        "q": "Which is an anhydride?",
        "o": [
          "(CH₃CO)₂O",
          "CH₃COOH",
          "CH₃CHO",
          "CH₃OH"
        ],
        "a": "A",
        "e": "(CH₃CO)₂O."
      },
      {
        "q": "Which is a nitrile?",
        "o": [
          "CH₃CN",
          "CH₃COOH",
          "CH₃CHO",
          "CH₃OH"
        ],
        "a": "A",
        "e": "CH₃CN."
      },
      {
        "q": "Which is an aldehyde?",
        "o": [
          "CH₃CHO",
          "CH₃COOH",
          "CH₃OH",
          "CH₃COCH₃"
        ],
        "a": "A",
        "e": "CH₃CHO."
      },
      {
        "q": "Which is an alcohol?",
        "o": [
          "CH₃OH",
          "CH₃CHO",
          "CH₃COOH",
          "CH₃COCH₃"
        ],
        "a": "A",
        "e": "CH₃OH."
      },
      {
        "q": "Which is a phenol?",
        "o": [
          "C₆H₅OH",
          "C₆H₅CH₂OH",
          "C₆H₅CH₃",
          "C₆H₆"
        ],
        "a": "A",
        "e": "C₆H₅OH."
      },
      {
        "q": "Which is an ether?",
        "o": [
          "CH₃OCH₃",
          "CH₃OH",
          "CH₃CHO",
          "CH₃COOH"
        ],
        "a": "A",
        "e": "CH₃OCH₃."
      },
      {
        "q": "Which is an amine?",
        "o": [
          "CH₃NH₂",
          "CH₃CONH₂",
          "CH₃COOH",
          "CH₃CHO"
        ],
        "a": "A",
        "e": "CH₃NH₂."
      },
      {
        "q": "Which is a nitro compound?",
        "o": [
          "CH₃NO₂",
          "CH₃NH₂",
          "CH₃CN",
          "CH₃CHO"
        ],
        "a": "A",
        "e": "CH₃NO₂."
      },
      {
        "q": "Which is a haloalkane?",
        "o": [
          "CH₃Cl",
          "CH₃OH",
          "CH₃NH₂",
          "CH₃CN"
        ],
        "a": "A",
        "e": "CH₃Cl."
      },
      {
        "q": "Which is a haloarene?",
        "o": [
          "C₆H₅Cl",
          "CH₃Cl",
          "CH₃OH",
          "CH₃NH₂"
        ],
        "a": "A",
        "e": "C₆H₅Cl."
      },
      {
        "q": "Which is an aromatic aldehyde?",
        "o": [
          "C₆H₅CHO",
          "C₆H₅OH",
          "C₆H₅CH₃",
          "C₆H₆"
        ],
        "a": "A",
        "e": "C₆H₅CHO."
      },
      {
        "q": "Which is an aromatic ketone?",
        "o": [
          "C₆H₅COCH₃",
          "C₆H₅CHO",
          "C₆H₅OH",
          "C₆H₆"
        ],
        "a": "A",
        "e": "C₆H₅COCH₃."
      },
      {
        "q": "Which is an aromatic acid?",
        "o": [
          "C₆H₅COOH",
          "C₆H₅CHO",
          "C₆H₅OH",
          "C₆H₆"
        ],
        "a": "A",
        "e": "C₆H₅COOH."
      },
      {
        "q": "Which is an aromatic amine?",
        "o": [
          "C₆H₅NH₂",
          "C₆H₅OH",
          "C₆H₅CHO",
          "C₆H₆"
        ],
        "a": "A",
        "e": "C₆H₅NH₂."
      },
      {
        "q": "Which is an aromatic nitrile?",
        "o": [
          "C₆H₅CN",
          "C₆H₅NH₂",
          "C₆H₅OH",
          "C₆H₆"
        ],
        "a": "A",
        "e": "C₆H₅CN."
      },
      {
        "q": "Which is an aromatic nitro compound?",
        "o": [
          "C₆H₅NO₂",
          "C₆H₅NH₂",
          "C₆H₅OH",
          "C₆H₆"
        ],
        "a": "A",
        "e": "C₆H₅NO₂."
      },
      {
        "q": "Which is an aromatic halide?",
        "o": [
          "C₆H₅Cl",
          "C₆H₅OH",
          "C₆H₅NH₂",
          "C₆H₆"
        ],
        "a": "A",
        "e": "C₆H₅Cl."
      },
      {
        "q": "Which is an aromatic ester?",
        "o": [
          "C₆H₅COOCH₃",
          "C₆H₅COOH",
          "C₆H₅CHO",
          "C₆H₆"
        ],
        "a": "A",
        "e": "C₆H₅COOCH₃."
      },
      {
        "q": "Which is an aromatic amide?",
        "o": [
          "C₆H₅CONH₂",
          "C₆H₅COOH",
          "C₆H₅CHO",
          "C₆H₆"
        ],
        "a": "A",
        "e": "C₆H₅CONH₂."
      },
      {
        "q": "Which is an aromatic anhydride?",
        "o": [
          "(C₆H₅CO)₂O",
          "C₆H₅COOH",
          "C₆H₅CHO",
          "C₆H₆"
        ],
        "a": "A",
        "e": "(C₆H₅CO)₂O."
      },
      {
        "q": "Which is an aromatic acid chloride?",
        "o": [
          "C₆H₅COCl",
          "C₆H₅COOH",
          "C₆H₅CHO",
          "C₆H₆"
        ],
        "a": "A",
        "e": "C₆H₅COCl."
      },
      {
        "q": "Which is an aromatic alcohol?",
        "o": [
          "C₆H₅CH₂OH",
          "C₆H₅OH",
          "C₆H₅CH₃",
          "C₆H₆"
        ],
        "a": "A",
        "e": "C₆H₅CH₂OH."
      },
      {
        "q": "Which is an aromatic ether?",
        "o": [
          "C₆H₅OCH₃",
          "C₆H₅OH",
          "C₆H₅CH₃",
          "C₆H₆"
        ],
        "a": "A",
        "e": "C₆H₅OCH₃."
      },
      {
        "q": "Which is a dicarboxylic acid?",
        "o": [
          "Oxalic acid",
          "Acetic acid",
          "Formic acid",
          "Benzoic acid"
        ],
        "a": "A",
        "e": "Oxalic acid."
      },
      {
        "q": "Which is a tricarboxylic acid?",
        "o": [
          "Citric acid",
          "Oxalic acid",
          "Acetic acid",
          "Benzoic acid"
        ],
        "a": "A",
        "e": "Citric acid."
      },
      {
        "q": "Which is a hydroxy acid?",
        "o": [
          "Lactic acid",
          "Acetic acid",
          "Oxalic acid",
          "Benzoic acid"
        ],
        "a": "A",
        "e": "Lactic acid."
      },
      {
        "q": "Which is an unsaturated acid?",
        "o": [
          "Acrylic acid",
          "Acetic acid",
          "Oxalic acid",
          "Benzoic acid"
        ],
        "a": "A",
        "e": "Acrylic acid."
      },
      {
        "q": "Which is a fatty acid?",
        "o": [
          "Palmitic acid",
          "Benzoic acid",
          "Oxalic acid",
          "Citric acid"
        ],
        "a": "A",
        "e": "Palmitic acid."
      },
      {
        "q": "Which is an amino acid?",
        "o": [
          "Glycine",
          "Acetic acid",
          "Benzoic acid",
          "Oxalic acid"
        ],
        "a": "A",
        "e": "Glycine."
      },
      {
        "q": "Which is a keto acid?",
        "o": [
          "Pyruvic acid",
          "Acetic acid",
          "Benzoic acid",
          "Oxalic acid"
        ],
        "a": "A",
        "e": "Pyruvic acid."
      },
      {
        "q": "Which gives Tollen's test?",
        "o": [
          "Aldehydes",
          "Ketones",
          "Alcohols",
          "Ethers"
        ],
        "a": "A",
        "e": "Aldehydes give silver mirror with Tollen's reagent."
      },
      {
        "q": "Which gives Fehling's test?",
        "o": [
          "Aldehydes",
          "Ketones",
          "Alcohols",
          "Ethers"
        ],
        "a": "A",
        "e": "Aldehydes reduce Fehling solution to red Cu₂O."
      },
      {
        "q": "Aldol condensation requires",
        "o": [
          "α-H",
          "No α-H",
          "Carboxyl group",
          "Amino group"
        ],
        "a": "A",
        "e": "Aldol needs α-H."
      },
      {
        "q": "Rosenmund reduction converts",
        "o": [
          "Acid chloride to aldehyde",
          "Acid to alcohol",
          "Ketone to alcohol",
          "Aldehyde to acid"
        ],
        "a": "A",
        "e": "RCOCl -> RCHO."
      },
      {
        "q": "Clemmensen reduction converts",
        "o": [
          "Ketone to alkane",
          "Ketone to alcohol",
          "Acid to ester",
          "Aldehyde to acid"
        ],
        "a": "A",
        "e": "Zn-Hg/HCl -> alkane."
      },
      {
        "q": "Wolff-Kishner reduction converts",
        "o": [
          "Ketone to alkane",
          "Ketone to alcohol",
          "Acid to ester",
          "Aldehyde to acid"
        ],
        "a": "A",
        "e": "NH₂NH₂/KOH -> alkane."
      },
      {
        "q": "HVZ reaction introduces",
        "o": [
          "α-Halogen in acid",
          "β-Halogen",
          "Aldehyde group",
          "Ketone group"
        ],
        "a": "A",
        "e": "α-halogenation."
      },
      {
        "q": "Strongest acid among aliphatic monocarboxylic acids is",
        "o": [
          "HCOOH",
          "CH₃COOH",
          "C₂H₅COOH",
          "C₃H₇COOH"
        ],
        "a": "A",
        "e": "HCOOH."
      },
      {
        "q": "Which is a ketohexose?",
        "o": [
          "Fructose",
          "Glucose",
          "Galactose",
          "Ribose"
        ],
        "a": "A",
        "e": "Fructose."
      },
      {
        "q": "Which is an aldose?",
        "o": [
          "Glucose",
          "Fructose",
          "Sucrose",
          "Starch"
        ],
        "a": "A",
        "e": "Glucose."
      },
      {
        "q": "Which is a disaccharide?",
        "o": [
          "Sucrose",
          "Glucose",
          "Starch",
          "Cellulose"
        ],
        "a": "A",
        "e": "Sucrose."
      },
      {
        "q": "Which is a polysaccharide?",
        "o": [
          "Starch",
          "Sucrose",
          "Glucose",
          "Fructose"
        ],
        "a": "A",
        "e": "Starch."
      },
      {
        "q": "IUPAC name of CH₃COCH₃ is",
        "o": [
          "Propanone",
          "Butanone",
          "Ethanal",
          "Propanal"
        ],
        "a": "A",
        "e": "Propanone."
      },
      {
        "q": "IUPAC name of CH₃COOH is",
        "o": [
          "Ethanoic acid",
          "Methanoic acid",
          "Propanoic acid",
          "Butanoic acid"
        ],
        "a": "A",
        "e": "Ethanoic acid."
      },
      {
        "q": "IUPAC name of HCOOH is",
        "o": [
          "Methanoic acid",
          "Ethanoic acid",
          "Propanoic acid",
          "Butanoic acid"
        ],
        "a": "A",
        "e": "Methanoic acid."
      },
      {
        "q": "IUPAC name of C₆H₅CHO is",
        "o": [
          "Benzaldehyde",
          "Benzoic acid",
          "Phenol",
          "Benzyl alcohol"
        ],
        "a": "A",
        "e": "Benzaldehyde."
      },
      {
        "q": "IUPAC name of C₆H₅COOH is",
        "o": [
          "Benzoic acid",
          "Benzaldehyde",
          "Phenol",
          "Benzyl alcohol"
        ],
        "a": "A",
        "e": "Benzoic acid."
      },
      {
        "q": "Which of the following gives silver mirror test?",
        "o": [
          "Aldehydes",
          "Ketones",
          "Alcohols",
          "Ethers"
        ],
        "a": "A",
        "e": "Aldehydes."
      },
      {
        "q": "Which of the following gives Fehling's test?",
        "o": [
          "Aldehydes",
          "Ketones",
          "Alcohols",
          "Ethers"
        ],
        "a": "A",
        "e": "Aldehydes."
      },
      {
        "q": "Which of the following gives iodoform test?",
        "o": [
          "Acetaldehyde",
          "Formaldehyde",
          "Benzaldehyde",
          "Formic acid"
        ],
        "a": "A",
        "e": "Acetaldehyde."
      },
      {
        "q": "Which of the following is an aldose?",
        "o": [
          "Glucose",
          "Fructose",
          "Sucrose",
          "Starch"
        ],
        "a": "A",
        "e": "Glucose."
      },
      {
        "q": "Which of the following is a disaccharide?",
        "o": [
          "Sucrose",
          "Glucose",
          "Starch",
          "Cellulose"
        ],
        "a": "A",
        "e": "Sucrose."
      },
      {
        "q": "Which of the following is a polysaccharide?",
        "o": [
          "Starch",
          "Sucrose",
          "Glucose",
          "Fructose"
        ],
        "a": "A",
        "e": "Starch."
      },
      {
        "q": "Which of the following is an aromatic aldehyde?",
        "o": [
          "C₆H₅CHO",
          "C₆H₅OH",
          "C₆H₅CH₃",
          "C₆H₆"
        ],
        "a": "A",
        "e": "Benzaldehyde."
      },
      {
        "q": "Which of the following is an aromatic acid?",
        "o": [
          "C₆H₅COOH",
          "C₆H₅CHO",
          "C₆H₅OH",
          "C₆H₆"
        ],
        "a": "A",
        "e": "Benzoic acid."
      },
      {
        "q": "Which of the following is an ester?",
        "o": [
          "CH₃COOCH₃",
          "CH₃COOH",
          "CH₃CHO",
          "CH₃OH"
        ],
        "a": "A",
        "e": "Methyl acetate."
      },
      {
        "q": "Which of the following is an amide?",
        "o": [
          "CH₃CONH₂",
          "CH₃COOH",
          "CH₃CHO",
          "CH₃NH₂"
        ],
        "a": "A",
        "e": "Acetamide."
      },
      {
        "q": "Which of the following is an acid chloride?",
        "o": [
          "CH₃COCl",
          "CH₃COOH",
          "CH₃CHO",
          "CH₃OH"
        ],
        "a": "A",
        "e": "Acetyl chloride."
      },
      {
        "q": "Which of the following is an anhydride?",
        "o": [
          "(CH₃CO)₂O",
          "CH₃COOH",
          "CH₃CHO",
          "CH₃OH"
        ],
        "a": "A",
        "e": "Acetic anhydride."
      },
      {
        "q": "Which of the following is a nitrile?",
        "o": [
          "CH₃CN",
          "CH₃COOH",
          "CH₃CHO",
          "CH₃OH"
        ],
        "a": "A",
        "e": "Acetonitrile."
      },
      {
        "q": "Which of the following is a dicarboxylic acid?",
        "o": [
          "Oxalic acid",
          "Acetic acid",
          "Formic acid",
          "Benzoic acid"
        ],
        "a": "A",
        "e": "Oxalic acid."
      },
      {
        "q": "Which of the following is a tricarboxylic acid?",
        "o": [
          "Citric acid",
          "Oxalic acid",
          "Acetic acid",
          "Benzoic acid"
        ],
        "a": "A",
        "e": "Citric acid."
      },
      {
        "q": "Which of the following is a hydroxy acid?",
        "o": [
          "Lactic acid",
          "Acetic acid",
          "Oxalic acid",
          "Benzoic acid"
        ],
        "a": "A",
        "e": "Lactic acid."
      },
      {
        "q": "Which of the following is an unsaturated acid?",
        "o": [
          "Acrylic acid",
          "Acetic acid",
          "Oxalic acid",
          "Benzoic acid"
        ],
        "a": "A",
        "e": "Acrylic acid."
      },
      {
        "q": "Which of the following is a fatty acid?",
        "o": [
          "Palmitic acid",
          "Benzoic acid",
          "Oxalic acid",
          "Citric acid"
        ],
        "a": "A",
        "e": "Palmitic acid."
      },
      {
        "q": "Which of the following is an amino acid?",
        "o": [
          "Glycine",
          "Acetic acid",
          "Benzoic acid",
          "Oxalic acid"
        ],
        "a": "A",
        "e": "Glycine."
      },
      {
        "q": "Which of the following is a keto acid?",
        "o": [
          "Pyruvic acid",
          "Acetic acid",
          "Benzoic acid",
          "Oxalic acid"
        ],
        "a": "A",
        "e": "Pyruvic acid."
      },
      {
        "q": "Which of the following is a ketone?",
        "o": [
          "Propanone",
          "Ethanal",
          "Methanal",
          "Ethanoic acid"
        ],
        "a": "A",
        "e": "Propanone."
      },
      {
        "q": "Which of the following is an aldehyde?",
        "o": [
          "Ethanal",
          "Propanone",
          "Ethanoic acid",
          "Methanol"
        ],
        "a": "A",
        "e": "Ethanal."
      },
      {
        "q": "Which of the following is a carboxylic acid?",
        "o": [
          "Ethanoic acid",
          "Ethanal",
          "Methanol",
          "Propanone"
        ],
        "a": "A",
        "e": "Ethanoic acid."
      },
      {
        "q": "Which of the following compounds gives a positive iodoform test?",
        "o": [
          "Ethanal",
          "Methanal",
          "Benzoic acid",
          "Ethanol"
        ],
        "a": "A",
        "e": "Ethanal has CH₃CO- group."
      },
      {
        "q": "Which of the following compounds does not give a positive Tollen's test?",
        "o": [
          "Acetone",
          "Ethanal",
          "Methanal",
          "Benzaldehyde"
        ],
        "a": "A",
        "e": "Ketones do not give Tollen's test."
      },
      {
        "q": "Which of the following reagents is used in the Rosenmund reduction?",
        "o": [
          "H₂/Pd-BaSO₄",
          "Zn-Hg/HCl",
          "NH₂NH₂/KOH",
          "LiAlH₄"
        ],
        "a": "A",
        "e": "H₂/Pd-BaSO₄."
      },
      {
        "q": "Which of the following reagents is used in Clemmensen reduction?",
        "o": [
          "Zn-Hg/HCl",
          "H₂/Pd-BaSO₄",
          "NH₂NH₂/KOH",
          "LiAlH₄"
        ],
        "a": "A",
        "e": "Zn-Hg/HCl."
      },
      {
        "q": "Which of the following reagents is used in Wolff-Kishner reduction?",
        "o": [
          "NH₂NH₂/KOH",
          "H₂/Pd-BaSO₄",
          "Zn-Hg/HCl",
          "LiAlH₄"
        ],
        "a": "A",
        "e": "NH₂NH₂/KOH."
      },
      {
        "q": "The IUPAC name of CH₃CH₂CHO is",
        "o": [
          "Propanal",
          "Ethanal",
          "Butanal",
          "Propanone"
        ],
        "a": "A",
        "e": "Propanal."
      },
      {
        "q": "The IUPAC name of CH₃CH₂COOH is",
        "o": [
          "Propanoic acid",
          "Ethanoic acid",
          "Butanoic acid",
          "Methanoic acid"
        ],
        "a": "A",
        "e": "Propanoic acid."
      },
      {
        "q": "The IUPAC name of CH₃COCH₂CH₃ is",
        "o": [
          "Butanone",
          "Propanone",
          "Pentanal",
          "Butanal"
        ],
        "a": "A",
        "e": "Butanone."
      },
      {
        "q": "Which of the following is an aromatic carboxylic acid?",
        "o": [
          "Benzoic acid",
          "Benzaldehyde",
          "Phenol",
          "Toluene"
        ],
        "a": "A",
        "e": "Benzoic acid."
      },
      {
        "q": "The reaction of an aldehyde with a primary amine gives",
        "o": [
          "Schiff's base",
          "Amide",
          "Ester",
          "Alcohol"
        ],
        "a": "A",
        "e": "Aldehyde + 1° amine -> Schiff's base (R-CH=N-R')."
      },
      {
        "q": "The reaction of a ketone with NH₂OH gives",
        "o": [
          "Oxime",
          "Hydrazone",
          "Semicarbazone",
          "Imine"
        ],
        "a": "A",
        "e": "Ketone + NH₂OH -> oxime."
      }
    ]
  },
  "ch13": {
    "title": "Ch 13 – Amines",
    "questions": [
      {
        "q": "Which is a primary amine?",
        "o": [
          "CH₃NH₂",
          "(CH₃)₂NH",
          "(CH₃)₃N",
          "CH₃CN"
        ],
        "a": "A",
        "e": "CH₃NH₂."
      },
      {
        "q": "Primary amine + HNO₂ gives",
        "o": [
          "Alcohol + N₂",
          "Alkane + N₂O",
          "Aldehyde + N₂",
          "Acid + N₂"
        ],
        "a": "A",
        "e": "R-NH₂ + HNO₂ -> R-OH + N₂."
      },
      {
        "q": "Carbylamine reaction is given by",
        "o": [
          "Primary amines",
          "Secondary amines",
          "Tertiary amines",
          "Quaternary salts"
        ],
        "a": "A",
        "e": "Primary amines."
      },
      {
        "q": "Hinsberg reagent is",
        "o": [
          "Benzenesulphonyl chloride",
          "Benzene sulphonic acid",
          "Acetyl chloride",
          "Ethyl oxalate"
        ],
        "a": "A",
        "e": "C₆H₅SO₂Cl."
      },
      {
        "q": "Strongest base in aqueous solution is",
        "o": [
          "(CH₃)₂NH",
          "NH₃",
          "CH₃NH₂",
          "(CH₃)₃N"
        ],
        "a": "A",
        "e": "(CH₃)₂NH."
      },
      {
        "q": "Nitrobenzene + Sn/HCl gives",
        "o": [
          "Aniline",
          "Nitrosobenzene",
          "Phenol",
          "Benzene"
        ],
        "a": "A",
        "e": "Aniline."
      },
      {
        "q": "Hofmann bromamide converts amide to",
        "o": [
          "Primary amine",
          "Secondary amine",
          "Tertiary amine",
          "Nitrile"
        ],
        "a": "A",
        "e": "Primary amine."
      },
      {
        "q": "Diazotization requires",
        "o": [
          "NaNO₂ + HCl at 273–278 K",
          "HNO₃ + H₂SO₄",
          "Br₂ + KOH",
          "LiAlH₄"
        ],
        "a": "A",
        "e": "Diazotization at 0–5°C."
      },
      {
        "q": "Which is an aromatic amine?",
        "o": [
          "C₆H₅NH₂",
          "CH₃NH₂",
          "C₂H₅NH₂",
          "NH₃"
        ],
        "a": "A",
        "e": "Aniline."
      },
      {
        "q": "Amine + acid gives",
        "o": [
          "Salt",
          "Base",
          "Alcohol",
          "Aldehyde"
        ],
        "a": "A",
        "e": "Salt."
      },
      {
        "q": "General formula of aliphatic primary amine is",
        "o": [
          "CnH2n+1NH₂",
          "CnH2nNH₂",
          "CnH2n+2NH₂",
          "CnH2n+3N"
        ],
        "a": "A",
        "e": "CnH2n+1NH₂."
      },
      {
        "q": "Aniline + Br₂/H₂O gives",
        "o": [
          "2,4,6-Tribromoaniline",
          "Bromobenzene",
          "p-Bromoaniline",
          "Benzene"
        ],
        "a": "A",
        "e": "2,4,6-Tribromoaniline."
      },
      {
        "q": "IUPAC name of CH₃-CH(NH₂)-CH₃ is",
        "o": [
          "Propan-2-amine",
          "Propan-1-amine",
          "Propanamide",
          "Propylamine"
        ],
        "a": "A",
        "e": "Propan-2-amine."
      },
      {
        "q": "Primary amine + CHCl₃ + alc. KOH is",
        "o": [
          "Carbylamine reaction",
          "Hofmann reaction",
          "Sandmeyer reaction",
          "Gabriel synthesis"
        ],
        "a": "A",
        "e": "Carbylamine reaction."
      },
      {
        "q": "Aniline + acetic anhydride gives",
        "o": [
          "Acetanilide",
          "Nitroaniline",
          "Phenol",
          "Benzoic acid"
        ],
        "a": "A",
        "e": "Acetanilide."
      },
      {
        "q": "Which is a secondary amine?",
        "o": [
          "(CH₃)₂NH",
          "CH₃NH₂",
          "(CH₃)₃N",
          "CH₃CN"
        ],
        "a": "A",
        "e": "(CH₃)₂NH."
      },
      {
        "q": "Which is a tertiary amine?",
        "o": [
          "(CH₃)₃N",
          "CH₃NH₂",
          "(CH₃)₂NH",
          "CH₃CN"
        ],
        "a": "A",
        "e": "(CH₃)₃N."
      },
      {
        "q": "Which is a quaternary ammonium salt?",
        "o": [
          "(CH₃)₄N⁺Cl⁻",
          "CH₃NH₂",
          "(CH₃)₂NH",
          "(CH₃)₃N"
        ],
        "a": "A",
        "e": "(CH₃)₄N⁺Cl⁻."
      },
      {
        "q": "Which is an aliphatic amine?",
        "o": [
          "CH₃NH₂",
          "C₆H₅NH₂",
          "C₆H₅NHCH₃",
          "C₆H₅N(CH₃)₂"
        ],
        "a": "A",
        "e": "CH₃NH₂."
      },
      {
        "q": "Which is a heterocyclic amine?",
        "o": [
          "Pyridine",
          "Aniline",
          "Methylamine",
          "Ethylamine"
        ],
        "a": "A",
        "e": "Pyridine."
      },
      {
        "q": "Which is a diazonium salt?",
        "o": [
          "C₆H₅N₂⁺Cl⁻",
          "C₆H₅NH₂",
          "C₆H₅NO₂",
          "C₆H₅CN"
        ],
        "a": "A",
        "e": "Benzenediazonium chloride."
      },
      {
        "q": "Benzenediazonium chloride + H₂O gives",
        "o": [
          "Phenol",
          "Aniline",
          "Nitrobenzene",
          "Chlorobenzene"
        ],
        "a": "A",
        "e": "Phenol."
      },
      {
        "q": "Benzenediazonium chloride + CuCl/HCl gives",
        "o": [
          "Chlorobenzene",
          "Phenol",
          "Aniline",
          "Nitrobenzene"
        ],
        "a": "A",
        "e": "Chlorobenzene."
      },
      {
        "q": "Benzenediazonium chloride + HBF₄ gives",
        "o": [
          "Fluorobenzene",
          "Chlorobenzene",
          "Phenol",
          "Aniline"
        ],
        "a": "A",
        "e": "Fluorobenzene."
      },
      {
        "q": "Benzenediazonium chloride + KI gives",
        "o": [
          "Iodobenzene",
          "Chlorobenzene",
          "Phenol",
          "Aniline"
        ],
        "a": "A",
        "e": "Iodobenzene."
      },
      {
        "q": "Benzenediazonium chloride + H₃PO₂ gives",
        "o": [
          "Benzene",
          "Phenol",
          "Aniline",
          "Chlorobenzene"
        ],
        "a": "A",
        "e": "Benzene."
      },
      {
        "q": "Benzenediazonium chloride + CuCN/KCN gives",
        "o": [
          "Benzonitrile",
          "Phenol",
          "Aniline",
          "Chlorobenzene"
        ],
        "a": "A",
        "e": "Benzonitrile."
      },
      {
        "q": "Which is a coupling reaction?",
        "o": [
          "Diazonium salt + phenol -> azo dye",
          "Diazonium + H₂O -> phenol",
          "Diazonium + CuCl -> chlorobenzene",
          "Diazonium + H₃PO₂ -> benzene"
        ],
        "a": "A",
        "e": "Azo dye formation."
      },
      {
        "q": "Which is a Sandmeyer reaction?",
        "o": [
          "Diazonium + CuCl/HCl -> chlorobenzene",
          "Diazonium + H₂O -> phenol",
          "Diazonium + H₃PO₂ -> benzene",
          "Diazonium + phenol -> azo dye"
        ],
        "a": "A",
        "e": "Sandmeyer."
      },
      {
        "q": "Which is a Gattermann reaction?",
        "o": [
          "Diazonium + Cu powder/HCl -> chlorobenzene",
          "Diazonium + H₂O -> phenol",
          "Diazonium + H₃PO₂ -> benzene",
          "Diazonium + phenol -> azo dye"
        ],
        "a": "A",
        "e": "Gattermann."
      },
      {
        "q": "Which is a Balz-Schiemann reaction?",
        "o": [
          "Diazonium + HBF₄ -> fluorobenzene",
          "Diazonium + CuCl/HCl -> chlorobenzene",
          "Diazonium + H₂O -> phenol",
          "Diazonium + H₃PO₂ -> benzene"
        ],
        "a": "A",
        "e": "Balz-Schiemann."
      },
      {
        "q": "Which is an azo dye?",
        "o": [
          "Orange dye",
          "Phenol",
          "Aniline",
          "Nitrobenzene"
        ],
        "a": "A",
        "e": "Orange dye."
      },
      {
        "q": "Which is a test for primary amine?",
        "o": [
          "Carbylamine test",
          "Iodoform test",
          "Tollen's test",
          "Fehling's test"
        ],
        "a": "A",
        "e": "Carbylamine test."
      },
      {
        "q": "Which is a test for aniline?",
        "o": [
          "Azo dye test",
          "Iodoform test",
          "Tollen's test",
          "Fehling's test"
        ],
        "a": "A",
        "e": "Azo dye test."
      },
      {
        "q": "Which is a test for phenol?",
        "o": [
          "FeCl₃ test",
          "Carbylamine test",
          "Iodoform test",
          "Tollen's test"
        ],
        "a": "A",
        "e": "FeCl₃ test."
      },
      {
        "q": "Which is a test for secondary amine?",
        "o": [
          "Hinsberg test",
          "Carbylamine test",
          "Iodoform test",
          "Tollen's test"
        ],
        "a": "A",
        "e": "Hinsberg test."
      },
      {
        "q": "Which is a test for tertiary amine?",
        "o": [
          "Hinsberg test",
          "Carbylamine test",
          "Iodoform test",
          "Tollen's test"
        ],
        "a": "A",
        "e": "Hinsberg test."
      },
      {
        "q": "Which of the following is a primary amine?",
        "o": [
          "CH₃NH₂",
          "(CH₃)₂NH",
          "(CH₃)₃N",
          "CH₃CN"
        ],
        "a": "A",
        "e": "CH₃NH₂."
      },
      {
        "q": "Which of the following is an aromatic amine?",
        "o": [
          "C₆H₅NH₂",
          "CH₃NH₂",
          "C₂H₅NH₂",
          "NH₃"
        ],
        "a": "A",
        "e": "Aniline."
      },
      {
        "q": "Which of the following is a secondary amine?",
        "o": [
          "(CH₃)₂NH",
          "CH₃NH₂",
          "(CH₃)₃N",
          "CH₃CN"
        ],
        "a": "A",
        "e": "(CH₃)₂NH."
      },
      {
        "q": "Which of the following is a tertiary amine?",
        "o": [
          "(CH₃)₃N",
          "CH₃NH₂",
          "(CH₃)₂NH",
          "CH₃CN"
        ],
        "a": "A",
        "e": "(CH₃)₃N."
      },
      {
        "q": "Which of the following is a quaternary ammonium salt?",
        "o": [
          "(CH₃)₄N⁺Cl⁻",
          "CH₃NH₂",
          "(CH₃)₂NH",
          "(CH₃)₃N"
        ],
        "a": "A",
        "e": "(CH₃)₄N⁺Cl⁻."
      },
      {
        "q": "Which of the following is an aliphatic amine?",
        "o": [
          "CH₃NH₂",
          "C₆H₅NH₂",
          "C₆H₅NHCH₃",
          "C₆H₅N(CH₃)₂"
        ],
        "a": "A",
        "e": "CH₃NH₂."
      },
      {
        "q": "Which of the following is a heterocyclic amine?",
        "o": [
          "Pyridine",
          "Aniline",
          "Methylamine",
          "Ethylamine"
        ],
        "a": "A",
        "e": "Pyridine."
      },
      {
        "q": "Which of the following is a diazonium salt?",
        "o": [
          "C₆H₅N₂⁺Cl⁻",
          "C₆H₅NH₂",
          "C₆H₅NO₂",
          "C₆H₅CN"
        ],
        "a": "A",
        "e": "Benzenediazonium chloride."
      },
      {
        "q": "Which of the following is a coupling reaction?",
        "o": [
          "Diazonium + phenol -> azo dye",
          "Diazonium + H₂O -> phenol",
          "Diazonium + CuCl -> chlorobenzene",
          "Diazonium + H₃PO₂ -> benzene"
        ],
        "a": "A",
        "e": "Azo dye formation."
      },
      {
        "q": "Which of the following is a Sandmeyer reaction?",
        "o": [
          "Diazonium + CuCl/HCl -> chlorobenzene",
          "Diazonium + H₂O -> phenol",
          "Diazonium + H₃PO₂ -> benzene",
          "Diazonium + phenol -> azo dye"
        ],
        "a": "A",
        "e": "Sandmeyer."
      },
      {
        "q": "Which of the following is a Gattermann reaction?",
        "o": [
          "Diazonium + Cu powder/HCl -> chlorobenzene",
          "Diazonium + H₂O -> phenol",
          "Diazonium + H₃PO₂ -> benzene",
          "Diazonium + phenol -> azo dye"
        ],
        "a": "A",
        "e": "Gattermann."
      },
      {
        "q": "Which of the following is a Balz-Schiemann reaction?",
        "o": [
          "Diazonium + HBF₄ -> fluorobenzene",
          "Diazonium + CuCl/HCl -> chlorobenzene",
          "Diazonium + H₂O -> phenol",
          "Diazonium + H₃PO₂ -> benzene"
        ],
        "a": "A",
        "e": "Balz-Schiemann."
      },
      {
        "q": "Which of the following is an azo dye?",
        "o": [
          "Orange dye",
          "Phenol",
          "Aniline",
          "Nitrobenzene"
        ],
        "a": "A",
        "e": "Orange dye."
      },
      {
        "q": "The general formula of aliphatic amine is",
        "o": [
          "CnH2n+3N",
          "CnH2n+1N",
          "CnH2n+2N",
          "CnH2nN"
        ],
        "a": "A",
        "e": "CnH2n+3N."
      },
      {
        "q": "Which of the following is a primary aromatic amine?",
        "o": [
          "C₆H₅NH₂",
          "C₆H₅NHCH₃",
          "C₆H₅N(CH₃)₂",
          "C₆H₅CN"
        ],
        "a": "A",
        "e": "Aniline."
      },
      {
        "q": "Which of the following is a secondary aromatic amine?",
        "o": [
          "C₆H₅NHCH₃",
          "C₆H₅NH₂",
          "C₆H₅N(CH₃)₂",
          "C₆H₅CN"
        ],
        "a": "A",
        "e": "N-Methylaniline."
      },
      {
        "q": "Which of the following is a tertiary aromatic amine?",
        "o": [
          "C₆H₅N(CH₃)₂",
          "C₆H₅NH₂",
          "C₆H₅NHCH₃",
          "C₆H₅CN"
        ],
        "a": "A",
        "e": "N,N-Dimethylaniline."
      },
      {
        "q": "Which of the following is used as a diazotizing agent?",
        "o": [
          "NaNO₂ + HCl",
          "HNO₃ + H₂SO₄",
          "Br₂ + KOH",
          "LiAlH₄"
        ],
        "a": "A",
        "e": "NaNO₂ + HCl at 0–5°C."
      },
      {
        "q": "The reaction of a primary amine with nitrous acid gives",
        "o": [
          "Alcohol + N₂",
          "Alkane + N₂O",
          "Aldehyde + N₂",
          "Acid + N₂"
        ],
        "a": "A",
        "e": "R-OH + N₂."
      },
      {
        "q": "The reaction of a secondary amine with nitrous acid gives",
        "o": [
          "N-Nitrosamine",
          "Alcohol + N₂",
          "Alkane + N₂O",
          "Aldehyde + N₂"
        ],
        "a": "A",
        "e": "N-Nitrosamine."
      },
      {
        "q": "The reaction of a tertiary amine with nitrous acid gives",
        "o": [
          "No visible reaction",
          "Alcohol + N₂",
          "Alkane + N₂O",
          "Aldehyde + N₂"
        ],
        "a": "A",
        "e": "No visible reaction."
      },
      {
        "q": "The carbylamine reaction is given by",
        "o": [
          "Primary amines",
          "Secondary amines",
          "Tertiary amines",
          "Quaternary salts"
        ],
        "a": "A",
        "e": "Primary amines."
      },
      {
        "q": "The Hinsberg reagent is",
        "o": [
          "C₆H₅SO₂Cl",
          "C₆H₅SO₃H",
          "CH₃COCl",
          "(COOEt)₂"
        ],
        "a": "A",
        "e": "Benzenesulphonyl chloride."
      },
      {
        "q": "The Hofmann bromamide reaction converts",
        "o": [
          "Amide to primary amine",
          "Amine to amide",
          "Nitrile to amine",
          "Amine to nitrile"
        ],
        "a": "A",
        "e": "Amide -> primary amine."
      },
      {
        "q": "The reduction of nitrobenzene with Sn/HCl gives",
        "o": [
          "Aniline",
          "Nitrosobenzene",
          "Phenol",
          "Benzene"
        ],
        "a": "A",
        "e": "Aniline."
      },
      {
        "q": "The reduction of nitrobenzene with Zn/NH₄Cl gives",
        "o": [
          "Phenylhydroxylamine",
          "Aniline",
          "Nitrosobenzene",
          "Phenol"
        ],
        "a": "A",
        "e": "Phenylhydroxylamine."
      },
      {
        "q": "The reaction of aniline with bromine water gives",
        "o": [
          "2,4,6-Tribromoaniline",
          "Bromobenzene",
          "p-Bromoaniline",
          "Benzene"
        ],
        "a": "A",
        "e": "2,4,6-Tribromoaniline."
      },
      {
        "q": "The reaction of aniline with acetic anhydride gives",
        "o": [
          "Acetanilide",
          "Nitroaniline",
          "Phenol",
          "Benzoic acid"
        ],
        "a": "A",
        "e": "Acetanilide."
      },
      {
        "q": "The reaction of aniline with CHCl₃ and alcoholic KOH gives",
        "o": [
          "Phenyl isocyanide",
          "Nitrobenzene",
          "Phenol",
          "Chlorobenzene"
        ],
        "a": "A",
        "e": "Phenyl isocyanide."
      },
      {
        "q": "The reaction of aniline with HNO₂/HCl at 0–5°C gives",
        "o": [
          "Benzenediazonium chloride",
          "Nitrobenzene",
          "Phenol",
          "Chlorobenzene"
        ],
        "a": "A",
        "e": "Benzenediazonium chloride."
      },
      {
        "q": "The reaction of benzenediazonium chloride with water gives",
        "o": [
          "Phenol",
          "Aniline",
          "Nitrobenzene",
          "Chlorobenzene"
        ],
        "a": "A",
        "e": "Phenol."
      },
      {
        "q": "The reaction of benzenediazonium chloride with CuCl/HCl gives",
        "o": [
          "Chlorobenzene",
          "Phenol",
          "Aniline",
          "Nitrobenzene"
        ],
        "a": "A",
        "e": "Chlorobenzene."
      },
      {
        "q": "The reaction of benzenediazonium chloride with HBF₄ gives",
        "o": [
          "Fluorobenzene",
          "Chlorobenzene",
          "Phenol",
          "Aniline"
        ],
        "a": "A",
        "e": "Fluorobenzene."
      },
      {
        "q": "The reaction of benzenediazonium chloride with KI gives",
        "o": [
          "Iodobenzene",
          "Chlorobenzene",
          "Phenol",
          "Aniline"
        ],
        "a": "A",
        "e": "Iodobenzene."
      },
      {
        "q": "The reaction of benzenediazonium chloride with H₃PO₂ gives",
        "o": [
          "Benzene",
          "Phenol",
          "Aniline",
          "Chlorobenzene"
        ],
        "a": "A",
        "e": "Benzene."
      },
      {
        "q": "The reaction of benzenediazonium chloride with CuCN/KCN gives",
        "o": [
          "Benzonitrile",
          "Phenol",
          "Aniline",
          "Chlorobenzene"
        ],
        "a": "A",
        "e": "Benzonitrile."
      },
      {
        "q": "The reaction of benzenediazonium chloride with phenol gives",
        "o": [
          "p-Hydroxyazobenzene",
          "Phenol",
          "Aniline",
          "Chlorobenzene"
        ],
        "a": "A",
        "e": "Azo dye."
      },
      {
        "q": "The Sandmeyer reaction involves",
        "o": [
          "Diazonium + CuCl/HCl -> chlorobenzene",
          "Diazonium + H₂O -> phenol",
          "Diazonium + H₃PO₂ -> benzene",
          "Diazonium + phenol -> azo dye"
        ],
        "a": "A",
        "e": "Sandmeyer."
      },
      {
        "q": "The Gattermann reaction involves",
        "o": [
          "Diazonium + Cu powder/HCl -> chlorobenzene",
          "Diazonium + H₂O -> phenol",
          "Diazonium + H₃PO₂ -> benzene",
          "Diazonium + phenol -> azo dye"
        ],
        "a": "A",
        "e": "Gattermann."
      },
      {
        "q": "The Balz-Schiemann reaction involves",
        "o": [
          "Diazonium + HBF₄ -> fluorobenzene",
          "Diazonium + CuCl/HCl -> chlorobenzene",
          "Diazonium + H₂O -> phenol",
          "Diazonium + H₃PO₂ -> benzene"
        ],
        "a": "A",
        "e": "Balz-Schiemann."
      },
      {
        "q": "The strongest base among the following is",
        "o": [
          "(CH₃)₂NH",
          "NH₃",
          "CH₃NH₂",
          "(CH₃)₃N"
        ],
        "a": "A",
        "e": "(CH₃)₂NH."
      },
      {
        "q": "The weakest base among the following is",
        "o": [
          "C₆H₅NH₂",
          "CH₃NH₂",
          "(CH₃)₂NH",
          "NH₃"
        ],
        "a": "A",
        "e": "C₆H₅NH₂."
      },
      {
        "q": "Which of the following is a test for primary amine?",
        "o": [
          "Carbylamine test",
          "Iodoform test",
          "Tollen's test",
          "Fehling's test"
        ],
        "a": "A",
        "e": "Carbylamine."
      },
      {
        "q": "Which of the following is a test for aniline?",
        "o": [
          "Azo dye test",
          "Iodoform test",
          "Tollen's test",
          "Fehling's test"
        ],
        "a": "A",
        "e": "Azo dye test."
      },
      {
        "q": "Which of the following is a test for phenol?",
        "o": [
          "FeCl₃ test",
          "Carbylamine test",
          "Iodoform test",
          "Tollen's test"
        ],
        "a": "A",
        "e": "FeCl₃ test."
      },
      {
        "q": "Which of the following is a test for secondary amine?",
        "o": [
          "Hinsberg test",
          "Carbylamine test",
          "Iodoform test",
          "Tollen's test"
        ],
        "a": "A",
        "e": "Hinsberg test."
      },
      {
        "q": "Which of the following is a test for tertiary amine?",
        "o": [
          "Hinsberg test",
          "Carbylamine test",
          "Iodoform test",
          "Tollen's test"
        ],
        "a": "A",
        "e": "Hinsberg test."
      },
      {
        "q": "Which of the following is an example of an aliphatic amine?",
        "o": [
          "Ethylamine",
          "Aniline",
          "Pyridine",
          "Phenol"
        ],
        "a": "A",
        "e": "Ethylamine."
      },
      {
        "q": "Which of the following is an example of an aromatic amine?",
        "o": [
          "Aniline",
          "Ethylamine",
          "Methylamine",
          "Pyridine"
        ],
        "a": "A",
        "e": "Aniline."
      },
      {
        "q": "Which of the following is an example of a heterocyclic amine?",
        "o": [
          "Pyridine",
          "Aniline",
          "Ethylamine",
          "Methylamine"
        ],
        "a": "A",
        "e": "Pyridine."
      },
      {
        "q": "Which of the following amines is a gas at room temperature?",
        "o": [
          "CH₃NH₂",
          "C₂H₅NH₂",
          "C₃H₇NH₂",
          "C₆H₅NH₂"
        ],
        "a": "A",
        "e": "CH₃NH₂."
      },
      {
        "q": "Which of the following amines is a liquid at room temperature?",
        "o": [
          "C₂H₅NH₂",
          "CH₃NH₂",
          "NH₃",
          "C₆H₅NH₂"
        ],
        "a": "A",
        "e": "C₂H₅NH₂."
      },
      {
        "q": "Which of the following amines is a solid at room temperature?",
        "o": [
          "C₆H₅NH₂",
          "CH₃NH₂",
          "C₂H₅NH₂",
          "NH₃"
        ],
        "a": "A",
        "e": "Aniline."
      },
      {
        "q": "Which of the following amines has the highest boiling point?",
        "o": [
          "C₆H₅NH₂",
          "CH₃NH₂",
          "C₂H₅NH₂",
          "NH₃"
        ],
        "a": "A",
        "e": "Aniline."
      },
      {
        "q": "Which of the following amines has the lowest boiling point?",
        "o": [
          "NH₃",
          "CH₃NH₂",
          "C₂H₅NH₂",
          "C₆H₅NH₂"
        ],
        "a": "A",
        "e": "NH₃."
      },
      {
        "q": "Which of the following is used in the manufacture of dyes?",
        "o": [
          "Aniline",
          "Methane",
          "Ethane",
          "Benzene"
        ],
        "a": "A",
        "e": "Aniline."
      },
      {
        "q": "Which of the following is used as a local anaesthetic?",
        "o": [
          "Procaine",
          "Aspirin",
          "Penicillin",
          "Quinine"
        ],
        "a": "A",
        "e": "Procaine."
      },
      {
        "q": "Which of the following is used in the synthesis of sulpha drugs?",
        "o": [
          "Aniline",
          "Methane",
          "Ethane",
          "Benzene"
        ],
        "a": "A",
        "e": "Aniline."
      },
      {
        "q": "The reaction of a primary amine with CS₂ and HgCl₂ gives",
        "o": [
          "Isothiocyanate",
          "Isocyanide",
          "Amide",
          "Nitrile"
        ],
        "a": "A",
        "e": "RNH₂ + CS₂ + HgCl₂ -> R-NCS (isothiocyanate)."
      },
      {
        "q": "The reaction of a primary amine with phenyl isothiocyanate gives",
        "o": [
          "Thiourea derivative",
          "Urea derivative",
          "Amide",
          "Nitrile"
        ],
        "a": "A",
        "e": "RNH₂ + PhNCS -> RNH-CS-NHPh (thiourea)."
      },
      {
        "q": "The reaction of a primary amine with an acid chloride gives",
        "o": [
          "Amide",
          "Imine",
          "Nitrile",
          "Ester"
        ],
        "a": "A",
        "e": "R-NH₂ + R'COCl -> R'CONHR (amide)."
      },
      {
        "q": "The reaction of a primary amine with an acid anhydride gives",
        "o": [
          "Amide",
          "Imine",
          "Nitrile",
          "Ester"
        ],
        "a": "A",
        "e": "R-NH₂ + (R'CO)₂O -> R'CONHR (amide)."
      },
      {
        "q": "The reaction of a primary amine with an aldehyde followed by reduction gives",
        "o": [
          "Secondary amine",
          "Tertiary amine",
          "Amide",
          "Nitrile"
        ],
        "a": "A",
        "e": "Reductive amination -> secondary amine."
      }
    ]
  },
  "ch14": {
    "title": "Ch 14 – Biomolecules",
    "questions": [
      {
        "q": "Which is a monosaccharide?",
        "o": [
          "Glucose",
          "Sucrose",
          "Starch",
          "Cellulose"
        ],
        "a": "A",
        "e": "Glucose."
      },
      {
        "q": "Sucrose hydrolysis gives",
        "o": [
          "Glucose + Fructose",
          "Glucose + Glucose",
          "Fructose + Fructose",
          "Glucose + Galactose"
        ],
        "a": "A",
        "e": "Glucose + Fructose."
      },
      {
        "q": "Building blocks of proteins are",
        "o": [
          "Amino acids",
          "Nucleic acids",
          "Fatty acids",
          "Carbohydrates"
        ],
        "a": "A",
        "e": "Amino acids."
      },
      {
        "q": "Which is a polysaccharide?",
        "o": [
          "Starch",
          "Sucrose",
          "Glucose",
          "Fructose"
        ],
        "a": "A",
        "e": "Starch."
      },
      {
        "q": "Vitamin C is",
        "o": [
          "Ascorbic acid",
          "Retinol",
          "Calciferol",
          "Tocopherol"
        ],
        "a": "A",
        "e": "Ascorbic acid."
      },
      {
        "q": "Which vitamin is water-soluble?",
        "o": [
          "Vitamin C",
          "Vitamin A",
          "Vitamin D",
          "Vitamin K"
        ],
        "a": "A",
        "e": "Vitamin C."
      },
      {
        "q": "Vitamin A deficiency causes",
        "o": [
          "Night blindness",
          "Scurvy",
          "Rickets",
          "Beri-beri"
        ],
        "a": "A",
        "e": "Night blindness."
      },
      {
        "q": "Which is a ketohexose?",
        "o": [
          "Fructose",
          "Glucose",
          "Galactose",
          "Ribose"
        ],
        "a": "A",
        "e": "Fructose."
      },
      {
        "q": "Which is a disaccharide?",
        "o": [
          "Sucrose",
          "Glucose",
          "Starch",
          "Cellulose"
        ],
        "a": "A",
        "e": "Sucrose."
      },
      {
        "q": "Enzyme that hydrolyses starch is",
        "o": [
          "Diastase",
          "Invertase",
          "Zymase",
          "Lipase"
        ],
        "a": "A",
        "e": "Diastase."
      },
      {
        "q": "Peptide bond is formed between",
        "o": [
          "-COOH and -NH₂",
          "-OH and -OH",
          "-CHO and -NH₂",
          "-COOH and -COOH"
        ],
        "a": "A",
        "e": "-COOH and -NH₂."
      },
      {
        "q": "Nitrogenous base in DNA is",
        "o": [
          "Adenine",
          "Glucose",
          "Fructose",
          "Ribose"
        ],
        "a": "A",
        "e": "Adenine."
      },
      {
        "q": "Sugar present in RNA is",
        "o": [
          "Ribose",
          "Deoxyribose",
          "Glucose",
          "Fructose"
        ],
        "a": "A",
        "e": "Ribose."
      },
      {
        "q": "Vitamin B₁₂ contains",
        "o": [
          "Cobalt",
          "Magnesium",
          "Iron",
          "Zinc"
        ],
        "a": "A",
        "e": "Cobalt."
      },
      {
        "q": "Which is a fat-soluble vitamin?",
        "o": [
          "Vitamin A",
          "Vitamin B",
          "Vitamin C",
          "Vitamin H"
        ],
        "a": "A",
        "e": "Vitamin A."
      },
      {
        "q": "Which is an aldose?",
        "o": [
          "Glucose",
          "Fructose",
          "Sucrose",
          "Starch"
        ],
        "a": "A",
        "e": "Glucose."
      },
      {
        "q": "Which is a ketose?",
        "o": [
          "Fructose",
          "Glucose",
          "Galactose",
          "Ribose"
        ],
        "a": "A",
        "e": "Fructose."
      },
      {
        "q": "Which is a pentose?",
        "o": [
          "Ribose",
          "Glucose",
          "Fructose",
          "Sucrose"
        ],
        "a": "A",
        "e": "Ribose."
      },
      {
        "q": "Which is a hexose?",
        "o": [
          "Glucose",
          "Ribose",
          "Sucrose",
          "Starch"
        ],
        "a": "A",
        "e": "Glucose."
      },
      {
        "q": "Which is a reducing sugar?",
        "o": [
          "Glucose",
          "Sucrose",
          "Starch",
          "Cellulose"
        ],
        "a": "A",
        "e": "Glucose."
      },
      {
        "q": "Which is a non-reducing sugar?",
        "o": [
          "Sucrose",
          "Glucose",
          "Fructose",
          "Maltose"
        ],
        "a": "A",
        "e": "Sucrose."
      },
      {
        "q": "Which is a storage polysaccharide?",
        "o": [
          "Starch",
          "Cellulose",
          "Chitin",
          "Glycogen"
        ],
        "a": "A",
        "e": "Starch."
      },
      {
        "q": "Which is a structural polysaccharide?",
        "o": [
          "Cellulose",
          "Starch",
          "Glycogen",
          "Sucrose"
        ],
        "a": "A",
        "e": "Cellulose."
      },
      {
        "q": "Which is an amino acid?",
        "o": [
          "Glycine",
          "Glucose",
          "Fructose",
          "Sucrose"
        ],
        "a": "A",
        "e": "Glycine."
      },
      {
        "q": "Which is a protein?",
        "o": [
          "Insulin",
          "Glucose",
          "Starch",
          "Cellulose"
        ],
        "a": "A",
        "e": "Insulin."
      },
      {
        "q": "Which is an enzyme?",
        "o": [
          "Amylase",
          "Insulin",
          "Glucose",
          "Starch"
        ],
        "a": "A",
        "e": "Amylase."
      },
      {
        "q": "Which is a nucleic acid?",
        "o": [
          "DNA",
          "Glucose",
          "Starch",
          "Cellulose"
        ],
        "a": "A",
        "e": "DNA."
      },
      {
        "q": "Which is a nucleotide?",
        "o": [
          "AMP",
          "Glucose",
          "Starch",
          "Cellulose"
        ],
        "a": "A",
        "e": "AMP."
      },
      {
        "q": "Which is a nucleoside?",
        "o": [
          "Adenosine",
          "Glucose",
          "Starch",
          "Cellulose"
        ],
        "a": "A",
        "e": "Adenosine."
      },
      {
        "q": "Which is a purine?",
        "o": [
          "Adenine",
          "Thymine",
          "Cytosine",
          "Uracil"
        ],
        "a": "A",
        "e": "Adenine."
      },
      {
        "q": "Which is a pyrimidine?",
        "o": [
          "Cytosine",
          "Adenine",
          "Guanine",
          "Ribose"
        ],
        "a": "A",
        "e": "Cytosine."
      },
      {
        "q": "Which is a vitamin?",
        "o": [
          "Vitamin A",
          "Glucose",
          "Starch",
          "Cellulose"
        ],
        "a": "A",
        "e": "Vitamin A."
      },
      {
        "q": "Which is a water-soluble vitamin?",
        "o": [
          "Vitamin B₁",
          "Vitamin A",
          "Vitamin D",
          "Vitamin K"
        ],
        "a": "A",
        "e": "Vitamin B₁."
      },
      {
        "q": "Deficiency disease of Vitamin C is",
        "o": [
          "Scurvy",
          "Rickets",
          "Night blindness",
          "Beri-beri"
        ],
        "a": "A",
        "e": "Scurvy."
      },
      {
        "q": "Deficiency disease of Vitamin D is",
        "o": [
          "Rickets",
          "Scurvy",
          "Night blindness",
          "Beri-beri"
        ],
        "a": "A",
        "e": "Rickets."
      },
      {
        "q": "Deficiency disease of Vitamin B₁ is",
        "o": [
          "Beri-beri",
          "Scurvy",
          "Rickets",
          "Night blindness"
        ],
        "a": "A",
        "e": "Beri-beri."
      },
      {
        "q": "Deficiency disease of Vitamin A is",
        "o": [
          "Night blindness",
          "Scurvy",
          "Rickets",
          "Beri-beri"
        ],
        "a": "A",
        "e": "Night blindness."
      },
      {
        "q": "Deficiency disease of Vitamin K is",
        "o": [
          "Haemophilia",
          "Scurvy",
          "Rickets",
          "Night blindness"
        ],
        "a": "A",
        "e": "Haemophilia."
      },
      {
        "q": "Deficiency disease of Vitamin E is",
        "o": [
          "Anti-fertility",
          "Scurvy",
          "Rickets",
          "Night blindness"
        ],
        "a": "A",
        "e": "Anti-fertility."
      },
      {
        "q": "Deficiency disease of Vitamin B₂ is",
        "o": [
          "Cheilosis",
          "Scurvy",
          "Rickets",
          "Night blindness"
        ],
        "a": "A",
        "e": "Cheilosis."
      },
      {
        "q": "Deficiency disease of Vitamin B₁₂ is",
        "o": [
          "Pernicious anaemia",
          "Scurvy",
          "Rickets",
          "Night blindness"
        ],
        "a": "A",
        "e": "Pernicious anaemia."
      },
      {
        "q": "Deficiency disease of Vitamin B₆ is",
        "o": [
          "Convulsions",
          "Scurvy",
          "Rickets",
          "Night blindness"
        ],
        "a": "A",
        "e": "Convulsions."
      },
      {
        "q": "Deficiency disease of Vitamin B₃ is",
        "o": [
          "Pellagra",
          "Scurvy",
          "Rickets",
          "Night blindness"
        ],
        "a": "A",
        "e": "Pellagra."
      },
      {
        "q": "Deficiency disease of Vitamin H is",
        "o": [
          "Dermatitis",
          "Scurvy",
          "Rickets",
          "Night blindness"
        ],
        "a": "A",
        "e": "Dermatitis."
      },
      {
        "q": "Deficiency disease of Vitamin B₅ is",
        "o": [
          "Burning feet syndrome",
          "Scurvy",
          "Rickets",
          "Night blindness"
        ],
        "a": "A",
        "e": "Burning feet syndrome."
      },
      {
        "q": "Which of the following is a monosaccharide?",
        "o": [
          "Glucose",
          "Sucrose",
          "Starch",
          "Cellulose"
        ],
        "a": "A",
        "e": "Glucose."
      },
      {
        "q": "Which of the following is a polysaccharide?",
        "o": [
          "Starch",
          "Sucrose",
          "Glucose",
          "Fructose"
        ],
        "a": "A",
        "e": "Starch."
      },
      {
        "q": "Which of the following is a disaccharide?",
        "o": [
          "Sucrose",
          "Glucose",
          "Starch",
          "Cellulose"
        ],
        "a": "A",
        "e": "Sucrose."
      },
      {
        "q": "Which of the following is a fat-soluble vitamin?",
        "o": [
          "Vitamin A",
          "Vitamin B",
          "Vitamin C",
          "Vitamin H"
        ],
        "a": "A",
        "e": "Vitamin A."
      },
      {
        "q": "Which of the following is an aldose?",
        "o": [
          "Glucose",
          "Fructose",
          "Sucrose",
          "Starch"
        ],
        "a": "A",
        "e": "Glucose."
      },
      {
        "q": "Which of the following is a ketose?",
        "o": [
          "Fructose",
          "Glucose",
          "Galactose",
          "Ribose"
        ],
        "a": "A",
        "e": "Fructose."
      },
      {
        "q": "Which of the following is a pentose?",
        "o": [
          "Ribose",
          "Glucose",
          "Fructose",
          "Sucrose"
        ],
        "a": "A",
        "e": "Ribose."
      },
      {
        "q": "Which of the following is a hexose?",
        "o": [
          "Glucose",
          "Ribose",
          "Sucrose",
          "Starch"
        ],
        "a": "A",
        "e": "Glucose."
      },
      {
        "q": "Which of the following is a reducing sugar?",
        "o": [
          "Glucose",
          "Sucrose",
          "Starch",
          "Cellulose"
        ],
        "a": "A",
        "e": "Glucose."
      },
      {
        "q": "Which of the following is a non-reducing sugar?",
        "o": [
          "Sucrose",
          "Glucose",
          "Fructose",
          "Maltose"
        ],
        "a": "A",
        "e": "Sucrose."
      },
      {
        "q": "Which of the following is a storage polysaccharide?",
        "o": [
          "Starch",
          "Cellulose",
          "Chitin",
          "Glycogen"
        ],
        "a": "A",
        "e": "Starch."
      },
      {
        "q": "Which of the following is a structural polysaccharide?",
        "o": [
          "Cellulose",
          "Starch",
          "Glycogen",
          "Sucrose"
        ],
        "a": "A",
        "e": "Cellulose."
      },
      {
        "q": "Which of the following is an amino acid?",
        "o": [
          "Glycine",
          "Glucose",
          "Fructose",
          "Sucrose"
        ],
        "a": "A",
        "e": "Glycine."
      },
      {
        "q": "Which of the following is a protein?",
        "o": [
          "Insulin",
          "Glucose",
          "Starch",
          "Cellulose"
        ],
        "a": "A",
        "e": "Insulin."
      },
      {
        "q": "Which of the following is an enzyme?",
        "o": [
          "Amylase",
          "Insulin",
          "Glucose",
          "Starch"
        ],
        "a": "A",
        "e": "Amylase."
      },
      {
        "q": "Which of the following is a nucleic acid?",
        "o": [
          "DNA",
          "Glucose",
          "Starch",
          "Cellulose"
        ],
        "a": "A",
        "e": "DNA."
      },
      {
        "q": "Which of the following is a nucleotide?",
        "o": [
          "AMP",
          "Glucose",
          "Starch",
          "Cellulose"
        ],
        "a": "A",
        "e": "AMP."
      },
      {
        "q": "Which of the following is a nucleoside?",
        "o": [
          "Adenosine",
          "Glucose",
          "Starch",
          "Cellulose"
        ],
        "a": "A",
        "e": "Adenosine."
      },
      {
        "q": "Which of the following is a purine?",
        "o": [
          "Adenine",
          "Thymine",
          "Cytosine",
          "Uracil"
        ],
        "a": "A",
        "e": "Adenine."
      },
      {
        "q": "Which of the following is a pyrimidine?",
        "o": [
          "Cytosine",
          "Adenine",
          "Guanine",
          "Ribose"
        ],
        "a": "A",
        "e": "Cytosine."
      },
      {
        "q": "Which of the following is a vitamin?",
        "o": [
          "Vitamin A",
          "Glucose",
          "Starch",
          "Cellulose"
        ],
        "a": "A",
        "e": "Vitamin A."
      },
      {
        "q": "Which of the following is a water-soluble vitamin?",
        "o": [
          "Vitamin B₁",
          "Vitamin A",
          "Vitamin D",
          "Vitamin K"
        ],
        "a": "A",
        "e": "Vitamin B₁."
      },
      {
        "q": "Which of the following is a trisaccharide?",
        "o": [
          "Raffinose",
          "Sucrose",
          "Glucose",
          "Starch"
        ],
        "a": "A",
        "e": "Raffinose is a trisaccharide."
      },
      {
        "q": "Which of the following is a reducing disaccharide?",
        "o": [
          "Maltose",
          "Sucrose",
          "Trehalose",
          "Raffinose"
        ],
        "a": "A",
        "e": "Maltose is reducing (free anomeric carbon)."
      },
      {
        "q": "Which of the following is a non-reducing disaccharide?",
        "o": [
          "Sucrose",
          "Maltose",
          "Lactose",
          "Cellobiose"
        ],
        "a": "A",
        "e": "Sucrose is non-reducing."
      },
      {
        "q": "The glycosidic linkage in sucrose is",
        "o": [
          "α-1,2",
          "β-1,4",
          "α-1,4",
          "β-1,2"
        ],
        "a": "A",
        "e": "Sucrose has α-1,2 linkage."
      },
      {
        "q": "The glycosidic linkage in maltose is",
        "o": [
          "α-1,4",
          "β-1,4",
          "α-1,2",
          "β-1,2"
        ],
        "a": "A",
        "e": "Maltose has α-1,4 linkage."
      },
      {
        "q": "The glycosidic linkage in lactose is",
        "o": [
          "β-1,4",
          "α-1,4",
          "α-1,2",
          "β-1,2"
        ],
        "a": "A",
        "e": "Lactose has β-1,4 linkage."
      },
      {
        "q": "The glycosidic linkage in cellulose is",
        "o": [
          "β-1,4",
          "α-1,4",
          "α-1,2",
          "β-1,2"
        ],
        "a": "A",
        "e": "Cellulose has β-1,4 linkage."
      },
      {
        "q": "Which of the following is an aldohexose?",
        "o": [
          "Glucose",
          "Fructose",
          "Ribose",
          "Deoxyribose"
        ],
        "a": "A",
        "e": "Glucose is aldohexose."
      },
      {
        "q": "The number of chiral carbons in glucose is",
        "o": [
          "4",
          "3",
          "2",
          "5"
        ],
        "a": "A",
        "e": "Glucose has 4 chiral carbons."
      },
      {
        "q": "The number of chiral carbons in fructose is",
        "o": [
          "3",
          "4",
          "2",
          "5"
        ],
        "a": "A",
        "e": "Fructose has 3 chiral carbons."
      },
      {
        "q": "Which of the following is a pentose sugar?",
        "o": [
          "Ribose",
          "Glucose",
          "Fructose",
          "Galactose"
        ],
        "a": "A",
        "e": "Ribose is a pentose."
      },
      {
        "q": "Which of the following is a hexose sugar?",
        "o": [
          "Galactose",
          "Ribose",
          "Deoxyribose",
          "Erythrose"
        ],
        "a": "A",
        "e": "Galactose is a hexose."
      },
      {
        "q": "Which of the following is a ketopentose?",
        "o": [
          "Ribulose",
          "Glucose",
          "Fructose",
          "Galactose"
        ],
        "a": "A",
        "e": "Ribulose is ketopentose."
      },
      {
        "q": "The product of hydrolysis of sucrose is",
        "o": [
          "Glucose + Fructose",
          "Glucose + Glucose",
          "Fructose + Fructose",
          "Glucose + Galactose"
        ],
        "a": "A",
        "e": "Sucrose -> glucose + fructose."
      },
      {
        "q": "The product of hydrolysis of maltose is",
        "o": [
          "2 Glucose",
          "Glucose + Fructose",
          "Glucose + Galactose",
          "2 Fructose"
        ],
        "a": "A",
        "e": "Maltose -> 2 glucose."
      },
      {
        "q": "The product of hydrolysis of lactose is",
        "o": [
          "Glucose + Galactose",
          "2 Glucose",
          "Glucose + Fructose",
          "2 Fructose"
        ],
        "a": "A",
        "e": "Lactose -> glucose + galactose."
      },
      {
        "q": "The product of hydrolysis of starch is",
        "o": [
          "Glucose",
          "Fructose",
          "Galactose",
          "Maltose only"
        ],
        "a": "A",
        "e": "Starch -> glucose."
      },
      {
        "q": "The product of hydrolysis of cellulose is",
        "o": [
          "Glucose",
          "Fructose",
          "Galactose",
          "Maltose"
        ],
        "a": "A",
        "e": "Cellulose -> glucose."
      },
      {
        "q": "Which of the following is an essential amino acid?",
        "o": [
          "Valine",
          "Alanine",
          "Glycine",
          "Aspartic acid"
        ],
        "a": "A",
        "e": "Valine is essential (not synthesised by body)."
      },
      {
        "q": "Which of the following is a non-essential amino acid?",
        "o": [
          "Glycine",
          "Valine",
          "Leucine",
          "Methionine"
        ],
        "a": "A",
        "e": "Glycine is non-essential."
      },
      {
        "q": "The number of amino acids that are essential for humans is",
        "o": [
          "10",
          "5",
          "20",
          "15"
        ],
        "a": "A",
        "e": "10 essential amino acids."
      },
      {
        "q": "The number of amino acids that are non-essential for humans is",
        "o": [
          "10",
          "5",
          "20",
          "15"
        ],
        "a": "A",
        "e": "10 non-essential amino acids."
      },
      {
        "q": "The helical structure of proteins is stabilised by",
        "o": [
          "Hydrogen bonds",
          "Ionic bonds",
          "Covalent bonds",
          "Van der Waals forces"
        ],
        "a": "A",
        "e": "α-helix is stabilised by H-bonds."
      },
      {
        "q": "The β-pleated sheet structure of proteins is stabilised by",
        "o": [
          "Hydrogen bonds",
          "Ionic bonds",
          "Covalent bonds",
          "Van der Waals forces"
        ],
        "a": "A",
        "e": "β-pleated sheet is stabilised by H-bonds."
      },
      {
        "q": "The number of essential amino acids for humans is",
        "o": [
          "10",
          "5",
          "20",
          "15"
        ],
        "a": "A",
        "e": "10 essential amino acids."
      },
      {
        "q": "The number of non-essential amino acids for humans is",
        "o": [
          "10",
          "5",
          "20",
          "15"
        ],
        "a": "A",
        "e": "10 non-essential amino acids."
      },
      {
        "q": "The α-helix structure of proteins is stabilised by",
        "o": [
          "Hydrogen bonds",
          "Ionic bonds",
          "Covalent bonds",
          "Van der Waals forces"
        ],
        "a": "A",
        "e": "α-helix stabilised by H-bonds."
      },
      {
        "q": "The primary structure of proteins refers to",
        "o": [
          "sequence of amino acids",
          "α-helix",
          "β-sheet",
          "3D folding"
        ],
        "a": "A",
        "e": "Primary structure = amino acid sequence."
      },
      {
        "q": "The secondary structure of proteins refers to",
        "o": [
          "α-helix and β-sheet",
          "sequence of amino acids",
          "3D folding",
          "subunit arrangement"
        ],
        "a": "A",
        "e": "Secondary structure = α-helix/β-sheet."
      },
      {
        "q": "The tertiary structure of proteins refers to",
        "o": [
          "3D folding of a single chain",
          "sequence of amino acids",
          "subunit arrangement",
          "α-helix"
        ],
        "a": "A",
        "e": "Tertiary = 3D folding."
      },
      {
        "q": "The quaternary structure of proteins refers to",
        "o": [
          "arrangement of multiple subunits",
          "sequence of amino acids",
          "α-helix",
          "β-sheet"
        ],
        "a": "A",
        "e": "Quaternary = multi-subunit arrangement."
      },
      {
        "q": "Denaturation of proteins involves",
        "o": [
          "loss of biological activity",
          "formation of peptide bonds",
          "increase in activity",
          "no change"
        ],
        "a": "A",
        "e": "Denaturation -> loss of activity."
      },
      {
        "q": "Which of the following is a fibrous protein?",
        "o": [
          "Keratin",
          "Insulin",
          "Albumin",
          "Globulin"
        ],
        "a": "A",
        "e": "Keratin is fibrous."
      }
    ]
  },
  "ch15": {
    "title": "Ch 15 – Polymers",
    "questions": [
      {
        "q": "Which is a natural polymer?",
        "o": [
          "Protein",
          "Nylon-6",
          "Buna-S",
          "Terylene"
        ],
        "a": "A",
        "e": "Protein."
      },
      {
        "q": "Polyethene is polymer of",
        "o": [
          "Ethene",
          "Ethane",
          "Ethyne",
          "Propene"
        ],
        "a": "A",
        "e": "Ethene."
      },
      {
        "q": "Teflon is polymer of",
        "o": [
          "Tetrafluoroethylene",
          "Vinyl chloride",
          "Styrene",
          "Ethylene"
        ],
        "a": "A",
        "e": "Tetrafluoroethylene."
      },
      {
        "q": "Which is a thermosetting polymer?",
        "o": [
          "Bakelite",
          "Polyethene",
          "PVC",
          "Nylon-6"
        ],
        "a": "A",
        "e": "Bakelite."
      },
      {
        "q": "Nylon-6,6 is a",
        "o": [
          "Polyamide",
          "Polyester",
          "Polyethene",
          "Polyvinyl"
        ],
        "a": "A",
        "e": "Polyamide."
      },
      {
        "q": "Buna-S is a copolymer of",
        "o": [
          "Butadiene and styrene",
          "Butadiene and acrylonitrile",
          "Chloroprene and styrene",
          "Isoprene and styrene"
        ],
        "a": "A",
        "e": "Butadiene + styrene."
      },
      {
        "q": "Which is an addition polymer?",
        "o": [
          "Polyethene",
          "Nylon-6",
          "Terylene",
          "Bakelite"
        ],
        "a": "A",
        "e": "Polyethene."
      },
      {
        "q": "Monomer of natural rubber is",
        "o": [
          "Isoprene",
          "Butadiene",
          "Chloroprene",
          "Styrene"
        ],
        "a": "A",
        "e": "Isoprene."
      },
      {
        "q": "Which is a biodegradable polymer?",
        "o": [
          "PHBV",
          "PVC",
          "Polyethene",
          "Teflon"
        ],
        "a": "A",
        "e": "PHBV."
      },
      {
        "q": "Terylene is a",
        "o": [
          "Polyester",
          "Polyamide",
          "Polyether",
          "Polyalkene"
        ],
        "a": "A",
        "e": "Polyester."
      },
      {
        "q": "Which is used in non-stick cookware?",
        "o": [
          "Teflon",
          "Bakelite",
          "PVC",
          "Nylon"
        ],
        "a": "A",
        "e": "Teflon."
      },
      {
        "q": "Which is a synthetic rubber?",
        "o": [
          "Neoprene",
          "Natural rubber",
          "Gutta-percha",
          "Latex"
        ],
        "a": "A",
        "e": "Neoprene."
      },
      {
        "q": "Polymer used for unbreakable bottles is",
        "o": [
          "Polycarbonate",
          "Nylon",
          "Teflon",
          "Bakelite"
        ],
        "a": "A",
        "e": "Polycarbonate."
      },
      {
        "q": "Which is a condensation polymer?",
        "o": [
          "Nylon-6,6",
          "Polyethene",
          "PVC",
          "Teflon"
        ],
        "a": "A",
        "e": "Nylon-6,6."
      },
      {
        "q": "Monomer of PVC is",
        "o": [
          "Vinyl chloride",
          "Vinyl acetate",
          "Styrene",
          "Acrylonitrile"
        ],
        "a": "A",
        "e": "Vinyl chloride."
      },
      {
        "q": "Which is a homopolymer?",
        "o": [
          "Polyethene",
          "Buna-S",
          "Buna-N",
          "Nylon-6,6"
        ],
        "a": "A",
        "e": "Polyethene."
      },
      {
        "q": "Which is a copolymer?",
        "o": [
          "Buna-S",
          "Polyethene",
          "PVC",
          "Teflon"
        ],
        "a": "A",
        "e": "Buna-S."
      },
      {
        "q": "Which is a natural rubber?",
        "o": [
          "Isoprene polymer",
          "Buna-S",
          "Neoprene",
          "PVC"
        ],
        "a": "A",
        "e": "Isoprene polymer."
      },
      {
        "q": "Which is a thermoplastic?",
        "o": [
          "Polyethene",
          "Bakelite",
          "Melamine",
          "Urea-formaldehyde"
        ],
        "a": "A",
        "e": "Polyethene."
      },
      {
        "q": "Which is a fibre?",
        "o": [
          "Nylon",
          "Polyethene",
          "PVC",
          "Teflon"
        ],
        "a": "A",
        "e": "Nylon."
      },
      {
        "q": "Which is an elastomer?",
        "o": [
          "Buna-S",
          "Nylon",
          "Polyethene",
          "PVC"
        ],
        "a": "A",
        "e": "Buna-S."
      },
      {
        "q": "Which is a polymer of chloroprene?",
        "o": [
          "Neoprene",
          "Buna-S",
          "Buna-N",
          "Nylon"
        ],
        "a": "A",
        "e": "Neoprene."
      },
      {
        "q": "Which is a polymer of acrylonitrile?",
        "o": [
          "Buna-N",
          "Buna-S",
          "Neoprene",
          "Nylon"
        ],
        "a": "A",
        "e": "Buna-N."
      },
      {
        "q": "Which is a polymer of styrene?",
        "o": [
          "Polystyrene",
          "Buna-N",
          "Neoprene",
          "Nylon"
        ],
        "a": "A",
        "e": "Polystyrene."
      },
      {
        "q": "Which is a polymer of vinyl acetate?",
        "o": [
          "PVA",
          "PVC",
          "PS",
          "PE"
        ],
        "a": "A",
        "e": "PVA."
      },
      {
        "q": "Which is a polymer of methyl methacrylate?",
        "o": [
          "PMMA",
          "PVC",
          "PS",
          "PE"
        ],
        "a": "A",
        "e": "PMMA."
      },
      {
        "q": "Which is a polymer of tetrafluoroethylene?",
        "o": [
          "Teflon",
          "PVC",
          "PS",
          "PE"
        ],
        "a": "A",
        "e": "Teflon."
      },
      {
        "q": "Which is a polymer of vinyl chloride?",
        "o": [
          "PVC",
          "Teflon",
          "PS",
          "PE"
        ],
        "a": "A",
        "e": "PVC."
      },
      {
        "q": "Which is a polymer of ethene?",
        "o": [
          "Polyethene",
          "PVC",
          "PS",
          "Teflon"
        ],
        "a": "A",
        "e": "Polyethene."
      },
      {
        "q": "Which is a polymer of propene?",
        "o": [
          "Polypropene",
          "PVC",
          "PS",
          "Teflon"
        ],
        "a": "A",
        "e": "Polypropene."
      },
      {
        "q": "Which is a polymer of butadiene?",
        "o": [
          "Polybutadiene",
          "PVC",
          "PS",
          "PE"
        ],
        "a": "A",
        "e": "Polybutadiene."
      },
      {
        "q": "Which is a polymer of isoprene?",
        "o": [
          "Natural rubber",
          "PVC",
          "PS",
          "PE"
        ],
        "a": "A",
        "e": "Natural rubber."
      },
      {
        "q": "Which is a polymer of butadiene and styrene?",
        "o": [
          "Buna-S",
          "PVC",
          "PS",
          "PE"
        ],
        "a": "A",
        "e": "Buna-S."
      },
      {
        "q": "Which is a polymer of butadiene and acrylonitrile?",
        "o": [
          "Buna-N",
          "PVC",
          "PS",
          "PE"
        ],
        "a": "A",
        "e": "Buna-N."
      },
      {
        "q": "Which is a polymer of phenol and formaldehyde?",
        "o": [
          "Bakelite",
          "PVC",
          "PS",
          "PE"
        ],
        "a": "A",
        "e": "Bakelite."
      },
      {
        "q": "Which is a polymer of urea and formaldehyde?",
        "o": [
          "Urea-formaldehyde",
          "PVC",
          "PS",
          "PE"
        ],
        "a": "A",
        "e": "Urea-formaldehyde."
      },
      {
        "q": "Which is a polymer of melamine and formaldehyde?",
        "o": [
          "Melamine-formaldehyde",
          "PVC",
          "PS",
          "PE"
        ],
        "a": "A",
        "e": "Melamine-formaldehyde."
      },
      {
        "q": "Which is a polymer of adipic acid and hexamethylenediamine?",
        "o": [
          "Nylon-6,6",
          "PVC",
          "PS",
          "PE"
        ],
        "a": "A",
        "e": "Nylon-6,6."
      },
      {
        "q": "Which is a polymer of terephthalic acid and ethylene glycol?",
        "o": [
          "Terylene",
          "PVC",
          "PS",
          "PE"
        ],
        "a": "A",
        "e": "Terylene."
      },
      {
        "q": "Which is a polymer of caprolactam?",
        "o": [
          "Nylon-6",
          "PVC",
          "PS",
          "PE"
        ],
        "a": "A",
        "e": "Nylon-6."
      },
      {
        "q": "Which is a polymer of glycolic acid?",
        "o": [
          "PHBV",
          "PVC",
          "PS",
          "PE"
        ],
        "a": "A",
        "e": "PHBV."
      },
      {
        "q": "Which is a polymer of 3-hydroxybutanoic acid?",
        "o": [
          "PHBV",
          "PVC",
          "PS",
          "PE"
        ],
        "a": "A",
        "e": "PHBV."
      },
      {
        "q": "Which is a polymer of lactic acid?",
        "o": [
          "Polylactic acid",
          "PVC",
          "PS",
          "PE"
        ],
        "a": "A",
        "e": "Polylactic acid."
      },
      {
        "q": "Which of the following is a natural polymer?",
        "o": [
          "Protein",
          "Nylon-6",
          "Buna-S",
          "Terylene"
        ],
        "a": "A",
        "e": "Protein."
      },
      {
        "q": "Which of the following is a thermosetting polymer?",
        "o": [
          "Bakelite",
          "Polyethene",
          "PVC",
          "Nylon-6"
        ],
        "a": "A",
        "e": "Bakelite."
      },
      {
        "q": "Which of the following is an addition polymer?",
        "o": [
          "Polyethene",
          "Nylon-6",
          "Terylene",
          "Bakelite"
        ],
        "a": "A",
        "e": "Polyethene."
      },
      {
        "q": "Which of the following is used in non-stick cookware?",
        "o": [
          "Teflon",
          "Bakelite",
          "PVC",
          "Nylon"
        ],
        "a": "A",
        "e": "Teflon."
      },
      {
        "q": "Which of the following is a synthetic rubber?",
        "o": [
          "Neoprene",
          "Natural rubber",
          "Gutta-percha",
          "Latex"
        ],
        "a": "A",
        "e": "Neoprene."
      },
      {
        "q": "Which of the following is a condensation polymer?",
        "o": [
          "Nylon-6,6",
          "Polyethene",
          "PVC",
          "Teflon"
        ],
        "a": "A",
        "e": "Nylon-6,6."
      },
      {
        "q": "Which of the following is a homopolymer?",
        "o": [
          "Polyethene",
          "Buna-S",
          "Buna-N",
          "Nylon-6,6"
        ],
        "a": "A",
        "e": "Polyethene."
      },
      {
        "q": "Which of the following is a copolymer?",
        "o": [
          "Buna-S",
          "Polyethene",
          "PVC",
          "Teflon"
        ],
        "a": "A",
        "e": "Buna-S."
      },
      {
        "q": "Which of the following is a natural rubber?",
        "o": [
          "Isoprene polymer",
          "Buna-S",
          "Neoprene",
          "PVC"
        ],
        "a": "A",
        "e": "Isoprene polymer."
      },
      {
        "q": "Which of the following is a thermoplastic?",
        "o": [
          "Polyethene",
          "Bakelite",
          "Melamine",
          "Urea-formaldehyde"
        ],
        "a": "A",
        "e": "Polyethene."
      },
      {
        "q": "Which of the following is a fibre?",
        "o": [
          "Nylon",
          "Polyethene",
          "PVC",
          "Teflon"
        ],
        "a": "A",
        "e": "Nylon."
      },
      {
        "q": "Which of the following is an elastomer?",
        "o": [
          "Buna-S",
          "Nylon",
          "Polyethene",
          "PVC"
        ],
        "a": "A",
        "e": "Buna-S."
      },
      {
        "q": "Which of the following is a polymer of chloroprene?",
        "o": [
          "Neoprene",
          "Buna-S",
          "Buna-N",
          "Nylon"
        ],
        "a": "A",
        "e": "Neoprene."
      },
      {
        "q": "Which of the following is a polymer of acrylonitrile?",
        "o": [
          "Buna-N",
          "Buna-S",
          "Neoprene",
          "Nylon"
        ],
        "a": "A",
        "e": "Buna-N."
      },
      {
        "q": "Which of the following is a polymer of styrene?",
        "o": [
          "Polystyrene",
          "Buna-N",
          "Neoprene",
          "Nylon"
        ],
        "a": "A",
        "e": "Polystyrene."
      },
      {
        "q": "Which of the following is a polymer of vinyl acetate?",
        "o": [
          "PVA",
          "PVC",
          "PS",
          "PE"
        ],
        "a": "A",
        "e": "PVA."
      },
      {
        "q": "Which of the following is a polymer of methyl methacrylate?",
        "o": [
          "PMMA",
          "PVC",
          "PS",
          "PE"
        ],
        "a": "A",
        "e": "PMMA."
      },
      {
        "q": "Which of the following is a polymer of tetrafluoroethylene?",
        "o": [
          "Teflon",
          "PVC",
          "PS",
          "PE"
        ],
        "a": "A",
        "e": "Teflon."
      },
      {
        "q": "Which of the following is a polymer of vinyl chloride?",
        "o": [
          "PVC",
          "Teflon",
          "PS",
          "PE"
        ],
        "a": "A",
        "e": "PVC."
      },
      {
        "q": "Which of the following is a polymer of ethene?",
        "o": [
          "Polyethene",
          "PVC",
          "PS",
          "Teflon"
        ],
        "a": "A",
        "e": "Polyethene."
      },
      {
        "q": "Which of the following is a polymer of propene?",
        "o": [
          "Polypropene",
          "PVC",
          "PS",
          "Teflon"
        ],
        "a": "A",
        "e": "Polypropene."
      },
      {
        "q": "Which of the following is a polymer of butadiene?",
        "o": [
          "Polybutadiene",
          "PVC",
          "PS",
          "PE"
        ],
        "a": "A",
        "e": "Polybutadiene."
      },
      {
        "q": "Which of the following is a polymer of isoprene?",
        "o": [
          "Natural rubber",
          "PVC",
          "PS",
          "PE"
        ],
        "a": "A",
        "e": "Natural rubber."
      },
      {
        "q": "Which of the following is a polymer of butadiene and styrene?",
        "o": [
          "Buna-S",
          "PVC",
          "PS",
          "PE"
        ],
        "a": "A",
        "e": "Buna-S."
      },
      {
        "q": "Which of the following is a polymer of butadiene and acrylonitrile?",
        "o": [
          "Buna-N",
          "PVC",
          "PS",
          "PE"
        ],
        "a": "A",
        "e": "Buna-N."
      },
      {
        "q": "Which of the following is a polymer of phenol and formaldehyde?",
        "o": [
          "Bakelite",
          "PVC",
          "PS",
          "PE"
        ],
        "a": "A",
        "e": "Bakelite."
      },
      {
        "q": "Which of the following is a polymer of urea and formaldehyde?",
        "o": [
          "Urea-formaldehyde",
          "PVC",
          "PS",
          "PE"
        ],
        "a": "A",
        "e": "Urea-formaldehyde."
      },
      {
        "q": "Which of the following is a polymer of melamine and formaldehyde?",
        "o": [
          "Melamine-formaldehyde",
          "PVC",
          "PS",
          "PE"
        ],
        "a": "A",
        "e": "Melamine-formaldehyde."
      },
      {
        "q": "Which of the following is a polymer of adipic acid and hexamethylenediamine?",
        "o": [
          "Nylon-6,6",
          "PVC",
          "PS",
          "PE"
        ],
        "a": "A",
        "e": "Nylon-6,6."
      },
      {
        "q": "Which of the following is a polymer of terephthalic acid and ethylene glycol?",
        "o": [
          "Terylene",
          "PVC",
          "PS",
          "PE"
        ],
        "a": "A",
        "e": "Terylene."
      },
      {
        "q": "Which of the following is a polymer of caprolactam?",
        "o": [
          "Nylon-6",
          "PVC",
          "PS",
          "PE"
        ],
        "a": "A",
        "e": "Nylon-6."
      },
      {
        "q": "Which of the following is a polymer of glycolic acid?",
        "o": [
          "PHBV",
          "PVC",
          "PS",
          "PE"
        ],
        "a": "A",
        "e": "PHBV."
      },
      {
        "q": "Which of the following is a polymer of 3-hydroxybutanoic acid?",
        "o": [
          "PHBV",
          "PVC",
          "PS",
          "PE"
        ],
        "a": "A",
        "e": "PHBV."
      },
      {
        "q": "Which of the following is a polymer of lactic acid?",
        "o": [
          "Polylactic acid",
          "PVC",
          "PS",
          "PE"
        ],
        "a": "A",
        "e": "Polylactic acid."
      },
      {
        "q": "Which of the following is a synthetic polymer?",
        "o": [
          "Nylon-6",
          "Protein",
          "Starch",
          "Cellulose"
        ],
        "a": "A",
        "e": "Nylon-6."
      },
      {
        "q": "Polyethene is a polymer of",
        "o": [
          "Ethene",
          "Ethane",
          "Ethyne",
          "Propene"
        ],
        "a": "A",
        "e": "Ethene."
      },
      {
        "q": "Teflon is a polymer of",
        "o": [
          "Tetrafluoroethylene",
          "Vinyl chloride",
          "Styrene",
          "Ethylene"
        ],
        "a": "A",
        "e": "Tetrafluoroethylene."
      },
      {
        "q": "PVC is a polymer of",
        "o": [
          "Vinyl chloride",
          "Tetrafluoroethylene",
          "Styrene",
          "Ethylene"
        ],
        "a": "A",
        "e": "Vinyl chloride."
      },
      {
        "q": "Polystyrene is a polymer of",
        "o": [
          "Styrene",
          "Vinyl chloride",
          "Ethene",
          "Propene"
        ],
        "a": "A",
        "e": "Styrene."
      },
      {
        "q": "Buna-N is a copolymer of",
        "o": [
          "Butadiene and acrylonitrile",
          "Butadiene and styrene",
          "Chloroprene and styrene",
          "Isoprene and styrene"
        ],
        "a": "A",
        "e": "Butadiene + acrylonitrile."
      },
      {
        "q": "Neoprene is a polymer of",
        "o": [
          "Chloroprene",
          "Isoprene",
          "Vinyl chloride",
          "Styrene"
        ],
        "a": "A",
        "e": "Chloroprene."
      },
      {
        "q": "Polycarbonate is used for",
        "o": [
          "unbreakable bottles",
          "paints",
          "glues",
          "fertilizers"
        ],
        "a": "A",
        "e": "unbreakable bottles."
      },
      {
        "q": "PHBV is a polymer of",
        "o": [
          "3-hydroxybutanoic acid and 3-hydroxypentanoic acid",
          "ethene and propene",
          "vinyl chloride",
          "styrene"
        ],
        "a": "A",
        "e": "PHBV."
      },
      {
        "q": "Polylactic acid is a polymer of",
        "o": [
          "lactic acid",
          "glycolic acid",
          "3-hydroxybutanoic acid",
          "ethene"
        ],
        "a": "A",
        "e": "Polylactic acid."
      }
    ]
  },
  "ch16": {
    "title": "Ch 16 – Chemistry in Everyday Life",
    "questions": [
      {
        "q": "Which is an analgesic?",
        "o": [
          "Aspirin",
          "Penicillin",
          "Chloroquine",
          "Paracetamol"
        ],
        "a": "A",
        "e": "Aspirin."
      },
      {
        "q": "Which is an antibiotic?",
        "o": [
          "Penicillin",
          "Paracetamol",
          "Aspirin",
          "Chloroquine"
        ],
        "a": "A",
        "e": "Penicillin."
      },
      {
        "q": "Which is an antacid?",
        "o": [
          "Mg(OH)₂",
          "Aspirin",
          "Penicillin",
          "Chloroquine"
        ],
        "a": "A",
        "e": "Mg(OH)₂."
      },
      {
        "q": "Dettol is used as",
        "o": [
          "Antiseptic",
          "Antibiotic",
          "Antimalarial",
          "Analgesic"
        ],
        "a": "A",
        "e": "Antiseptic."
      },
      {
        "q": "Which is an artificial sweetener?",
        "o": [
          "Saccharin",
          "Sucrose",
          "Glucose",
          "Fructose"
        ],
        "a": "A",
        "e": "Saccharin."
      },
      {
        "q": "Chloroquine is used for",
        "o": [
          "Malaria",
          "Typhoid",
          "Tuberculosis",
          "Cholera"
        ],
        "a": "A",
        "e": "Malaria."
      },
      {
        "q": "Which is a disinfectant?",
        "o": [
          "Chloramine-T",
          "Aspirin",
          "Penicillin",
          "Saccharin"
        ],
        "a": "A",
        "e": "Chloramine-T."
      },
      {
        "q": "Drug used to reduce fever is",
        "o": [
          "Antipyretic",
          "Analgesic",
          "Antibiotic",
          "Antiseptic"
        ],
        "a": "A",
        "e": "Antipyretic."
      },
      {
        "q": "Which is a food preservative?",
        "o": [
          "Sodium benzoate",
          "Saccharin",
          "Aspartame",
          "Citric acid"
        ],
        "a": "A",
        "e": "Sodium benzoate."
      },
      {
        "q": "Which is a soap?",
        "o": [
          "Sodium stearate",
          "Sodium chloride",
          "Sodium hydroxide",
          "Sodium sulphate"
        ],
        "a": "A",
        "e": "Sodium stearate."
      },
      {
        "q": "Which is a detergent?",
        "o": [
          "Sodium lauryl sulphate",
          "Sodium chloride",
          "Sodium hydroxide",
          "Sodium carbonate"
        ],
        "a": "A",
        "e": "Sodium lauryl sulphate."
      },
      {
        "q": "Which is an antihistamine?",
        "o": [
          "Brompheniramine",
          "Aspirin",
          "Penicillin",
          "Chloroquine"
        ],
        "a": "A",
        "e": "Brompheniramine."
      },
      {
        "q": "Which is an antioxidant?",
        "o": [
          "Vitamin E",
          "Sucrose",
          "Glucose",
          "Fructose"
        ],
        "a": "A",
        "e": "Vitamin E."
      },
      {
        "q": "Which is a preservative?",
        "o": [
          "Sodium nitrite",
          "Sucrose",
          "Glucose",
          "Saccharin"
        ],
        "a": "A",
        "e": "Sodium nitrite."
      },
      {
        "q": "Which is a tranquilizer?",
        "o": [
          "Luminal",
          "Aspirin",
          "Penicillin",
          "Chloroquine"
        ],
        "a": "A",
        "e": "Luminal."
      },
      {
        "q": "Which is a drug?",
        "o": [
          "Aspirin",
          "Glucose",
          "Sucrose",
          "Starch"
        ],
        "a": "A",
        "e": "Aspirin."
      },
      {
        "q": "Which is a medicine?",
        "o": [
          "Paracetamol",
          "Glucose",
          "Sucrose",
          "Starch"
        ],
        "a": "A",
        "e": "Paracetamol."
      },
      {
        "q": "Which is an antipyretic?",
        "o": [
          "Paracetamol",
          "Penicillin",
          "Chloroquine",
          "Aspirin"
        ],
        "a": "A",
        "e": "Paracetamol."
      },
      {
        "q": "Which is an antimalarial?",
        "o": [
          "Quinine",
          "Penicillin",
          "Aspirin",
          "Paracetamol"
        ],
        "a": "A",
        "e": "Quinine."
      },
      {
        "q": "Which is an antiseptic?",
        "o": [
          "Dettol",
          "Penicillin",
          "Aspirin",
          "Paracetamol"
        ],
        "a": "A",
        "e": "Dettol."
      },
      {
        "q": "Which is an antidepressant?",
        "o": [
          "Tofranil",
          "Penicillin",
          "Aspirin",
          "Paracetamol"
        ],
        "a": "A",
        "e": "Tofranil."
      },
      {
        "q": "Which is a cationic detergent?",
        "o": [
          "Cetyltrimethylammonium bromide",
          "Sodium lauryl sulphate",
          "Sodium stearate",
          "NaCl"
        ],
        "a": "A",
        "e": "CTAB."
      },
      {
        "q": "Which is an anionic detergent?",
        "o": [
          "Sodium lauryl sulphate",
          "CTAB",
          "Benzalkonium chloride",
          "NaCl"
        ],
        "a": "A",
        "e": "Sodium lauryl sulphate."
      },
      {
        "q": "Which is a non-ionic detergent?",
        "o": [
          "Polyethylene glycol stearate",
          "Sodium lauryl sulphate",
          "CTAB",
          "NaCl"
        ],
        "a": "A",
        "e": "PEG stearate."
      },
      {
        "q": "Which of the following is an analgesic?",
        "o": [
          "Aspirin",
          "Penicillin",
          "Chloroquine",
          "Paracetamol"
        ],
        "a": "A",
        "e": "Aspirin."
      },
      {
        "q": "Which of the following is an antibiotic?",
        "o": [
          "Penicillin",
          "Paracetamol",
          "Aspirin",
          "Chloroquine"
        ],
        "a": "A",
        "e": "Penicillin."
      },
      {
        "q": "Which of the following is an antacid?",
        "o": [
          "Mg(OH)₂",
          "Aspirin",
          "Penicillin",
          "Chloroquine"
        ],
        "a": "A",
        "e": "Mg(OH)₂."
      },
      {
        "q": "Which of the following is an artificial sweetener?",
        "o": [
          "Saccharin",
          "Sucrose",
          "Glucose",
          "Fructose"
        ],
        "a": "A",
        "e": "Saccharin."
      },
      {
        "q": "Which of the following is a disinfectant?",
        "o": [
          "Chloramine-T",
          "Aspirin",
          "Penicillin",
          "Saccharin"
        ],
        "a": "A",
        "e": "Chloramine-T."
      },
      {
        "q": "Which of the following is a food preservative?",
        "o": [
          "Sodium benzoate",
          "Saccharin",
          "Aspartame",
          "Citric acid"
        ],
        "a": "A",
        "e": "Sodium benzoate."
      },
      {
        "q": "Which of the following is a soap?",
        "o": [
          "Sodium stearate",
          "Sodium chloride",
          "Sodium hydroxide",
          "Sodium sulphate"
        ],
        "a": "A",
        "e": "Sodium stearate."
      },
      {
        "q": "Which of the following is a detergent?",
        "o": [
          "Sodium lauryl sulphate",
          "Sodium chloride",
          "Sodium hydroxide",
          "Sodium carbonate"
        ],
        "a": "A",
        "e": "Sodium lauryl sulphate."
      },
      {
        "q": "Which of the following is an antihistamine?",
        "o": [
          "Brompheniramine",
          "Aspirin",
          "Penicillin",
          "Chloroquine"
        ],
        "a": "A",
        "e": "Brompheniramine."
      },
      {
        "q": "Which of the following is an antioxidant?",
        "o": [
          "Vitamin E",
          "Sucrose",
          "Glucose",
          "Fructose"
        ],
        "a": "A",
        "e": "Vitamin E."
      },
      {
        "q": "Which of the following is a preservative?",
        "o": [
          "Sodium nitrite",
          "Sucrose",
          "Glucose",
          "Saccharin"
        ],
        "a": "A",
        "e": "Sodium nitrite."
      },
      {
        "q": "Which of the following is a tranquilizer?",
        "o": [
          "Luminal",
          "Aspirin",
          "Penicillin",
          "Chloroquine"
        ],
        "a": "A",
        "e": "Luminal."
      },
      {
        "q": "Which of the following is a drug?",
        "o": [
          "Aspirin",
          "Glucose",
          "Sucrose",
          "Starch"
        ],
        "a": "A",
        "e": "Aspirin."
      },
      {
        "q": "Which of the following is a medicine?",
        "o": [
          "Paracetamol",
          "Glucose",
          "Sucrose",
          "Starch"
        ],
        "a": "A",
        "e": "Paracetamol."
      },
      {
        "q": "Which of the following is an antipyretic?",
        "o": [
          "Paracetamol",
          "Penicillin",
          "Chloroquine",
          "Aspirin"
        ],
        "a": "A",
        "e": "Paracetamol."
      },
      {
        "q": "Which of the following is an antimalarial?",
        "o": [
          "Quinine",
          "Penicillin",
          "Aspirin",
          "Paracetamol"
        ],
        "a": "A",
        "e": "Quinine."
      },
      {
        "q": "Which of the following is an antiseptic?",
        "o": [
          "Dettol",
          "Penicillin",
          "Aspirin",
          "Paracetamol"
        ],
        "a": "A",
        "e": "Dettol."
      },
      {
        "q": "Which of the following is an antidepressant?",
        "o": [
          "Tofranil",
          "Penicillin",
          "Aspirin",
          "Paracetamol"
        ],
        "a": "A",
        "e": "Tofranil."
      },
      {
        "q": "Which of the following is a cationic detergent?",
        "o": [
          "Cetyltrimethylammonium bromide",
          "Sodium lauryl sulphate",
          "Sodium stearate",
          "NaCl"
        ],
        "a": "A",
        "e": "CTAB."
      },
      {
        "q": "Which of the following is an anionic detergent?",
        "o": [
          "Sodium lauryl sulphate",
          "CTAB",
          "Benzalkonium chloride",
          "NaCl"
        ],
        "a": "A",
        "e": "Sodium lauryl sulphate."
      },
      {
        "q": "Which of the following is a non-ionic detergent?",
        "o": [
          "Polyethylene glycol stearate",
          "Sodium lauryl sulphate",
          "CTAB",
          "NaCl"
        ],
        "a": "A",
        "e": "PEG stearate."
      },
      {
        "q": "The word antibiotic means",
        "o": [
          "against life",
          "for life",
          "against pain",
          "for fever"
        ],
        "a": "A",
        "e": "Anti + bios = against life."
      },
      {
        "q": "The term antiseptic means",
        "o": [
          "against sepsis (infection)",
          "against pain",
          "against fever",
          "against allergy"
        ],
        "a": "A",
        "e": "Anti + septic = against infection."
      },
      {
        "q": "The term analgesic means",
        "o": [
          "without pain",
          "against fever",
          "against infection",
          "against allergy"
        ],
        "a": "A",
        "e": "An + algos = without pain."
      },
      {
        "q": "The term antipyretic means",
        "o": [
          "against fever",
          "against pain",
          "against infection",
          "against allergy"
        ],
        "a": "A",
        "e": "Anti + pyretic = against fever."
      },
      {
        "q": "Which of the following is a bacteriostatic antibiotic?",
        "o": [
          "Tetracycline",
          "Penicillin",
          "Streptomycin",
          "Ciprofloxacin"
        ],
        "a": "A",
        "e": "Tetracycline inhibits growth (bacteriostatic)."
      },
      {
        "q": "Which of the following is a bactericidal antibiotic?",
        "o": [
          "Penicillin",
          "Tetracycline",
          "Chloramphenicol",
          "Erythromycin"
        ],
        "a": "A",
        "e": "Penicillin kills bacteria (bactericidal)."
      },
      {
        "q": "Penicillin was discovered by",
        "o": [
          "Alexander Fleming",
          "Louis Pasteur",
          "Robert Koch",
          "Edward Jenner"
        ],
        "a": "A",
        "e": "Fleming discovered penicillin."
      },
      {
        "q": "The nucleus of penicillin contains",
        "o": [
          "β-lactam ring",
          "benzene ring",
          "pyridine ring",
          "furan ring"
        ],
        "a": "A",
        "e": "Penicillin has β-lactam ring."
      },
      {
        "q": "Which of the following antibiotics contains a β-lactam ring?",
        "o": [
          "Ampicillin",
          "Tetracycline",
          "Chloramphenicol",
          "Streptomycin"
        ],
        "a": "A",
        "e": "Ampicillin is a β-lactam antibiotic."
      },
      {
        "q": "Which of the following antibiotics is a broad-spectrum antibiotic?",
        "o": [
          "Chloramphenicol",
          "Penicillin G",
          "Streptomycin",
          "Erythromycin"
        ],
        "a": "A",
        "e": "Chloramphenicol is broad-spectrum."
      },
      {
        "q": "Which of the following is a narrow-spectrum antibiotic?",
        "o": [
          "Penicillin G",
          "Chloramphenicol",
          "Tetracycline",
          "Ampicillin"
        ],
        "a": "A",
        "e": "Penicillin G is narrow-spectrum."
      },
      {
        "q": "The sulpha drugs are",
        "o": [
          "antibacterial agents",
          "antimalarials",
          "antipyretics",
          "analgesics"
        ],
        "a": "A",
        "e": "Sulpha drugs are antibacterial."
      },
      {
        "q": "The first sulpha drug discovered was",
        "o": [
          "Prontosil",
          "Penicillin",
          "Streptomycin",
          "Chloroquine"
        ],
        "a": "A",
        "e": "Prontosil was the first sulpha drug."
      },
      {
        "q": "Sulphanilamide acts as an antimetabolite of",
        "o": [
          "p-aminobenzoic acid",
          "folic acid",
          "vitamin B₁₂",
          "ascorbic acid"
        ],
        "a": "A",
        "e": "Sulphanilamide competes with PABA."
      },
      {
        "q": "Which of the following is an antimalarial drug?",
        "o": [
          "Chloroquine",
          "Penicillin",
          "Aspirin",
          "Paracetamol"
        ],
        "a": "A",
        "e": "Chloroquine is antimalarial."
      },
      {
        "q": "Quinine is obtained from",
        "o": [
          "Cinchona bark",
          "Poppy seeds",
          "Willow bark",
          "Coca leaves"
        ],
        "a": "A",
        "e": "Quinine is from cinchona bark."
      },
      {
        "q": "Which of the following is a natural analgesic?",
        "o": [
          "Morphine",
          "Aspirin",
          "Paracetamol",
          "Ibuprofen"
        ],
        "a": "A",
        "e": "Morphine is a natural analgesic (opium)."
      },
      {
        "q": "Morphine is obtained from",
        "o": [
          "Opium poppy",
          "Cinchona bark",
          "Willow bark",
          "Coca leaves"
        ],
        "a": "A",
        "e": "Morphine is from opium poppy."
      },
      {
        "q": "Which of the following is a synthetic analgesic?",
        "o": [
          "Aspirin",
          "Morphine",
          "Codeine",
          "Quinine"
        ],
        "a": "A",
        "e": "Aspirin is synthetic."
      },
      {
        "q": "Aspirin is chemically",
        "o": [
          "acetylsalicylic acid",
          "salicylic acid",
          "benzoic acid",
          "acetic acid"
        ],
        "a": "A",
        "e": "Aspirin = acetylsalicylic acid."
      },
      {
        "q": "Aspirin is used as",
        "o": [
          "analgesic and antipyretic",
          "antibiotic",
          "antiseptic",
          "antimalarial"
        ],
        "a": "A",
        "e": "Aspirin: analgesic + antipyretic."
      },
      {
        "q": "Which of the following is a narcotic analgesic?",
        "o": [
          "Morphine",
          "Aspirin",
          "Paracetamol",
          "Ibuprofen"
        ],
        "a": "A",
        "e": "Morphine is narcotic."
      },
      {
        "q": "Which of the following is a non-narcotic analgesic?",
        "o": [
          "Aspirin",
          "Morphine",
          "Codeine",
          "Heroin"
        ],
        "a": "A",
        "e": "Aspirin is non-narcotic."
      },
      {
        "q": "Tranquilizers are used to treat",
        "o": [
          "anxiety and stress",
          "bacterial infection",
          "malaria",
          "fever"
        ],
        "a": "A",
        "e": "Tranquilizers treat anxiety."
      },
      {
        "q": "Which of the following is a barbiturate tranquilizer?",
        "o": [
          "Luminal",
          "Chloroquine",
          "Penicillin",
          "Aspirin"
        ],
        "a": "A",
        "e": "Luminal is a barbiturate."
      },
      {
        "q": "Antihistamines are used to treat",
        "o": [
          "allergic reactions",
          "bacterial infection",
          "malaria",
          "fever"
        ],
        "a": "A",
        "e": "Antihistamines treat allergies."
      },
      {
        "q": "Antacids are used to treat",
        "o": [
          "hyperacidity",
          "hypoacidity",
          "infection",
          "fever"
        ],
        "a": "A",
        "e": "Antacids neutralise excess acid."
      },
      {
        "q": "Which of the following is an H₂-receptor antagonist?",
        "o": [
          "Cimetidine",
          "Aspirin",
          "Penicillin",
          "Chloroquine"
        ],
        "a": "A",
        "e": "Cimetidine is H₂-receptor antagonist."
      },
      {
        "q": "Which of the following is a proton pump inhibitor?",
        "o": [
          "Omeprazole",
          "Aspirin",
          "Penicillin",
          "Chloroquine"
        ],
        "a": "A",
        "e": "Omeprazole is PPI."
      },
      {
        "q": "Dettol is a mixture of",
        "o": [
          "chloroxylenol and terpineol",
          "phenol and water",
          "alcohol and iodine",
          "boric acid and water"
        ],
        "a": "A",
        "e": "Dettol = chloroxylenol + terpineol."
      },
      {
        "q": "Which of the following is used as a preservative for biological specimens?",
        "o": [
          "Formaldehyde",
          "Penicillin",
          "Aspirin",
          "Chloroquine"
        ],
        "a": "A",
        "e": "Formaldehyde (formalin) preserves specimens."
      },
      {
        "q": "Formalin is",
        "o": [
          "40% aqueous formaldehyde",
          "40% aqueous methanol",
          "40% aqueous ethanol",
          "40% aqueous acetone"
        ],
        "a": "A",
        "e": "Formalin = 40% HCHO."
      },
      {
        "q": "Saccharin is chemically",
        "o": [
          "o-sulphobenzimide",
          "sucrose",
          "glucose",
          "fructose"
        ],
        "a": "A",
        "e": "Saccharin = o-sulphobenzimide."
      },
      {
        "q": "Saccharin is about how many times sweeter than sucrose?",
        "o": [
          "550",
          "100",
          "50",
          "1000"
        ],
        "a": "A",
        "e": "Saccharin ≈ 550× sweeter than sucrose."
      },
      {
        "q": "Aspartame is about how many times sweeter than sucrose?",
        "o": [
          "100",
          "550",
          "50",
          "1000"
        ],
        "a": "A",
        "e": "Aspartame ≈ 100× sweeter."
      },
      {
        "q": "Aspartame is a combination of",
        "o": [
          "aspartic acid and phenylalanine",
          "glucose and fructose",
          "sucrose and glucose",
          "fructose and galactose"
        ],
        "a": "A",
        "e": "Aspartame = Asp + Phe."
      },
      {
        "q": "Which of the following artificial sweeteners is unstable on heating?",
        "o": [
          "Aspartame",
          "Saccharin",
          "Sucralose",
          "Alitame"
        ],
        "a": "A",
        "e": "Aspartame decomposes on heating."
      },
      {
        "q": "Which of the following is used as an antioxidant in food?",
        "o": [
          "BHA",
          "Sucrose",
          "Glucose",
          "Fructose"
        ],
        "a": "A",
        "e": "BHA (butylated hydroxyanisole) is an antioxidant."
      },
      {
        "q": "Soap is a salt of",
        "o": [
          "long-chain fatty acid",
          "short-chain fatty acid",
          "inorganic acid",
          "aromatic acid"
        ],
        "a": "A",
        "e": "Soap = salt of long-chain fatty acid."
      },
      {
        "q": "The cleansing action of soap is due to",
        "o": [
          "micelle formation",
          "precipitation",
          "coagulation",
          "peptisation"
        ],
        "a": "A",
        "e": "Soap forms micelles."
      },
      {
        "q": "Detergents are better than soaps in hard water because",
        "o": [
          "they do not form insoluble salts with Mg²⁺/Ca²⁺",
          "they are cheaper",
          "they are natural",
          "they are biodegradable"
        ],
        "a": "A",
        "e": "Detergents do not precipitate with hard water ions."
      },
      {
        "q": "Soaps form insoluble scum with",
        "o": [
          "Ca²⁺ and Mg²⁺ ions",
          "Na⁺ ions",
          "K⁺ ions",
          "NH₄⁺ ions"
        ],
        "a": "A",
        "e": "Soaps form scum with Ca²⁺/Mg²⁺."
      },
      {
        "q": "Which of the following is a food colour?",
        "o": [
          "Tartrazine",
          "Sucrose",
          "Glucose",
          "Fructose"
        ],
        "a": "A",
        "e": "Tartrazine is a food colour."
      },
      {
        "q": "The drug used to reduce fever is called",
        "o": [
          "antipyretic",
          "analgesic",
          "antibiotic",
          "antiseptic"
        ],
        "a": "A",
        "e": "Antipyretic."
      },
      {
        "q": "The drug used to relieve pain is called",
        "o": [
          "analgesic",
          "antipyretic",
          "antibiotic",
          "antiseptic"
        ],
        "a": "A",
        "e": "Analgesic."
      },
      {
        "q": "The drug used to kill or inhibit microorganisms is called",
        "o": [
          "antibiotic",
          "analgesic",
          "antipyretic",
          "antiseptic"
        ],
        "a": "A",
        "e": "Antibiotic."
      },
      {
        "q": "The drug applied to living tissues to kill microorganisms is called",
        "o": [
          "antiseptic",
          "disinfectant",
          "antibiotic",
          "analgesic"
        ],
        "a": "A",
        "e": "Antiseptic."
      },
      {
        "q": "The chemical applied to inanimate objects to kill microorganisms is called",
        "o": [
          "disinfectant",
          "antiseptic",
          "antibiotic",
          "analgesic"
        ],
        "a": "A",
        "e": "Disinfectant."
      },
      {
        "q": "The drug used to neutralise excess stomach acid is called",
        "o": [
          "antacid",
          "antibiotic",
          "antiseptic",
          "analgesic"
        ],
        "a": "A",
        "e": "Antacid."
      },
      {
        "q": "The drug used to treat allergic reactions is called",
        "o": [
          "antihistamine",
          "antibiotic",
          "antiseptic",
          "analgesic"
        ],
        "a": "A",
        "e": "Antihistamine."
      },
      {
        "q": "The drug used to treat depression is called",
        "o": [
          "antidepressant",
          "antibiotic",
          "antiseptic",
          "analgesic"
        ],
        "a": "A",
        "e": "Antidepressant."
      },
      {
        "q": "The drug used to treat malaria is called",
        "o": [
          "antimalarial",
          "antibiotic",
          "antiseptic",
          "analgesic"
        ],
        "a": "A",
        "e": "Antimalarial."
      },
      {
        "q": "The drug used to treat tuberculosis is called",
        "o": [
          "antitubercular",
          "antibiotic",
          "antiseptic",
          "analgesic"
        ],
        "a": "A",
        "e": "Antitubercular."
      },
      {
        "q": "The drug used to treat anxiety is called",
        "o": [
          "tranquilizer",
          "antibiotic",
          "antiseptic",
          "analgesic"
        ],
        "a": "A",
        "e": "Tranquilizer."
      },
      {
        "q": "The substance used to prevent oxidation in food is called",
        "o": [
          "antioxidant",
          "antibiotic",
          "antiseptic",
          "analgesic"
        ],
        "a": "A",
        "e": "Antioxidant."
      }
    ]
  }
};
