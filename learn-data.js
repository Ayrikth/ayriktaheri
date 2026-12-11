/* ───────────────────────────────────────────────────────────
   EDIT HERE to publish new content. This is the only file you
   touch day to day.

   To post today's lesson: find its entry and add a `date`
   and a `body`. Lessons without both show as "Coming soon".
   To add a lesson: copy one { ... } block inside `lessons`.
   To add a module: copy a whole module block.
   `body` is plain HTML (<p>, <h3>, <ul>, <img>, <a>...).
   ─────────────────────────────────────────────────────────── */
window.LEARN = {
  title: "Learning Tissue Engineering",
  intro: "I'm learning tissue engineering in public, one day at a time. Follow the modules in order, read what I learned each day, and tick lessons off as you go.",
  modules: [
    {
      id: "foundations",
      title: "Module 1: Foundations",
      summary: "Cell biology, the extracellular matrix, and what tissue engineering is trying to do.",
      lessons: [
        {
          id: "what-is-te",
          title: "What is tissue engineering?",
          date: "2026-12-11",
          minutes: 5,
          body: `
            <p>Tissue engineering combines <strong>cells</strong>, <strong>scaffolds</strong> and <strong>signals</strong> to build or repair biological tissue.</p>
            <h3>The three pillars</h3>
            <ul>
              <li><strong>Cells</strong>: the living building blocks.</li>
              <li><strong>Scaffold</strong>: a structure that guides growth.</li>
              <li><strong>Signals</strong>: growth factors, mechanical and electrical cues.</li>
            </ul>
            <p><em>Sample text. Replace it with your own day-1 notes.</em></p>`
        },
        { id: "cell-types", title: "Cell types: stem, primary, cell lines", minutes: 6 },
        { id: "ecm", title: "The extracellular matrix", minutes: 6 }
      ]
    },
    {
      id: "scaffolds",
      title: "Module 2: Scaffolds & Biomaterials",
      summary: "Natural and synthetic materials, hydrogels, porosity and fabrication methods.",
      lessons: [
        { id: "biomaterials", title: "Biomaterials overview", minutes: 6 },
        { id: "hydrogels", title: "Hydrogels", minutes: 6 },
        { id: "fabrication", title: "Fabrication: electrospinning & 3D bioprinting", minutes: 8 }
      ]
    },
    {
      id: "culture",
      title: "Module 3: Cell Culture & Bioreactors",
      summary: "Culture conditions, mechanical stimulation, perfusion and scale-up.",
      lessons: [
        { id: "culture-basics", title: "Cell culture basics", minutes: 6 },
        { id: "bioreactors", title: "Bioreactors", minutes: 7 }
      ]
    }
  ]
};
