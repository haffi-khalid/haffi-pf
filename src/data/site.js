// Site content.

export const site = {
  name: 'Muhammad Haffi Khalid',
  firstLine: 'Muhammad',
  secondLine: 'Haffi Khalid',
  initials: 'HK',
  role: 'Graduate Infrastructure Engineer',
  location: 'Newcastle upon Tyne, UK',
  pitch:
    'I keep production systems running behind a trading floor, with a research background in quantum adversarial machine learning.',
  about:
    'At Neptune North I work on the Production Support team for Rokos Capital Management, a global macro hedge fund, handling live issues across the systems behind the trading floor. Before that I graduated from the University of Birmingham with a First in Computer Science, and spent a summer as a research intern at Google DeepMind.',
  description:
    'Muhammad Haffi Khalid is a Graduate Infrastructure Engineer at Neptune North, a First Class Computer Science graduate of the University of Birmingham and a former Google DeepMind research intern.',
  linkedin: 'https://www.linkedin.com/in/haffi7203/',
  // Leave empty to hide.
  github: 'https://github.com/haffi-khalid',
  email: 'haffikhalidmhk7003@gmail.com',
  photography: 'https://www.instagram.com/mhk.photo_/',
  photographyHandle: '@mhk.photo_',
  portrait: 'portrait.jpg',
};

// Snapshots shown over the portrait. Files in src/assets/people.
export const snapshots = [
  { file: 'snap-1.jpg', alt: 'Haffi in a navy quarter-zip, shirt and tie' },
  { file: 'snap-2.jpg', alt: 'Haffi with a friend' },
];

export const status = [
  { label: 'Now', value: 'Production Support, Rokos account' },
  { label: 'Team', value: 'Neptune North' },
  { label: 'Based', value: 'Newcastle upon Tyne' },
  { label: 'Tools', value: 'PowerShell, Python, SQL' },
];

export const highlights = [
  { figure: 'First', label: 'BSc Computer Science, University of Birmingham' },
  { figure: 'Valedictorian', label: 'Class of 2025' },
  { figure: 'Best Research Award', label: 'DeepMind research presentation session, 2024' },
  { figure: '82%', label: 'Better robustness against BIM attacks in my research classifier' },
];

// type: work | research | education. Empty body gives a one-line entry.
export const timeline = [
  {
    type: 'work',
    dates: 'Apr 2026 to present',
    org: 'Neptune North',
    role: 'Graduate Infrastructure Engineer',
    place: 'Newcastle upon Tyne',
    body: 'On the Production Support team for Rokos Capital Management, a global macro hedge fund trading across rates, FX, equities and emerging markets. I work directly with Rokos, keeping the production environment running and handling live issues across the systems behind the trading floor.',
    tags: ['PowerShell', 'Shell scripting', 'SQL', 'Python'],
    current: true,
  },
  {
    type: 'research',
    dates: 'Jul to Sep 2024',
    org: 'Google DeepMind',
    role: 'Research Intern',
    place: 'London',
    body: 'Research in quantum adversarial machine learning with Dr. Sharu Theresa Jose. I built a hybrid quantum-classical classifier and trained it against adversarial attacks. The work received the Best Research Award at the DeepMind Research Presentation session.',
    tags: ['PennyLane', 'Machine learning', 'Technical research'],
  },
  {
    type: 'work',
    dates: 'Aug to Sep 2023',
    org: 'HR World International',
    role: 'Cloud Management Intern',
    place: 'Remote',
    body: 'Hands-on work with Amazon Web Services: EC2 for compute, S3 for storage, Lambda for serverless functions and RDS for databases. Also covered incremental data ingestion, data pipelines and data warehousing.',
    tags: ['AWS', 'SQL', 'Data pipelines'],
  },
  {
    type: 'education',
    dates: 'Sep 2022 to Jul 2025',
    org: 'University of Birmingham',
    role: 'BSc Computer Science, First Class Honours',
    place: 'Birmingham',
    body: 'Valedictorian and recipient of the CS International Excellence Scholarship, averaging above 85% across modules. Built digital tools for charities at the Capgemini Code Camp.',
    tags: [],
  },
  {
    type: 'education',
    dates: '2020 to 2022',
    org: 'Roots Millennium School',
    role: 'A levels: A*A*A',
    place: '',
    body: '',
    tags: [],
  },
  {
    type: 'education',
    dates: 'To 2020',
    org: 'Bahria College',
    role: 'O levels: eight A* grades',
    place: '',
    body: '',
    tags: [],
  },
];

export const projects = [
  {
    featured: true,
    kicker: 'Research, Google DeepMind, 2024',
    title: 'Quantum adversarial machine learning',
    body: 'A hybrid quantum-classical classifier using amplitude embedding on 9 qubits with pairwise entanglement, trained with a custom loss that optimises the circuit parameters over time. I generated attack data with FGSM and BIM, then trained the classifier adversarially and compared it with the baseline. All circuits were simulated in PennyLane.',
    metrics: [
      { figure: '56%', label: 'better robustness against FGSM' },
      { figure: '82%', label: 'better robustness against BIM' },
      { figure: '9', label: 'qubits, amplitude embedding' },
    ],
    tags: ['PennyLane', 'Python', 'FGSM', 'BIM'],
    link: '',
  },
  {
    kicker: 'Final year project, 2025',
    title: 'Quantum embeddings and adversarial training',
    body: 'My dissertation research at Birmingham. I compared angle, amplitude and data re-uploading embeddings in variational quantum classifiers, training each against FGSM and BIM attacks on the UCI Banknote Authentication dataset to see how the embedding changes robustness and generalisation.',
    tags: ['PennyLane', 'PyTorch', 'Python'],
    link: 'https://github.com/haffi-khalid/part-2_fyp',
  },
  {
    kicker: 'Research code, 2025',
    title: 'Quantum vs CNN intrusion detection',
    body: 'Quantum and convolutional classifiers trained on the NSL-KDD intrusion detection dataset, with FGSM and BIM attack generation, adversarial training, and transfer experiments that test whether attacks built against one model fool the other.',
    tags: ['PennyLane', 'CNN', 'NSL-KDD'],
    link: 'https://github.com/haffi-khalid/NSL_KDD_Quantum_Classifer',
  },
  {
    kicker: 'Backend, 2025',
    title: 'Global macro risk and PnL platform',
    body: 'A small end-to-end backend that ingests trades through a REST API, stores them, aggregates positions with weighted average pricing and calculates unrealised PnL from a market price snapshot. Includes input validation and unit tests for the PnL logic.',
    tags: ['Python', 'FastAPI', 'SQLite', 'Pytest'],
    link: 'https://github.com/haffi-khalid/global-macro-risk-platform-interview-showcase',
  },
  {
    kicker: 'Self-hosted, 2026, in progress',
    title: 'Garmin Console',
    body: 'A self-hosted dashboard that joins Garmin Connect health data with Nutracheck calorie data. Deliberately split into containers with Docker Compose, Postgres and Alembic migrations, with health endpoints and 101 passing tests. Kubernetes manifests and a Helm chart are the next phases.',
    tags: ['Docker Compose', 'Postgres', 'Python'],
    link: 'https://github.com/haffi-khalid/Garmin-Nutracheck-tracker',
  },
  {
    kicker: 'Charity work, team of 7, 2024',
    title: 'UoB Charity Hub',
    body: 'A web platform for University of Birmingham charity societies such as UNICEF on campus and Amnesty at UoB. Each charity gets a profile, events, volunteer vacancies with an application workflow, donations and a budget planner.',
    tags: ['Angular', 'Spring Boot', 'JHipster'],
    link: 'https://github.com/haffi-khalid/team-project',
  },
];

// Files in src/assets/photography, shown in this order.
export const gallery = [
  { file: '01-valley.jpg', alt: 'A drone in flight above a green valley with a winding river and road' },
  { file: '06-mosque.jpg', alt: 'The domes and minaret of a mosque in warm evening light above the trees' },
  { file: '04-st-pauls.jpg', alt: "St Paul's Cathedral at night, seen along the Millennium Bridge" },
  { file: '02-big-ben.jpg', alt: 'Big Ben lit up at night, seen across the Thames' },
  { file: '10-stream.jpg', alt: 'A stream glowing gold as it runs over rocks in a green valley' },
  { file: '07-glass-towers.jpg', alt: 'Black and white view looking up between glass skyscrapers' },
  { file: '05-city-night.jpg', alt: 'The City of London skyline at night behind the Millennium Bridge' },
  { file: '09-courtyard.jpg', alt: 'A cobbled stone courtyard in the City of London with the Gherkin behind' },
  { file: '08-st-pauls-dome.jpg', alt: "The dome of St Paul's Cathedral lit against a dark blue night sky" },
  { file: '03-city-dusk.jpg', alt: 'City of London towers at dusk behind the Millennium Bridge' },
];
