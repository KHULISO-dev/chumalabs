// Mock API for experiments data
window.experimentsAPI = {
    // Get all experiments
    async getExperiments() {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve([
                    {
                        id: 'bio-teflon-phase1',
                        title: 'Project Bio-Teflon: Phase 1',
                        subtitle: 'Material Preparation & Synthesis',
                        description: 'Extraction of chitosan from Imbrasia belina, propagation of Lactobacillus cultures, and synthesis of micro-fibrillated cellulose for bio-coating development.',
                        status: 'completed',
                        category: 'biomaterials',
                        date: 'November 2025',
                        tags: ['Biomaterials', 'Food Preservation', 'Sustainability'],
                        duration: '4 weeks',
                        materials: 'Local, Low-cost',
                        abstract: `
                            <p>The following document outlines the experimental procedures for the synthesis of core components for "Project Bio-Teflon," an initiative to develop a novel, multi-faceted bio-coating to mitigate post-harvest fungal spoilage in soft fruits. This phase focuses on the local production of chitosan from Imbrasia belina (Mopane worm), the preparation of a Lactobacillus culture, and the generation of micro-fibrillated cellulose.</p>
                        `,
                        safety: `
                            <ul>
                                <li>Personal Protective Equipment (PPE) including lab coats, gloves, and safety goggles MUST be worn at all times.</li>
                                <li>Sodium Hydroxide (NaOH) is a corrosive base. Handle with care, avoid skin contact, and use in a well-ventilated area.</li>
                                <li>All glassware and equipment must be properly cleaned and, where possible, sterilized before use to prevent contamination.</li>
                            </ul>
                        `,
                        procedures: `
                            <h2>Experiment 1: Chitosan Extraction from Imbrasia belina</h2>
                            <div class="objective">
                                <h3>Objective</h3>
                                <p>To extract crude chitosan from the exoskeletons of Mopane worms through a process of demineralization and deproteinization.</p>
                            </div>
                            
                            <div class="materials">
                                <h3>Materials & Equipment</h3>
                                <ul>
                                    <li>Dried Mopane worms (50g)</li>
                                    <li>Mortar and Pestle or Mechanical Grinder</li>
                                    <li>1M Acetic Acid Solution (Vinegar can be used as a source)</li>
                                    <li>1M Sodium Hydroxide (NaOH) Solution</li>
                                    <li>Deionized Water</li>
                                    <li>Glass Beakers (2x 500mL)</li>
                                    <li>Magnetic Stirrer & Hotplate (optional)</li>
                                    <li>Filter Paper & Funnel</li>
                                    <li>pH Paper</li>
                                    <li>Drying Oven or Desiccator</li>
                                </ul>
                            </div>
                            
                            <div class="procedure">
                                <h3>Procedure</h3>
                                <ol>
                                    <li><strong>Grinding:</strong> Using a mortar and pestle, grind the dried Mopane worms into a fine, homogeneous powder.</li>
                                    <li><strong>Demineralization:</strong>
                                        <ol type="a">
                                            <li>Transfer the powder to a 500mL beaker.</li>
                                            <li>Add 200mL of 1M Acetic Acid solution to fully submerge the powder.</li>
                                            <li>Stir the mixture at room temperature for 6-8 hours.</li>
                                            <li>Filter the mixture using filter paper and a funnel. Retain the solid residue.</li>
                                            <li>Rinse the solid residue with deionized water until the filtrate is neutral (pH ~7).</li>
                                        </ol>
                                    </li>
                                    <li><strong>Deproteinization:</strong>
                                        <ol type="a">
                                            <li>Transfer the demineralized solid to a clean 500mL beaker.</li>
                                            <li>Carefully add 200mL of 1M NaOH solution to submerge the solid.</li>
                                            <li>Stir the mixture at room temperature for 6-8 hours.</li>
                                            <li>Filter the mixture and retain the solid residue.</li>
                                            <li>Rinse the solid residue thoroughly with deionized water until the filtrate is neutral (pH ~7).</li>
                                        </ol>
                                    </li>
                                    <li><strong>Drying:</strong> Spread the final, purified solid (crude chitosan) on a watch glass and dry in an oven at 60°C for 24 hours or until a constant weight is achieved. Store in a sealed container.</li>
                                </ol>
                            </div>

                            <h2>Experiment 2: Preparation of Lactobacillus Culture</h2>
                            <div class="objective">
                                <h3>Objective</h3>
                                <p>To propagate and maintain an active liquid culture of Lactobacillus species from a commercial yogurt source.</p>
                            </div>
                            
                            <div class="materials">
                                <h3>Materials & Equipment</h3>
                                <ul>
                                    <li>Commercial Plain Yogurt with Live/Active Cultures (50g)</li>
                                    <li>Sterile Nutrient Broth or Sterile Milk (200mL)</li>
                                    <li>Sterile 500mL Erlenmeyer Flask</li>
                                    <li>Incubator or Warm Storage (approx. 37°C)</li>
                                    <li>Laminar Flow Hood (recommended)</li>
                                    <li>Inoculation Loop</li>
                                </ul>
                            </div>
                            
                            <div class="procedure">
                                <h3>Procedure</h3>
                                <ol>
                                    <li><strong>Inoculation:</strong> Under aseptic conditions, transfer 10g of yogurt into the flask containing 200mL of sterile nutrient broth/milk.</li>
                                    <li><strong>Incubation:</strong> Loosely cover the flask to allow gas exchange and place it in an incubator set to 37°C for 24-48 hours.</li>
                                    <li><strong>Verification:</strong> Observe the culture for signs of growth, including turbidity (cloudiness) and a characteristic sour aroma. This confirms a successful active culture. Store at 4°C for short-term use.</li>
                                </ol>
                            </div>

                            <h2>Experiment 3: Synthesis of Micro-fibrillated Cellulose (MFC)</h2>
                            <div class="objective">
                                <h3>Objective</h3>
                                <p>To produce a micro-fibrillated cellulose powder from a pure cellulose source to induce a superhydrophobic surface topology.</p>
                            </div>
                            
                            <div class="materials">
                                <h3>Materials & Equipment</h3>
                                <ul>
                                    <li>Filter Paper or Pure Cotton Balls (Whatman Grade 1 recommended)</li>
                                    <li>Laboratory Blender</li>
                                    <li>1M Acetic Acid Solution</li>
                                    <li>Beakers (250mL)</li>
                                    <li>Drying Oven</li>
                                    <li>Mortar and Pestle</li>
                                </ul>
                            </div>
                            
                            <div class="procedure">
                                <h3>Procedure</h3>
                                <ol>
                                    <li><strong>Pulping:</strong> Tear the filter paper/cotton into small pieces and place them in a blender.</li>
                                    <li><strong>Hydrolysis:</strong> Add 150mL of a 1M Acetic Acid solution to the blender. Blend at high speed for 10-15 minutes until a homogeneous, viscous slurry is formed.</li>
                                    <li><strong>Drying:</strong> Pour the slurry into a beaker and dry in an oven at 60°C until all moisture has evaporated, forming a solid film or cake.</li>
                                    <li><strong>Grinding:</strong> Using a mortar and pestle, grind the dried cellulose film into the finest powder possible. This is the MFC powder. Store in a sealed container.</li>
                                </ol>
                            </div>
                        `,
                        results: `
                            <p>Phase 1 completed successfully. All three core components (chitosan, Lactobacillus culture, and micro-fibrillated cellulose) were successfully synthesized and are ready for the coating formulation phase.</p>
                            <div class="results-metrics">
                                <div class="metric">
                                    <strong>Chitosan Yield:</strong> 12g from 50g Mopane worms
                                </div>
                                <div class="metric">
                                    <strong>Lactobacillus Culture:</strong> Active and viable after 48 hours
                                </div>
                                <div class="metric">
                                    <strong>MFC Quality:</strong> Fine powder with good fibril structure
                                </div>
                            </div>
                        `,
                        conclusion: `
                            <p>Upon successful completion of these three experiments, the researcher now possesses the three core components required for the subsequent phase: coating formulation and efficacy testing. All products have been properly labeled with content, date of synthesis, and researcher's initials.</p>
                            <p>The next phase will focus on combining these materials into an effective bio-coating and testing its antifungal properties on soft fruits.</p>
                        `
                    },
                    {
                        id: 'eco-binder-trials',
                        title: 'Eco-Binder Prototype Trials',
                        subtitle: 'Starch-Chitosan Composite Development',
                        description: 'Developing sustainable binding agents using starch-based materials combined with Mopane-derived chitosan for agricultural applications.',
                        status: 'active',
                        category: 'biomaterials',
                        date: 'October 2025',
                        tags: ['Biomaterials', 'Agriculture', 'Composite Materials'],
                        duration: '6 weeks',
                        materials: 'Local Starches, Chitosan'
                    },
                    {
                        id: 'microbiome-coatings',
                        title: 'Microbiome Protective Coatings',
                        subtitle: 'Beneficial Microbe Formulations',
                        description: 'Developing protective coatings using beneficial microbes to extend shelf life of fresh produce and reduce chemical fungicide usage.',
                        status: 'active',
                        category: 'microbiology',
                        date: 'September 2025',
                        tags: ['Microbiology', 'Food Safety', 'Biocontrol'],
                        duration: '8 weeks',
                        materials: 'Microbial Cultures, Natural Carriers'
                    },
                    {
                        id: 'local-cellulose',
                        title: 'Local Cellulose Sources',
                        subtitle: 'Agricultural Waste Utilization',
                        description: 'Screening and characterization of cellulose sources from local agricultural waste for biomaterial applications.',
                        status: 'completed',
                        category: 'biomaterials',
                        date: 'August 2025',
                        tags: ['Cellulose', 'Waste Valorization', 'Local Materials'],
                        duration: '3 weeks',
                        materials: 'Agricultural Waste'
                    }
                ]);
            }, 500);
        });
    },

    // Get single experiment by ID
    async getExperimentById(id) {
        const experiments = await this.getExperiments();
        return experiments.find(exp => exp.id === id) || null;
    },

    // Get experiments by category
    async getExperimentsByCategory(category) {
        const experiments = await this.getExperiments();
        return experiments.filter(exp => exp.category === category);
    },

    // Get experiments by status
    async getExperimentsByStatus(status) {
        const experiments = await this.getExperiments();
        return experiments.filter(exp => exp.status === status);
    }
};