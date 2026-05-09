import { motion } from 'framer-motion';

export default function MolecularDockingWebsite() {
  const services = [
    { icon: '🔬', title: 'Molecular Docking' },
    { icon: '🧬', title: 'Protein Modeling' },
    { icon: '⚗️', title: 'Virtual Screening' },
    { icon: '🛡️', title: 'ADMET Prediction' }
  ];

  const workflow = [
    'Target Identification',
    'Protein Preparation',
    'Ligand Preparation',
    'Molecular Docking',
    'Interaction Analysis',
    'Molecular Dynamics Simulation',
    'Final Report Delivery'
  ];

  const applications = [
    'Cancer Research',
    'Antiviral Drug Discovery',
    'Antibacterial Research',
    'Neurological Disorders',
    'Natural Product Screening',
    'Enzyme Inhibitor Design',
    'Vaccine Research',
    'Personalized Medicine'
  ];

  const blogs = [
    {
      title: 'AI in Drug Discovery',
      desc: 'How machine learning is transforming molecular docking workflows.'
    },
    {
      title: 'Top Docking Tools',
      desc: 'Comparing AutoDock, Glide, MOE, and GOLD platforms.'
    },
    {
      title: 'Simulation Trends',
      desc: 'Future of molecular dynamics in pharmaceutical R&D.'
    }
  ];

  const stats = [
    ['500+', 'Projects Completed'],
    ['100+', 'Research Publications'],
    ['50+', 'Global Clients'],
    ['98%', 'Client Satisfaction']
  ];

  const pricingPlans = [
    {
      tier: 'Free',
      users: 'Academic / Evaluation',
      limits: '01 short jobs/mo, 1 concurrent, basic queue',
      price: '$0'
    },
    {
      tier: 'Starter',
      users: 'Individual Researchers',
      limits: '5 jobs/mo, 1 concurrent, basic support, score export',
      price: '$4.9'
    },
    {
      tier: 'Pro',
      users: 'Small Labs',
      limits: '50 jobs/mo, 2 concurrent, priority queue, API keys, user roles',
      price: '$29.9'
    },
    {
      tier: 'Enterprise',
      users: 'Companies / CROs',
      limits: 'Custom throughput, dedicated instances, SSO, SLA, on-prem deployment',
      price: 'Custom'
    }
  ];

  return (
    <div className="font-sans text-gray-800 bg-white min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-slate-950 via-blue-900 to-indigo-800 text-white py-24 px-6 text-center overflow-hidden">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10"
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            AI-Powered Molecular Docking Solutions
          </h1>
          <p className="max-w-3xl mx-auto text-xl text-gray-200 mb-8">
            Accelerate pharmaceutical innovation with computational biology,
            molecular docking, virtual screening, and simulation workflows.
          </p>

          <div className="flex justify-center gap-4 flex-wrap">
            <button className="bg-white text-blue-900 px-8 py-4 rounded-2xl font-semibold shadow-lg">
              Start Your Project →
            </button>
            <button className="border border-white px-8 py-4 rounded-2xl font-semibold">
              View Case Studies
            </button>
          </div>
        </motion.div>
      </section>

      {/* Services */}
      <section className="py-20 px-8 max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12">Advanced Research Solutions</h2>
        <div className="grid md:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-white shadow-xl p-6 rounded-3xl text-center">
              <div className="text-5xl mb-4">{service.icon}</div>
              <h3 className="font-bold">{service.title}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-gray-50 py-20 px-8">
        <h2 className="text-4xl font-bold text-center mb-12">Why Choose Us?</h2>
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {[
            ['High Accuracy', 'Powered by AutoDock Vina, Glide, MOE, GROMACS, and AMBER.'],
            ['Fast Turnaround', 'Receive detailed reports within 3–7 business days.'],
            ['Publication Support', 'Publication-ready reports and manuscript support.']
          ].map(([title, desc], index) => (
            <div key={index} className="bg-white p-6 rounded-2xl shadow">
              <h3 className="font-bold text-xl mb-3">{title}</h3>
              <p>{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Workflow */}
      <section className="py-20 px-8 max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12">Our Workflow</h2>
        <div className="grid md:grid-cols-4 gap-6">
          {workflow.map((step, index) => (
            <div key={index} className="border rounded-2xl p-5 text-center shadow-sm">
              <span className="text-blue-700 font-bold">Step {index + 1}</span>
              <h3 className="mt-2 font-semibold">{step}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* Applications */}
      <section className="bg-blue-50 py-20 px-8">
        <h2 className="text-4xl font-bold text-center mb-12">Applications</h2>
        <div className="grid md:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {applications.map((app, index) => (
            <div key={index} className="bg-white rounded-xl shadow-sm p-5 text-center">
              {app}
            </div>
          ))}
        </div>
      </section>

      {/* Chemical Structure Drawing Tool + SMILES Generator */}
      <section className="py-20 px-8 bg-white">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Interactive Chemical Structure & SMILES Generator</h2>
          <p className="text-lg text-gray-600 max-w-4xl mx-auto mb-10">
            Users can either draw chemical structures or input SMILES strings. Both tools are connected—drawing a structure automatically generates a SMILES string, and entering a SMILES string automatically renders the chemical structure.
          </p>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Chemical Drawing Panel */}
            <div className="bg-gray-100 rounded-3xl shadow-lg p-8 min-h-[450px] flex flex-col justify-center items-center">
              <div className="text-6xl mb-4">🧪</div>
              <h3 className="text-2xl font-bold mb-4">Chemical Structure Drawing Tool</h3>
              <p className="text-gray-600 mb-6 text-center">
                Draw your molecule using integrated Marvin JS chemical editor. Structures automatically sync with SMILES generation using backend APIs.
              </p>

              <div className="w-full bg-white rounded-xl p-6 border-dashed border-2 border-gray-300 min-h-[250px] flex items-center justify-center">
                <p className="text-gray-500">Live Marvin JS Editor Integration (API Connected)</p>
              </div>

              <button className="mt-6 bg-blue-700 text-white px-6 py-3 rounded-xl">
                Generate SMILES Automatically
              </button>
            </div>

            {/* SMILES Generator Panel */}
            <div className="bg-blue-50 rounded-3xl shadow-lg p-8 min-h-[450px] flex flex-col justify-center items-center">
              <div className="text-6xl mb-4">⚛️</div>
              <h3 className="text-2xl font-bold mb-4">SMILES Input Generator</h3>
              <p className="text-gray-600 mb-6 text-center">
                Paste or type a SMILES string to instantly generate the chemical structure.
              </p>

              <textarea
                placeholder="Enter SMILES string here..."
                className="w-full h-40 p-4 rounded-xl border border-gray-300 mb-6"
              ></textarea>

              <button className="bg-blue-700 text-white px-6 py-3 rounded-xl">
                Generate Chemical Structure
              </button>
            </div>
          </div>

          <div className="mt-10 bg-green-50 p-6 rounded-2xl text-left">
            <h4 className="font-bold text-xl mb-3">Bi-directional Workflow:</h4>
            <ul className="list-disc ml-6 space-y-2 text-gray-700">
              <li>Draw structure → Auto-generate SMILES</li>
              <li>Input SMILES → Auto-render structure</li>
              <li>Export MOL/SDF/PNG formats</li>
              <li>Submit directly for molecular docking studies</li>
            </ul>
          </div>

          <div className="mt-8 text-left bg-blue-50 p-6 rounded-2xl">
            <h4 className="font-bold text-xl mb-3">Recommended Integrations:</h4>
            <ul className="list-disc ml-6 space-y-2 text-gray-700">
              <li>Marvin JS (enterprise-grade chemical editor)</li>
              <li>Ketcher (open-source alternative)</li>
              <li>JSME Molecular Editor</li>
              <li>Mol* for 3D visualization</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Molecular Docking Wizard */}
      <section className="py-20 px-8 bg-slate-950 text-white">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Automated Molecular Docking Wizard</h2>
          <p className="text-lg text-gray-300 max-w-4xl mx-auto mb-12">
            A step-by-step docking workflow powered by AutoDock Vina. Users can upload protein and ligand files, prepare structures, generate docking grids, and run docking simulations directly from the platform.
          </p>

          <div className="grid md:grid-cols-4 gap-8">
            {/* Step 1 */}
            <div className="bg-white/10 backdrop-blur-lg p-6 rounded-3xl shadow-lg">
              <div className="text-5xl mb-4">🧬</div>
              <h3 className="text-2xl font-bold mb-3">Step 1: Protein Preparation</h3>
              <ul className="text-left text-gray-300 space-y-2">
                <li>• Upload PDB file</li>
                <li>• Remove water molecules</li>
                <li>• Add hydrogens</li>
                <li>• Fix missing residues</li>
                <li>• Energy minimization</li>
              </ul>
              <button className="mt-6 bg-blue-600 px-5 py-3 rounded-xl w-full">
                Upload Protein
              </button>
            </div>

            {/* Step 2 */}
            <div className="bg-white/10 backdrop-blur-lg p-6 rounded-3xl shadow-lg">
              <div className="text-5xl mb-4">🧪</div>
              <h3 className="text-2xl font-bold mb-3">Step 2: Ligand Preparation</h3>
              <ul className="text-left text-gray-300 space-y-2">
                <li>• Draw molecule</li>
                <li>• Upload MOL/SDF</li>
                <li>• Convert to PDBQT</li>
                <li>• Protonation</li>
                <li>• Geometry optimization</li>
              </ul>
              <button className="mt-6 bg-blue-600 px-5 py-3 rounded-xl w-full">
                Prepare Ligand
              </button>
            </div>

            {/* Step 3 */}
            <div className="bg-white/10 backdrop-blur-lg p-6 rounded-3xl shadow-lg">
              <div className="text-5xl mb-4">📦</div>
              <h3 className="text-2xl font-bold mb-3">Step 3: Grid Generation</h3>
              <ul className="text-left text-gray-300 space-y-2">
                <li>• Select active site</li>
                <li>• Define grid center</li>
                <li>• Set grid dimensions</li>
                <li>• Visualize binding pocket</li>
              </ul>
              <button className="mt-6 bg-blue-600 px-5 py-3 rounded-xl w-full">
                Generate Grid
              </button>
            </div>

            {/* Step 4 */}
            <div className="bg-white/10 backdrop-blur-lg p-6 rounded-3xl shadow-lg">
              <div className="text-5xl mb-4">⚙️</div>
              <h3 className="text-2xl font-bold mb-3">Step 4: Docking Wizard</h3>
              <ul className="text-left text-gray-300 space-y-2">
                <li>• Run AutoDock Vina</li>
                <li>• Generate binding scores</li>
                <li>• Visualize poses</li>
                <li>• Export docking report</li>
                <li>• Download docking poses (PDB/PDBQT)</li>
                <li>• Export docking score table (CSV/Excel)</li>
              </ul>
              <button className="mt-6 bg-green-600 px-5 py-3 rounded-xl w-full font-bold">
                Run Docking
              </button>
            </div>
          </div>

          <div className="mt-12 bg-white/10 p-8 rounded-3xl text-left">
            <h3 className="text-2xl font-bold mb-4">Backend Workflow (AutoDock Vina Integration)</h3>
            <pre className="bg-black p-4 rounded-xl overflow-x-auto text-green-400 text-sm">
{`/api/protein-upload → Protein preparation
/api/ligand-upload → Ligand preparation
/api/grid-generation → Grid box creation
/api/run-vina-docking → AutoDock Vina execution
/api/generate-smiles → Structure → SMILES conversion
/api/render-structure → SMILES → Structure rendering
/api/download-poses → Pose download
/api/export-scores → CSV/Excel export`}
            </pre>
            <p className="text-gray-300 mt-4">
              Infrastructure Stack: Python + AutoDock Vina + MGLTools + RDKit + FastAPI + Docker + AWS/GCP.
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 px-8 bg-white">
        <div className="grid md:grid-cols-4 gap-8 text-center max-w-6xl mx-auto">
          {stats.map(([value, label], index) => (
            <div key={index}>
              <h3 className="text-5xl font-bold text-blue-700">{value}</h3>
              <p>{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 px-8 bg-gray-50">
        <h2 className="text-4xl font-bold text-center mb-12">Pricing Plans</h2>
        <div className="grid md:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {pricingPlans.map((plan, index) => (
            <div key={index} className="bg-white p-6 rounded-3xl shadow-lg border">
              <h3 className="text-2xl font-bold mb-3 text-blue-700">{plan.tier}</h3>
              <p className="font-semibold mb-2">{plan.users}</p>
              <p className="text-gray-600 mb-4">{plan.limits}</p>
              <p className="text-3xl font-bold">{plan.price}</p>
            </div>
          ))}
        </div>

        <div className="max-w-5xl mx-auto mt-10 bg-blue-50 p-6 rounded-2xl">
          <h4 className="text-xl font-bold mb-3">Add-ons</h4>
          <ul className="list-disc ml-6 space-y-2 text-gray-700">
            <li>GPU-enabled docking nodes (+3% cost)</li>
            <li>Private on-prem deployment (one-time + monthly)</li>
            <li>Prioritized support (+$50/month)</li>
          </ul>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 px-8 bg-white text-center">
        <h2 className="text-4xl font-bold mb-6">Contact Us</h2>
        <p className="text-xl text-gray-700">Email: moldock@rediffmail.com</p>
      </section>

      {/* Blog */}
      <section className="bg-gray-50 py-20 px-8">
        <h2 className="text-4xl font-bold text-center mb-12">Latest Research Insights</h2>
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {blogs.map((blog, index) => (
            <div key={index} className="bg-white p-6 rounded-2xl shadow-lg">
              <h3 className="font-bold mb-3">{blog.title}</h3>
              <p>{blog.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-blue-700 to-indigo-900 text-white py-24 text-center px-8">
        <h2 className="text-5xl font-bold mb-6">Transform Your Drug Discovery Pipeline</h2>
        <p className="max-w-3xl mx-auto text-xl text-gray-200 mb-8">
          Partner with computational biology experts and accelerate your next breakthrough.
        </p>
        <button className="bg-white text-blue-900 px-10 py-4 rounded-2xl font-bold shadow-xl">
          Schedule Free Consultation
        </button>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 text-center">
        <p>© 2026 Molecular Docking Services | All Rights Reserved</p>
      </footer>
    </div>
  );
}
