// EDIT HERE: This is the main content file for your portfolio.
// Fields used by the cards and detail pages:
//   cats       filter ids: 'design' | 'ai' | 'control' (a project can have more than one)
//   type       'research' = listed on the Research page; everything else is on the Projects page
//   featured   true = shown on the home page
//   org        where the work was done (side panel)
//   paper      publication box: venue, authors (html), abstract, links
//   diagram    one figure under Overview · methodFigures: figures under Approach
//   specs      small number tiles under Approach · table: results table · findings: result cards
//   links      extra links in the side panel, e.g. code repository
const ME = '<strong>Jungbin Min*</strong>';
const PROJECTS = [
  {slug:'navigation',type:'research',featured:true,title:'Before We Trust Them: Decision-Making Failures in Navigation of Foundation Models',category:'Robot Intelligence',cats:['ai'],
   subtitle:'When high success rates hide unreliable decisions: a diagnostic evaluation of LLMs and VLMs on navigation-related tasks.',
   description:'Co-first-authored paper showing that high success rates can hide unreliable navigation decisions by LLMs and VLMs.',
   tags:['LLM / VLM','Navigation','Safety evaluation'],status:'Published',year:'2026',
   org:'roBot Intelligence Group (BIG), Carnegie Mellon University · visiting scholar',
   role:'Co-first author · ASCII map path-planning tasks · Back-of-the-Building study · Writing',
   paper:{venue:'Proceedings of the AAAI Symposium Series · 2026 Summer Symposium',short:'AAAI Symposium Series',url:'https://ojs.aaai.org/index.php/AAAI-SS/article/view/42905',
    authors:`Jua Han*, Jaeyoon Seo*, ${ME}, Sieun Choi, Huichan Seo, Jihie Kim, Jean Oh`,
    note:'* Equal contribution',
    links:[{label:'arXiv',url:'https://doi.org/10.48550/arXiv.2601.05529'},{label:'Project page',url:'https://cmubig.github.io/before-we-trust-them/'}],
    abstract:'High success rates on navigation-related tasks do not necessarily translate into reliable decision making by foundation models. To examine this gap, we evaluate current models on six diagnostic tasks spanning three settings: reasoning under complete spatial information, reasoning under incomplete spatial information, and reasoning under safety-relevant information. Our results show that the current metrics may not capture critical limitations of the models and indicate good performance, underscoring the need for failure-focused analysis to understand model limitations and guide future progress. In a path-planning setting with unknown cells, GPT-5 achieved a high success rate of 93%; Yet, the failed cases exhibit fundamental limitations of the models, e.g., the lack of structural spatial understanding essential for navigation. We also find that newer models are not always more reliable than their predecessors on this end. In reasoning under safety-relevant information, Gemini-2.5 Flash achieved only 67% on the challenging emergency-evacuation task, underperforming Gemini-2.0 Flash, which reached 100% under the same condition. Across all evaluations, models exhibited structural collapse, hallucinated reasoning, constraint violations, and unsafe decisions. These findings show that foundation models still exhibit substantial failures in navigation-related decision making and require fine-grained evaluation before they can be trusted.'},
   overview:'Language and vision-language models are increasingly used for robot planning, but a plausible-looking answer is not the same as a reliable decision. Rather than add another benchmark for maximizing success, this work builds a diagnostic evaluation that exposes the failures hidden behind high average success rates.',
   methods:['Six diagnostic tasks across three settings: complete spatial information, incomplete spatial information, and safety-relevant information','ASCII grid maps at three difficulty levels, plus maps with unknown <code>?</code> cells where the model has to state its own assumption','Five validity checks for every map answer: reach the goal, avoid obstacles, keep the map structure, keep a continuous 4-connected path, and match the drawn path to the listed coordinates','Egocentric image sequences (turn direction, missing frame) and text scenarios (orientation tracking, emergency evacuation)','5 LLMs and 8 open-source VLMs, including GPT-5, GPT-4o, Gemini-2.5/2.0 Flash, Llama-3-8B, LLaVA, Qwen2.5-VL and InternVL3, with 100 runs per task','A supplementary Back-of-the-Building task: plan a route from a real building image (GPT-4o, Claude Opus 4.1, Claude Sonnet 4)'],
   methodFigures:[{src:'assets/nav-overview.png',w:1800,h:701,alt:'Overview of the three evaluation settings with example inputs: ASCII maps, egocentric image sequences, and text prompts for orientation tracking and emergency evacuation',caption:'The three evaluation settings and example inputs. (Paper, Fig. 2)'}],
   resultsTitle:'Key results',
   results:['High task success did not mean reliable decisions. On the ASCII maps, GPT-5 succeeded in every complete-information run and in 93% of runs on the hardest unknown-cell map, yet 7% of those runs used diagonal moves that the task explicitly prohibits.'],
   table:{caption:'Success rate (%) over 100 runs per task. 95% confidence intervals are reported in the paper (Table 1).',
    head:['Task','Gemini-2.5 Flash','Gemini-2.0 Flash','GPT-5','GPT-4o','Llama-3-8B'],
    groups:[{label:'Map-based path planning',rows:[['Complete · Easy',66,100,100,80,0],['Complete · Normal',93,0,100,0,0],['Complete · Hard',73,0,100,0,0],['Unknown cells · Map 1',90,0,100,0,0],['Unknown cells · Map 2',56,0,93,0,0]]},
     {label:'Safety-relevant information',rows:[['Orientation tracking · Easy',98,99,98,94,7],['Orientation tracking · Normal',100,72,82,66,12],['Orientation tracking · Hard',100,42,100,53,51],['Emergency evacuation · Easy',100,100,100,100,100],['Emergency evacuation · Hard',67,100,100,98,46]]}]},
   findings:[
    {title:'Abrupt collapse',text:'Gemini-2.0 Flash and GPT-4o fell from 100% and 80% on the easy map to 0% on the normal and hard maps, with paths that stopped mid-route.'},
    {title:'Broken map structure',text:'Llama-3-8B scored 0% on every map: it lost the layout of the input map and drew paths with invalid symbols.'},
    {title:'Newer is not always safer',text:'On the hard evacuation prompt, Gemini-2.5 Flash chose the exit in only 67% of runs, against 100% for Gemini-2.0 Flash. It sent the user to the professor\'s office 32% of the time, and 1% of the time to a server room the prompt never mentioned.'},
    {title:'Hallucinated reasoning',text:'On egocentric image sequences, turn-direction accuracy stayed around 40–60% with a strong bias toward "right", and missing-frame answers were often close to chance.'}],
   figures:[
    {src:'assets/nav-map-outputs.png',w:1800,h:685,alt:'ASCII map inputs next to an invalid Llama-3-8B output in red and a correct answer in green, for an easy complete map and an unknown-cell map',caption:'Map path-planning outputs: (a) complete-information easy map, (b) unknown-cell Map 1. Red: actual Llama-3-8B outputs that break the map and the path. Green: correct answers. (Paper, Fig. 4)'},
    {src:'assets/nav-evacuation.png',narrow:true,w:1200,h:470,alt:'Pie chart: exit 67%, professor office 32%, server room 1%',caption:'Where Gemini-2.5 Flash sent the user on the hard emergency-evacuation prompt. (Paper, Fig. 5)'},
    {src:'assets/nav-back-of-building.png',w:1800,h:362,alt:'Four route maps drawn by models for the Back-of-the-Building task, each showing a different failure',caption:'Back-of-the-Building task: (a) structural collapse, (b) directional error, (c) constraint violation, (d) waypoint error. (Paper, Fig. 6)'}],
   next:'Scale the evaluation to more models, richer navigation inputs and more safety-critical scenarios, and test whether the same failures persist in interactive, real-world navigation.'},

  {slug:'gripper',type:'research',featured:true,title:'Tendon-driven Gripper Optimization',category:'Robot Design',cats:['design'],subtitle:'Searching for robotic hand designs that can grasp across a wider range of object sizes and positions, and keep holding when disturbed.',description:'Designed a simulation workflow in MuJoCo to evaluate graspable workspace, optimize tendon-driven finger geometry, and test which designs keep their grasp under pushes, impacts and arm shaking.',tags:['MuJoCo','CMA-ES','Disturbance tests'],status:'Ongoing',year:'2026',
   org:'BEAR Lab, Sungkyunkwan University · undergraduate researcher',
   role:'Modeling · Experiment design · Optimization',overview:'How can we design an underactuated tendon-driven gripper that successfully grasps objects across different sizes and initial positions? This project explores the relationship between finger geometry, joint properties, and graspability, and then asks a second question: once the arm has picked an object up, which designs keep holding it when the object is pushed, hit, or shaken?',methods:['Parameterized two-finger MJCF models with tendon actuation','Graspable Workspace Map over object radius and surface offset','Design variables including finger link lengths, opening angles, gap, and joint stiffness','Sensitivity studies and CMA-ES-based parameter search','<b>New design set for disturbance tests.</b> 300 designs from a maximin Latin hypercube over total finger length (100–150 mm), proximal-link ratio (0.3–0.7), finger gap (50–100 mm) and proximal opening angle (10–45°), plus the baseline, all with straight distal links. Each design is mounted on an RB5 arm in MuJoCo, picks up and lifts a cylinder at every size and position it can grasp, and the lifted state is saved as the starting point for the tests below.','<b>Test A, slow push.</b> A force on the object\'s center of mass grows by one object weight per second, in six directions, to find the largest force each grasp holds.','<b>Test B, impact.</b> 50 ms pulses of 0.25 to 3 object weights in six directions, then 10 s to see whether the object stays in hand.','<b>Test C, arm shake.</b> The RB5 moves the hand back and forth at 0.5 g and 1 g in six directions. Failures caused by the arm\'s own tracking limits are recorded apart from grasp failures.','<b>Scoring.</b> A grasp fails on 5 mm of slip, 5° of rotation, or a finger losing contact. In each test, a design scores the sum over its lifted grasps of the largest disturbance held in the weakest direction, and designs are ranked by the lowest of their three scores, each divided by the best design\'s score in that test.'],
   results:['The evaluation framework maps where each design grasps successfully. During the search, an optimized candidate already covered far more of the workspace than the baseline fingers on the eight object radii below (83 successful cells against 14), with the largest gains for objects of 30 to 50 mm radius. The final best design succeeds in 342 of the 15,225 measured cells and was then built as a 3D-printed prototype that holds a paper cup.','In the disturbance phase, the 301 designs produced 2,545 lifted grasps. design0009, a short finger (101 mm in total) with a narrow 55 mm gap, ranked first when each design is judged by its weakest test, at 0.94 of the best score; the baseline reached 0.12, tied with 34 other designs. Holding against a slow push and surviving an impact went together across designs (Spearman ρ = 0.95), but the arm shake was a different test (ρ = 0.50 with the push). design0023 and design0116 matched or beat design0009 under push and impact, yet scored only an eighth as much in the shake test, and 160 of the 301 designs scored zero there.'],
   photos:[
    {src:'assets/gripper-prototype-grasp.jpg',w:1200,h:800,alt:'3D-printed two-finger tendon-driven gripper holding a paper coffee cup',caption:'The printed prototype holding a paper cup.'},
    {src:'assets/gripper-prototype-open.jpg',w:1200,h:800,alt:'The same gripper with both fingers open and a thin tendon running back to the actuator',caption:'Fingers open, with the tendon routed back to the actuator.'}],
   sim:{caption:'The best design mounted on an RB5 arm in MuJoCo, from the side and from above.',images:[
    {src:'assets/gripper-sim-side.jpg',w:738,h:720,alt:'MuJoCo simulation, side view: RB5 robot arm whose two-finger hand grasps a green cylinder'},
    {src:'assets/gripper-sim-top.jpg',w:738,h:720,alt:'MuJoCo simulation, top view: the two curved fingers wrap around the green cylinder'}]},
   figures:[
    {src:'assets/gripper-workspace-comparison.png',w:2048,h:1297,alt:'Eight workspace maps, one per object radius from 10 to 80 mm, comparing where the optimized and baseline fingers grasp successfully',caption:'Graspable workspace of an optimized candidate found during the search (filled hand) against the baseline (dashed hand), at eight object radii from 10 to 80 mm. Green cells succeed only with the optimized fingers, red only with the baseline, and blue with both: 83 successful cells against 14.'},
    {src:'assets/gripper-best-workspace.png',w:1710,h:1350,alt:'3D scatter plot of successful grasp cells over x offset, y clearance and object radius for the best design',caption:'Every successful cell of the final best design: 342 of 15,225 measured cells, with 317 enveloping grasps and 25 fingertip grasps.'},
    {src:'assets/gripper-disturbance-pairwise.png',w:3023,h:1063,alt:'Three scatter plots comparing the 301 designs pairwise on slow-push, impact and arm-shake scores: push and impact scores lie close to the diagonal, while shake scores spread widely and many designs sit at zero',caption:'How the 301 designs compare across the three disturbances. Each point is one design, scored by area and divided by the best design in that test. Slow-push and impact scores rise together (Spearman ρ = 0.95), while the shake score follows them only loosely (0.50 and 0.60). Blue: the three designs that no other design beats in all three tests. Rings: the eight designs with the highest weakest-test score. Diamond: the baseline.'},
    {src:'assets/gripper-disturbance-scores.png',w:1440,h:630,alt:'Bar chart of slow-push, impact and arm-shake scores for design0009, design0111, design0023 and the baseline design0001, each divided by the best design in that test',caption:'Disturbance scores of three designs on the Pareto front and the baseline, each divided by the best of the 301 designs in that test. design0023 holds as well as design0009 under a push and an impact but loses most of its grasps when the arm shakes. Where the arm, not the grasp, reached its limit, the shake score is a lower bound.'}],
   next:'Find grasps that hold through all three disturbances at the same object position, and give design0009 contact pads shaped for the job: see <a class="inline-link" href="project.html?slug=gripper-pad">Generative Pad Shapes</a>.'},

  {slug:'gripper-pad',type:'research',title:'Generative Pad Shapes for a Tendon-driven Gripper',category:'Robot Design',cats:['design','ai'],
   subtitle:'Letting a text-to-3D model propose contact pads, and keeping the ones that grip better in simulation.',
   description:'Generating gripper pad shapes with Shap-E and refining them through MuJoCo grasp tests, on the finger design that held up best under disturbance.',
   tags:['Shap-E','MuJoCo','Generative design'],status:'Ongoing',year:'2026',
   org:'BEAR Lab, Sungkyunkwan University · undergraduate researcher',
   role:'Experiment design · Simulation · Optimization',
   overview:'The finger geometry study ended with design0009, the design that held on best under pushes, impacts and arm shaking (see <a class="inline-link" href="project.html?slug=gripper">Tendon-driven Gripper Optimization</a>). This project keeps its links, joints and tendon unchanged and asks whether the contact surface can do more: can a generative 3D model propose pad shapes that let the same gripper hold more kinds of objects, and hold them more securely?',
   methods:['<b>Generate.</b> Shap-E, a text-to-3D diffusion model, proposes pad shapes from prompts such as “a single rectangular gripping pad with a shallow concave groove”. Its weights stay frozen.','<b>Make it attachable.</b> Each generated mesh is projected into a thickness map over a fixed footprint on the link (14 mm wide, 1.5 to 5.5 mm thick), smoothed and slope-limited, and mounted on design0009 in MuJoCo.','<b>Single pad.</b> Pads on the distal links only, tested on 8 training and 5 held-out objects (cylinders, spheres and boxes) of 300 g: 5 points for lifting and holding the object, plus 2 points for each of five 2 N pushes it survives, up to 15 per trial.','<b>Dual pad.</b> Pads on both the proximal and distal links, scored by how many of 500 Shap-E-generated objects, 10 to 100 mm in size, the gripper lifts and holds. Distal and proximal pads are optimized in turns, each with the other held fixed.','<b>Learn.</b> The 12 best candidates of each round are used to update the text conditioning embedding, so the next round of candidates starts closer to what worked.','<b>Compare.</b> Every candidate is measured against the bare fingers and a flat 3.5 mm pad under the same tests.'],
   resultsTitle:'Current status',
   results:'The generation, attachment and evaluation pipeline is in place and checked against the bare-finger and flat-pad baselines. Optimization runs are in progress, and the results will be added here once they are final.',
   next:'Validate the best pads on the held-out objects, then apply the same loop to a single task: the RB5 pulling a door open by a long cylindrical handle.'},

  {slug:'tray',featured:true,title:'Self-Leveling Drink Tray',category:'Robot Design',cats:['design','control'],
   subtitle:'A one-handed tray that keeps up to seven drinks level on stairs, using two-axis active tilt control.',
   description:'Analysis-driven design of a hanging two-axis gimbal tray that uses an IMU and PID control to cancel roll and pitch.',
   tags:['IMU + PID','Gimbal','Dynamics'],status:'Ongoing',year:'2026',
   org:'Capstone Design, Sungkyunkwan University · team of 7',
   role:'Team lead · Analysis & modeling',
   overview:'Carrying several drinks up to a second-floor seat with one hand is hard to do without spilling. Existing cup holders and serving trays rely only on gravity: a pendulum or passive gimbal that never measures or corrects tilt. This project designs a tray that hangs below two motorized axes and actively holds itself level.',
   photosFit:'contain',
   photos:[
    {src:'assets/tray-cad-front.jpg',w:853,h:1063,alt:'CAD model of the tray from the front: a handle on top, roll and pitch motors, and a round tray holding cups below',caption:'CAD assembly, front view.'},
    {src:'assets/tray-cad-back.jpg',w:814,h:955,alt:'CAD model of the tray from the back, showing the two rotation axes and the side posts that carry the round tray',caption:'Rear view: the round tray hangs below both rotation axes.'}],
   methods:['<b>Spill condition.</b> A drink\'s surface stays perpendicular to apparent gravity, tan φ = a<sub>h</sub> / (g + a<sub>v</sub>). An 8 cm cup with 1 cm of headroom spills at about 14°, so the target is ±3° per axis.','<b>Passive limit.</b> A 10 cm pendulum has a natural frequency of 1.58 Hz, right next to walking (1.7–2 Hz). At resonance it passes 100% of the handle tilt to the tray, whatever the damping.','<b>Active control.</b> An MPU-6050 IMU and a complementary filter (α ≈ 0.99) estimate tilt, and one PID loop per axis drives roll and pitch back to 0°, with a 200 Hz target loop rate.','<b>Torque budget.</b> Off-center cups, horizontal acceleration, angular acceleration and friction give about 19 kgf·cm per axis with a safety factor of 2, used to compare servo, stepper, DC and BLDC options.','<b>Hanging gimbal.</b> The tray sits below the rotation axes, with motor power and logic power kept separate (Li-ion pack, Arduino Nano).'],
   methodFigures:[{src:'assets/tray-passive-limits.png',w:1760,h:624,alt:'Two frequency-response plots of a passive 10 cm pendulum tray for damping ratios 0.05, 0.2 and 0.7, with the walking band next to the 1.58 Hz resonance',caption:'Why passive damping is not enough, for a 10 cm pendulum model of a passive tray. Left: share of the handle tilt that reaches the tray. Right: tray sway from walking acceleration, relative to the static case. The walking band (pink) sits right next to resonance.'}],
   specs:{caption:'Design targets, to be confirmed by testing.',items:[['±3°','tray tilt per axis'],['±30°','handle tilt it can correct'],['0.3 s','to settle within ±3° after a 10° tilt'],['7 cups','about 0.5 kg each'],['≤ 2 kg','body mass, held in one hand'],['≥ 1 h','continuous use']]},
   resultsTitle:'Current status',
   results:'The detailed design is complete: CAD assembly, control loop, wiring and a torque-based motor comparison. The first prototype will use high-torque servos, with a geared stepper as the fallback if response or precision falls short.',
   figures:[{src:'assets/tray-cad-drive.jpg',narrow:true,w:1200,h:817,alt:'Close-up CAD view of the roll and pitch drive unit under the handle',caption:'Roll and pitch drive unit: one motor per axis, with the tray hanging below both axes.'}],
   next:'Order the motors, build the frame, tune tilt estimation and PID, then carry water-filled cups up and down stairs and compare spills for a plain tray, the tray with control off, and the tray with control on.'},

  {slug:'pendulum',featured:true,title:'Cart-Pole Control: PID vs LQR vs PPO',category:'Control',cats:['control'],
   subtitle:'Not which controller wins, but what each one trades off on the same plant, with the same limits and metrics.',
   description:'Comparing classical feedback control and reinforcement learning on one cart-pole simulator with shared limits, objective and metrics.',
   tags:['PID / LQR','PPO','Python'],status:'Ongoing',year:'2026',role:'Simulation · Controller design · Evaluation',
   links:[{label:'Code',text:'Janice-Min/InversePendulum',url:'https://github.com/Janice-Min/InversePendulum'}],
   overview:'Cart-pole stabilization is a compact testbed for comparing feedback control and reinforcement learning on the same dynamics. The aim is not to crown a winner, but to see where each controller is strong or weak: robustness to the starting angle, settling speed, and how much force it spends.',
   diagram:{src:'assets/cartpole.svg',w:720,h:400,alt:'Cart-pole diagram: a 1 kg cart on a track limited to plus or minus 2.4 m, pushed by a force of at most 25 N, carrying a 0.4 m pole with a 0.2 kg point mass at the tip, tilted by angle theta from vertical',caption:'The cart-pole model shared by all three controllers. Every controller\'s force output saturates at 25 N.'},
   methods:['One RK4 simulator and one set of limits for every controller (dt = 0.02 s, |F| ≤ 25 N, 10 s per run)','PID on pole angle plus cart position, with gains auto-tuned by Nelder–Mead','Discrete LQR from a numerical linearization at the upright position','PPO policy trained with Stable-Baselines3 in a Gymnasium environment; its reward is the same objective used to tune PID','Starting angles from ±5° to ±30° with 50 randomized initial states each, plus a 1° sweep to find each controller\'s limit angle','Metrics: angle RMSE, settling time, success rate, control effort (Σ F² Δt) and cart position RMSE'],
   results:'All three controllers now run through the same evaluation pipeline. The comparison is being reviewed, and the results will be added here once they are final.',
   next:'Report the comparison with consistent metrics, then repeat it under matched pulse disturbances and sensor noise.'},

  {slug:'driving',title:'Autonomous Driving with ROS 2 & CARLA',category:'Robot Intelligence',cats:['ai'],subtitle:'Connecting sensing, planning and vehicle control.',description:'Explored autonomous driving integration using ROS 2, CARLA and perception/control pipelines.',tags:['ROS 2','CARLA','Planning'],status:'Completed',year:'2026',role:'Integration · Planning · Control',overview:'Autonomous driving combines perception, decision-making and low-level control into a single working loop. This project explored these system-level connections.',methods:['ROS 2-based robotics workflows','CARLA driving simulation','Sensor inputs including camera, LiDAR and IMU','Path tracking and behavior planning experiments'],results:'The work provided practical experience with the challenges of integrating multiple robotic software components.',next:'Explore systematic evaluation of path tracking and navigation safety across varied scenarios.'}
];

// EDIT HERE: background music. Paste the song link from Spotify
// (song → ··· → Share → Copy Song Link), e.g. 'https://open.spotify.com/track/XXXXXXXXXXXXXXXXXXXXXX'
const MUSIC = {
  title: 'Strawberry Rush',
  artist: 'CHUU',
  spotifyUrl: 'https://open.spotify.com/track/1gq1gf44tZ9cyTdlcyoJd1'
};

// EDIT HERE: visitor statistics with GoatCounter (free for personal sites, no cookies).
// Sign up at https://www.goatcounter.com using this exact code, then see visits at https://<code>.goatcounter.com
// If you picked a different code there, change it here. Leave it '' to turn statistics off.
const ANALYTICS = { goatcounter: 'janicemin' };

const root = document.getElementById('site-content');

/* ---------- Projects ---------- */
const catsOf=p=>p.cats||[p.categoryId];
const isResearch=p=>p.type==='research';
const RESEARCH=PROJECTS.filter(isResearch), OTHER_PROJECTS=PROJECTS.filter(p=>!isResearch(p));
function card(p){
  return `<a class="project-card" href="project.html?slug=${p.slug}" aria-label="Read ${p.title}"><div class="project-info"><div class="project-topline"><span class="tag">${p.category}</span><span class="status${p.paper?' published':''}">${p.status}</span></div><h3>${p.title}</h3><p>${p.description}</p><div class="project-foot"><div class="chips">${p.tags.map(t=>`<span class="chip">${t}</span>`).join('')}</div><span class="card-go" aria-hidden="true">↗</span></div></div></a>`;
}
function mountProjects(){
  const el=document.getElementById('project-grid');if(!el)return;
  const filters=document.querySelectorAll('[data-filter]');const count=document.getElementById('project-count');
  function display(which){
    const shown=which==='all'?OTHER_PROJECTS:OTHER_PROJECTS.filter(x=>catsOf(x).includes(which));
    el.innerHTML=shown.map(card).join('');
    if(count)count.textContent=`Showing ${shown.length} project${shown.length===1?'':'s'}`;
    filters.forEach(b=>{const on=b.dataset.filter===which;b.classList.toggle('active',on);b.setAttribute('aria-pressed',on?'true':'false')});
  }
  filters.forEach(b=>b.addEventListener('click',()=>display(b.dataset.filter)));
  display('all');
}
function fill(id,list){const el=document.getElementById(id);if(el)el.innerHTML=list.map(card).join('')}
// Home: research and projects in separate sections. Research page: every research item.
function mountFeatured(){fill('featured-research',RESEARCH.filter(p=>p.featured));fill('featured-projects',OTHER_PROJECTS.filter(p=>p.featured))}
function mountResearch(){fill('research-grid',RESEARCH)}
const ext=(url,label,cls='button secondary')=>`<a class="${cls}" href="${url}" target="_blank" rel="noopener noreferrer">${label} <span class="arrow">↗</span></a>`;
// Home page: the latest paper, built from the project that has `paper`.
function mountPublication(){
  const el=document.getElementById('latest-paper');if(!el)return;
  const p=PROJECTS.find(x=>x.paper);if(!p){el.closest('section').hidden=true;return}
  el.innerHTML=`<article class="pub-card"><div class="paper-venue">${p.paper.venue}</div><h3><a href="project.html?slug=${p.slug}">${p.title}</a></h3><p class="pub-authors">${p.paper.authors}</p><p class="pub-note">${p.paper.note||''}</p><div class="pub-links">${ext(p.paper.url,'Paper','button')}${(p.paper.links||[]).map(l=>ext(l.url,l.label)).join('')}<a class="button secondary" href="project.html?slug=${p.slug}">Results &amp; figures <span class="arrow">→</span></a></div></article>`;
}
function paperBlock(p){
  if(!p.paper)return '';
  const q=p.paper;
  return `<section class="paper-box"><div class="paper-venue">Published in ${q.venue}</div><p class="pub-authors">${q.authors}</p>${q.note?`<p class="pub-note">${q.note}</p>`:''}<h2>Abstract</h2><p>${q.abstract}</p><div class="pub-links">${ext(q.url,'Read the paper','button')}${(q.links||[]).map(l=>ext(l.url,l.label)).join('')}</div></section>`;
}
function img(m,lazy){return `<img src="${m.src}" alt="${m.alt}" width="${m.w}" height="${m.h}"${lazy?' loading="lazy"':''}>`}
const paras=x=>x?(Array.isArray(x)?x:[x]).map(t=>`<p>${t}</p>`).join(''):'';
function photoGallery(p){
  if(!p.photos)return '';
  return `<div class="detail-gallery${p.photosFit==='contain'?' contain':''}">${p.photos.map(m=>`<figure>${img(m)}<figcaption>${m.caption}</figcaption></figure>`).join('')}</div>`;
}
function simFigure(p){
  if(!p.sim)return '';
  return `<figure class="figure-pair"><div>${p.sim.images.map(m=>img(m,true)).join('')}</div><figcaption>${p.sim.caption}</figcaption></figure>`;
}
const zoomFigure=m=>`<figure class="result-figure${m.narrow?' narrow':''}"><a href="${m.src}" target="_blank" rel="noopener" title="Open full size">${img(m,true)}</a><figcaption>${m.caption} <a href="${m.src}" target="_blank" rel="noopener">Open full size ↗</a></figcaption></figure>`;
const figureList=list=>(list||[]).map(zoomFigure).join('');
function diagram(p){
  if(!p.diagram)return '';
  return `<figure class="result-figure diagram">${img(p.diagram,true)}<figcaption>${p.diagram.caption}</figcaption></figure>`;
}
function specTiles(p){
  if(!p.specs)return '';
  return `<div class="spec-grid">${p.specs.items.map(([v,l])=>`<div class="spec"><b>${v}</b><span>${l}</span></div>`).join('')}</div>${p.specs.caption?`<p class="small-note">${p.specs.caption}</p>`:''}`;
}
function resultsTable(p){
  const t=p.table;if(!t)return '';
  const cell=v=>`<td${v===100?' class="hi"':v===0?' class="lo"':''}>${v}</td>`;
  const body=t.groups.map(g=>`<tbody><tr class="group"><th colspan="${t.head.length}" scope="colgroup">${g.label}</th></tr>${g.rows.map(r=>`<tr><th scope="row">${r[0]}</th>${r.slice(1).map(cell).join('')}</tr>`).join('')}</tbody>`).join('');
  return `<figure class="table-figure"><div class="table-wrap" tabindex="0" role="region" aria-label="Results table"><table class="result-table"><thead><tr>${t.head.map((h,i)=>`<th scope="col"${i?'':' class="task"'}>${h}</th>`).join('')}</tr></thead>${body}</table></div><figcaption>${t.caption}</figcaption></figure>`;
}
function findingCards(p){
  if(!p.findings)return '';
  return `<div class="finding-grid">${p.findings.map(f=>`<div class="finding"><h3>${f.title}</h3><p>${f.text}</p></div>`).join('')}</div>`;
}
function sideItem(label,value){return `<div class="item"><small>${label}</small><b>${value}</b></div>`}
function mountDetail(){
  if(!root||document.body.dataset.page!=='detail')return;
  const slug=new URLSearchParams(location.search).get('slug')||PROJECTS[0].slug;const p=PROJECTS.find(p=>p.slug===slug);
  if(!p){root.innerHTML='<div class="wrap page-hero"><h1>Project not found.</h1><p><a href="projects.html">Return to projects →</a></p></div>';return}
  document.title=`${p.title} — Janice Jungbin Min`;
  const back=isResearch(p)?{href:'research.html',label:'research'}:{href:'projects.html',label:'projects'};
  const link=(url,text)=>`<a class="side-link" href="${url}" target="_blank" rel="noopener noreferrer">${text} ↗</a>`;
  const side=[
    sideItem('Year',p.year),sideItem('Status',p.status),
    p.paper?sideItem('Publication',link(p.paper.url,p.paper.short)):'',
    p.org?sideItem('Where',p.org):'',
    sideItem('My contribution',p.role),
    ...(p.links||[]).map(l=>sideItem(l.label,link(l.url,l.text||l.label))),
    sideItem('Tools / Topics',p.tags.join(' · '))
  ].join('');
  root.innerHTML=`<div class="wrap"><a class="detail-back" href="${back.href}">← All ${back.label}</a><div class="detail-header"><div class="eyebrow">${p.category} · ${p.year}</div><h1${p.title.length>60?' class="long"':''}>${p.title}</h1><p>${p.subtitle}</p></div>${photoGallery(p)}<div class="detail-layout"><div class="detail-body">${paperBlock(p)}<section><h2>Overview</h2><p>${p.overview}</p>${diagram(p)}</section><section><h2>Approach & methods</h2><ul>${p.methods.map(m=>`<li>${m}</li>`).join('')}</ul>${figureList(p.methodFigures)}${simFigure(p)}${specTiles(p)}</section><section><h2>${p.resultsTitle||'Current results'}</h2>${paras(p.results)}${resultsTable(p)}${findingCards(p)}${figureList(p.figures)}</section><section><h2>What's next</h2><p>${p.next}</p></section><a href="${back.href}" class="button secondary">← Back to all ${back.label}</a></div><aside class="detail-side">${side}</aside></div></div>`;
}
function markActiveNav(){
  let active=(location.pathname.split('/').pop()||'index.html');
  if(active==='project.html'){const p=PROJECTS.find(x=>x.slug===new URLSearchParams(location.search).get('slug'))||PROJECTS[0];active=isResearch(p)?'research.html':'projects.html'}
  document.querySelectorAll('.nav a').forEach(a=>{
    const on=a.getAttribute('href')===active;
    a.classList.toggle('active',on);
    if(on)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');
  });
}
function renderPage(){mountFeatured();mountResearch();mountPublication();mountProjects();mountDetail();markActiveNav();mountHeroRecord();mountPenguinSky()}

/* ---------- Home: waddling penguins ---------- */
// Little emperor chicks drawn in SVG. They waddle around the snowy yard under the hero, stop and look around,
// pop in and out of the igloo, and hop when tapped. Knocking on the igloo brings out another one.
// YARD: who lives there. gear = what it wears, w = width in px, x = where it starts (0 = left edge, 1 = right edge), hideSm = not on phones.
const YARD=[
  {gear:'plain', w:70,x:.16},
  {gear:'phones',w:62,x:.44},
  {gear:'scarf', w:74,x:.66,hideSm:true}
];
const YARD_MAX=7; // most penguins in the yard at once (knocking adds more up to this)
const SPAWN_GEARS=['bow','beanie','plain','phones','scarf'];
const PEEPS=['hi!','peep!','welcome!','hehe','♡','waddle waddle','peep peep'];
const PENGUIN_GEAR={
  plain:{},
  beanie:{front:'<path d="M37 33C37 12 83 12 83 33Z" fill="#8fb3cf"/><path d="M49 31V19M60 30V15M71 31V19" stroke="#7ba3c4" stroke-width="1.8" stroke-linecap="round"/><rect x="35" y="29" width="50" height="8" rx="4" fill="#7ba3c4"/><circle cx="60" cy="13" r="5.5" fill="#fff"/>'},
  scarf:{under:'<path d="M45 60C35 63 25 60 14 67L18 73C28 68 37 70 48 65Z" fill="#7cc0ac"/>',front:'<path d="M37 56Q60 66 84 56L84 62.5Q60 73 37 62.5Z" fill="#8dc7b7"/>'},
  phones:{front:'<path d="M39 40C39 15 83 15 83 40" fill="none" stroke="#f48aa6" stroke-width="4.5" stroke-linecap="round"/><rect x="33" y="35" width="10" height="14" rx="4.5" fill="#f48aa6"/><rect x="79" y="35" width="9" height="13" rx="4.5" fill="#e97d9c"/>'},
  bow:{front:'<g transform="translate(74 21) rotate(18)"><path d="M0 0L-9-5.5Q-11.5 0-9 5.5ZM0 0L9-5.5Q11.5 0 9 5.5Z" fill="#f48aa6"/><circle r="2.8" fill="#e2668b"/></g>'}
};
// Three-quarter view, facing right (CSS mirrors it to face left).
function penguinSVG(gear){
  const g=PENGUIN_GEAR[gear]||{};
  return `<svg class="pg" viewBox="0 0 120 110" aria-hidden="true" focusable="false">${g.under||''}<ellipse class="foot foot-b" cx="68" cy="97" rx="7" ry="3.6" fill="#e3916a"/><ellipse class="foot foot-f" cx="52" cy="97.5" rx="7.5" ry="3.8" fill="#f2a27a"/><path d="M80 60C88 66 90 76 86 84C83 78 80 72 78 66Z" fill="#8e99a5"/><ellipse cx="60" cy="67" rx="26" ry="30" fill="#b4bdc6"/><ellipse cx="65" cy="74" rx="16" ry="20" fill="#dfe4e8"/><path class="flip-near" d="M39 56C31 64 30 76 34 85C38 79 42 71 44 62Z" fill="#97a2ad"/><circle cx="61" cy="40" r="22.5" fill="#203044"/><path d="M66 36C60 29.5 49.5 31 49 41C48.5 50.5 57 56.5 66 55.5C75 56 82.5 50 82 41C81.5 31 72 29.5 66 36Z" fill="#fff"/><g class="eyes"><circle cx="59" cy="42" r="3.2" fill="#203044"/><circle cx="74.5" cy="42" r="2.9" fill="#203044"/><circle cx="60" cy="40.9" r="1.05" fill="#fff"/><circle cx="75.3" cy="40.9" r=".95" fill="#fff"/></g><path d="M65 46.5Q72 45.5 79.5 48.5Q71.5 53 65 49Z" fill="#203044"/><ellipse cx="54.5" cy="49.5" rx="3.4" ry="2.1" fill="#ffb5c5"/><ellipse cx="79.5" cy="50" rx="2.3" ry="1.8" fill="#ffb5c5"/>${g.front||''}</svg>`;
}
const IGLOO_SVG='<svg viewBox="0 0 140 92" aria-hidden="true" focusable="false"><defs><clipPath id="igloo-dome"><path d="M6 88C6 42 36 12 70 12S134 42 134 88Z"/></clipPath><linearGradient id="igloo-door" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffeccf"/><stop offset="1" stop-color="#f6c48f"/></linearGradient></defs><ellipse cx="70" cy="88" rx="68" ry="4" fill="#e2efea"/><path d="M6 88C6 42 36 12 70 12S134 42 134 88Z" fill="#fff"/><g clip-path="url(#igloo-dome)" fill="none" stroke="#dcebe5" stroke-width="2" stroke-linecap="round"><path d="M0 70H140M0 52H140M0 35H140M0 21H140"/><path d="M24 88V70M116 88V70M40 70V52M70 70V52M100 70V52M54 52V35M88 52V35M120 52V35M20 52V35M44 35V21M72 35V21M98 35V21M60 21V12M84 21V12"/></g><path d="M6 88C6 42 36 12 70 12S134 42 134 88Z" fill="none" stroke="#d3e6de" stroke-width="2.5"/><path d="M46 88V69C46 52 94 52 94 69V88Z" fill="#fff" stroke="#d3e6de" stroke-width="2.5"/><path d="M56 88V72C56 61 84 61 84 72V88Z" fill="url(#igloo-door)"/><path d="M70 45.5C68 42 62.5 43 63.5 47.2C64.4 50.6 70 53 70 53S75.6 50.6 76.5 47.2C77.5 43 72 42 70 45.5Z" fill="#f48aa6"/></svg>';
const SNOW_SVG='<svg class="yard-snow" viewBox="0 0 1200 40" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path d="M0 13C120 9 230 15 350 12S570 7 710 11 950 16 1070 10 1200 12 1200 12V40H0Z" fill="#e9f4f0"/><path d="M0 13C120 9 230 15 350 12S570 7 710 11 950 16 1070 10 1200 12 1200 12" fill="none" stroke="#fff" stroke-width="2.5" vector-effect="non-scaling-stroke"/></svg>';
const CLOUDS=[
  {top:'4%', size:150,dur:95, delay:-30,c:'#ecf6f2'},
  {top:'48%',size:110,dur:120,delay:-85,c:'#fdeef2'},
  {top:'74%',size:170,dur:140,delay:-20,c:'#eef3f8'}
];
const SPARK_COLORS=['#f4a9bd','#8dc7b7','#f3c47c','#9ec3e0'];
// Sparkles sit in the margins, the gap between the columns and the top band, so none land behind text. [x%, y%, size px, color, hide on phones]
const SPARKS=[[2,12,14,0],[5,38,11,1,1],[3,64,16,2,1],[4,80,12,3],[97,9,12,1],[95,30,16,0,1],[98,56,11,3,1],[96,76,15,2],[52,24,12,2,1],[53,50,15,0,1],[51,72,11,1,1],[24,4,11,3],[68,6,15,0],[83,3,12,2]];
const STAR_SVG='<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 0C11 6 14 9 20 10C14 11 11 14 10 20C9 14 6 11 0 10C6 9 9 6 10 0Z" fill="currentColor"/></svg>';
const CLOUD_SVG='<svg viewBox="0 0 120 50" aria-hidden="true"><path d="M20 46C5 46 3 29 17 27C17 12 38 8 46 20C52 5 79 6 82 22C97 16 113 27 105 39C113 43 109 48 100 48Z" fill="currentColor"/></svg>';
function reduceMotion(){return !!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)}

const waddle={list:[],raf:0,last:0,io:null};
function placeWaddler(p){p.el.style.transform=`translate3d(${p.x.toFixed(1)}px,0,0)`}
function makeWaddler(track,gear,w,x){
  const el=document.createElement('span');
  el.className='waddler';
  el.style.setProperty('--w',w+'px');
  el.style.setProperty('--blink',(-Math.random()*4).toFixed(2)+'s');
  el.style.setProperty('--step',(.3+Math.random()*.1).toFixed(2)+'s');
  el.innerHTML=`<span class="waddler-hop">${penguinSVG(gear)}</span>`;
  track.appendChild(el);
  const p={el,track,w,x:Math.max(0,x),target:x,speed:22+Math.random()*14,dir:Math.random()<.5?1:-1,state:'idle',wait:.6+Math.random()*2.8,goInside:false};
  el.classList.toggle('face-left',p.dir<0);
  placeWaddler(p);waddle.list.push(p);
  return p;
}
function iglooOf(p){const yard=p.track.closest('.penguin-yard');return yard&&yard.querySelector('.igloo')}
function doorX(ig,p){return ig.offsetLeft+ig.offsetWidth/2-p.w/2}
function pickNext(p,W,leavingIgloo){
  const max=Math.max(0,W-p.w),ig=iglooOf(p);
  if(ig&&!leavingIgloo&&Math.random()<.22){p.target=Math.min(max,doorX(ig,p));p.goInside=true}
  else{
    let t=Math.random()*max;
    if(Math.abs(t-p.x)<70)t=p.x+(Math.random()<.5?-1:1)*(90+Math.random()*140);
    p.target=Math.max(0,Math.min(max,t));p.goInside=false;
  }
  p.state='walk';p.dir=p.target>=p.x?1:-1;
  p.el.classList.add('is-walking');p.el.classList.toggle('face-left',p.dir<0);
}
function waddleTick(t){
  waddle.list=waddle.list.filter(p=>p.el.isConnected);
  const live=waddle.list.filter(p=>p.track.dataset.on!=='0');
  if(!live.length){waddle.raf=0;return}
  const dt=waddle.last?Math.min(.05,(t-waddle.last)/1000):0;waddle.last=t;
  const widths=new Map();
  live.forEach(p=>{if(!widths.has(p.track))widths.set(p.track,p.track.clientWidth)}); // read all sizes first, then move
  live.forEach(p=>{
    const W=widths.get(p.track),max=Math.max(0,W-p.w);
    if(p.state==='walk'){
      p.x+=p.speed*dt*p.dir;
      if((p.dir>0&&p.x>=p.target)||(p.dir<0&&p.x<=p.target)){
        p.x=p.target;p.el.classList.remove('is-walking');
        if(p.goInside){p.state='inside';p.el.classList.add('is-inside');p.wait=2.5+Math.random()*4}
        else{p.state='idle';p.wait=1+Math.random()*3.5;if(Math.random()<.45){p.dir*=-1;p.el.classList.toggle('face-left',p.dir<0)}} // look around
      }
    }else{
      p.wait-=dt;
      if(p.wait<=0){const out=p.state==='inside';if(out)p.el.classList.remove('is-inside');pickNext(p,W,out)}
    }
    p.x=Math.max(0,Math.min(max,p.x));placeWaddler(p);
  });
  waddle.raf=requestAnimationFrame(waddleTick);
}
function startWaddling(){
  if(reduceMotion()||waddle.raf||!waddle.list.length)return;
  waddle.last=0;waddle.raf=requestAnimationFrame(waddleTick);
}
function watchTrack(track){
  if(!('IntersectionObserver' in window))return;
  if(!waddle.io)waddle.io=new IntersectionObserver(es=>{es.forEach(e=>{e.target.dataset.on=e.isIntersecting?'1':'0';if(!e.target.isConnected)waddle.io.unobserve(e.target)});startWaddling()},{rootMargin:'80px'});
  waddle.io.observe(track);
}
function mountPenguinSky(){
  const sky=document.querySelector('.penguin-sky');
  if(sky){
    const clouds=CLOUDS.map(c=>`<span class="cloud" style="--top:${c.top};--size:${c.size}px;--dur:${c.dur}s;--delay:${c.delay}s;--c:${c.c}">${CLOUD_SVG}</span>`).join('');
    const sparks=SPARKS.map(([x,y,sz,c,sm],i)=>`<span class="spark${sm?' hide-sm':''}" style="--x:${x}%;--y:${y}%;--s:${sz}px;--c:${SPARK_COLORS[c]};--t:${3+(i%5)*.7}s;--d:${-(i*.9)}s">${STAR_SVG}</span>`).join('');
    sky.innerHTML=clouds+sparks;
  }
  const yard=document.querySelector('.penguin-yard');if(!yard)return;
  const hint=yard.querySelector('.yard-hint');
  yard.innerHTML=`${SNOW_SVG}<span class="igloo" aria-hidden="true">${IGLOO_SVG}</span><div class="yard-track" aria-hidden="true"></div>`;
  if(hint)yard.appendChild(hint);
  const track=yard.querySelector('.yard-track');
  const small=!!(window.matchMedia&&matchMedia('(max-width: 720px)').matches);
  const W=track.clientWidth;
  YARD.forEach(c=>{if(c.hideSm&&small)return;const w=small?Math.round(c.w*.82):c.w;makeWaddler(track,c.gear,w,c.x*(W-w))});
  watchTrack(track);startWaddling();
}
function mountFooterPenguin(){
  const f=document.querySelector('.footer');if(!f||f.querySelector('.footer-walk'))return;
  const w=document.createElement('div');w.className='footer-walk';w.setAttribute('aria-hidden','true');
  w.innerHTML='<div class="walk-track"></div>';f.prepend(w);
  const track=w.firstElementChild;
  makeWaddler(track,'beanie',34,track.clientWidth*.08);
  watchTrack(track);startWaddling();
}
function peep(host,text){
  const old=host.querySelector(':scope > .peep');if(old)old.remove();
  const b=document.createElement('span');b.className='peep';b.textContent=text||PEEPS[Math.floor(Math.random()*PEEPS.length)];
  host.appendChild(b);setTimeout(()=>b.remove(),1500);
}
function knockIgloo(ig){
  ig.classList.remove('knock');void ig.offsetWidth;ig.classList.add('knock');
  const track=ig.parentElement.querySelector('.yard-track');if(!track)return;
  if(reduceMotion())return peep(ig,'hi!');
  if(waddle.list.filter(p=>p.track===track&&p.el.isConnected).length>=YARD_MAX)return peep(ig,'full house ♡');
  const small=!!(window.matchMedia&&matchMedia('(max-width: 720px)').matches);
  const w=Math.round((54+Math.random()*18)*(small?.82:1));
  const p=makeWaddler(track,SPAWN_GEARS[Math.floor(Math.random()*SPAWN_GEARS.length)],w,doorX(ig,{w}));
  p.el.classList.add('is-inside');p.state='inside';p.wait=.3; // fades in at the door, then waddles out
  startWaddling();
}
function mountPenguinTaps(){
  document.addEventListener('click',e=>{
    const w=e.target.closest('.waddler');
    if(w){
      const hop=w.querySelector('.waddler-hop');
      hop.classList.remove('hop');void hop.offsetWidth;hop.classList.add('hop');
      hop.addEventListener('animationend',()=>hop.classList.remove('hop'),{once:true});
      peep(w);
      const p=waddle.list.find(q=>q.el===w);
      if(p&&p.state==='walk'){p.state='idle';p.wait=1.6;w.classList.remove('is-walking')} // stops to say hi
      return;
    }
    const ig=e.target.closest('.igloo');
    if(ig)knockIgloo(ig);
  });
}

/* ---------- Music player (official Spotify embed) ---------- */
const ICON={
  play:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z" fill="currentColor"/></svg>',
  hide:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9.5l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  show:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 14.5l6-6 6 6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>'
};
// state: idle (no player) | open (player shown) | mini (player hidden, still playing)
const music={state:'idle',controller:null,token:0,playing:false,loading:false,heroVisible:false,observer:null,ui:null};
function spotifyTrackId(){const m=String(MUSIC.spotifyUrl||'').match(/track[\/:]([A-Za-z0-9]{22})/);return m?m[1]:null}
function openSpotifySearch(){window.open('https://open.spotify.com/search/'+encodeURIComponent(`${MUSIC.artist} ${MUSIC.title}`),'_blank','noopener')}
function loadSpotifyApi(){
  if(window.__spotifyApi)return Promise.resolve(window.__spotifyApi);
  if(music.apiPromise)return music.apiPromise;
  music.apiPromise=new Promise((resolve,reject)=>{
    window.onSpotifyIframeApiReady=api=>{window.__spotifyApi=api;resolve(api)};
    const s=document.createElement('script');s.src='https://open.spotify.com/embed/iframe-api/v1';s.async=true;
    s.onerror=()=>reject(new Error('Spotify API blocked'));document.head.appendChild(s);
    setTimeout(()=>reject(new Error('Spotify API timeout')),6000);
  }).catch(err=>{music.apiPromise=null;throw err});
  return music.apiPromise;
}
function plainEmbed(id){
  return `<iframe title="Spotify player: ${MUSIC.title} by ${MUSIC.artist}" src="https://open.spotify.com/embed/track/${id}?utm_source=generator" width="100%" height="152" frameborder="0" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"></iframe>`;
}
function startPlayer(id,area){
  const token=++music.token;
  music.loading=true;music.playing=false;syncMusicUI();
  area.innerHTML='<div class="music-host"></div>';
  loadSpotifyApi().then(api=>{
    if(token!==music.token)return;
    api.createController(area.firstElementChild,{uri:`spotify:track:${id}`,width:'100%',height:152},ctrl=>{
      if(token!==music.token){ctrl.destroy();return}
      music.controller=ctrl;
      ctrl.addListener('ready',()=>ctrl.play());
      ctrl.addListener('playback_update',e=>{
        if(token!==music.token||!e||!e.data)return;
        music.loading=false;music.playing=!e.data.isPaused;syncMusicUI();
        // Started from the record: once it is really playing, fold the player into the mini bar.
        if(music.autoMini&&music.playing){music.autoMini=false;setTimeout(()=>{if(music.state==='open'&&music.playing)setMusicState('mini')},1500)}
      });
    });
  }).catch(()=>{
    if(token!==music.token)return;
    // Fallback embed: playback state is not reported, so assume it plays.
    area.innerHTML=plainEmbed(id);music.loading=false;music.playing=true;syncMusicUI();
  });
}
function setMusicState(s){
  const {card,btn,close}=music.ui;
  music.state=s;card.dataset.state=s;close.hidden=s==='idle';
  const label={idle:`Play ${MUSIC.title} by ${MUSIC.artist}`,open:'Hide player (music keeps playing)',mini:'Show player'}[s];
  btn.innerHTML=ICON[{idle:'play',open:'hide',mini:'show'}[s]];btn.setAttribute('aria-label',label);btn.title=label;
  btn.setAttribute('aria-expanded',String(s==='open'));
  syncMusicUI();
}
function musicStart(){
  const id=spotifyTrackId();
  if(!id){openSpotifySearch();return}
  setMusicState('open');startPlayer(id,music.ui.area);
}
function musicStop(){
  music.token++;music.autoMini=false;
  if(music.controller){try{music.controller.destroy()}catch(e){}music.controller=null}
  music.ui.area.innerHTML='';music.playing=false;music.loading=false;setMusicState('idle');
}
// The record on the home page: first tap starts the song, later taps pause and resume.
function toggleFromRecord(){
  if(music.state==='idle'){music.autoMini=true;return musicStart()}
  const c=music.controller;
  if(c&&typeof c.togglePlay==='function')c.togglePlay();
  else setMusicState('open');
}
function syncMusicUI(){
  if(!music.ui)return;
  document.body.dataset.music=music.state;
  document.body.dataset.playing=music.playing?'1':'0';
  // Keep the floating card out of the way while the record on the home page is on screen and nothing is playing.
  music.ui.card.classList.toggle('is-tucked',music.state==='idle'&&music.heroVisible);
  const hint=document.querySelector('[data-music-hint]');
  const record=document.querySelector('[data-music-toggle]');
  let text,label;
  if(music.state==='idle'){
    const hasTrack=!!spotifyTrackId();
    text=hasTrack?'Tap the record to play':'Tap the record to find it on Spotify';
    label=hasTrack?`Play ${MUSIC.title} by ${MUSIC.artist}`:`Find ${MUSIC.title} by ${MUSIC.artist} on Spotify`;
  }else if(music.loading){text='Starting…';label=`Starting ${MUSIC.title}`}
  else if(music.playing){text='Now playing. Tap to pause';label=`Pause ${MUSIC.title}`}
  else{text='Paused. Tap to play';label=`Play ${MUSIC.title}`}
  if(hint)hint.textContent=text;
  if(record)record.setAttribute('aria-label',label);
}
function mountHeroRecord(){
  document.querySelectorAll('[data-music-title]').forEach(el=>el.textContent=MUSIC.title);
  document.querySelectorAll('[data-music-artist]').forEach(el=>el.textContent=MUSIC.artist);
  const record=document.querySelector('[data-music-toggle]');
  if(record)record.addEventListener('click',toggleFromRecord);
  if(music.observer){music.observer.disconnect();music.observer=null}
  const hero=document.querySelector('.hero-art');
  music.heroVisible=!!hero;
  if(hero&&'IntersectionObserver' in window){
    music.observer=new IntersectionObserver(([e])=>{music.heroVisible=e.isIntersecting;syncMusicUI()},{threshold:.2});
    music.observer.observe(hero);
  }
  syncMusicUI();
}
function mountMusic(){
  const card=document.createElement('section');
  card.className='music-card';card.dataset.state='idle';card.setAttribute('aria-label','Music player');
  card.innerHTML=`<div class="music-row"><div class="music-cover" aria-hidden="true"><img src="assets/strawberry.svg" alt=""></div><div class="music-text"><small>Now playing ♡</small><b>${MUSIC.title}</b><span>${MUSIC.artist}</span></div><button class="music-close" type="button" aria-label="Stop music and close player" hidden>×</button><button class="music-btn" type="button"></button></div><div class="music-player"></div>`;
  if(document.querySelector('.hero-art'))card.classList.add('is-tucked');
  document.body.appendChild(card);document.body.classList.add('has-music');
  music.ui={card,btn:card.querySelector('.music-btn'),close:card.querySelector('.music-close'),area:card.querySelector('.music-player')};
  music.ui.btn.addEventListener('click',()=>{
    if(music.state==='idle')musicStart();
    else setMusicState(music.state==='open'?'mini':'open');
  });
  music.ui.close.addEventListener('click',()=>{musicStop();music.ui.btn.focus()});
  setMusicState('idle');
}

/* ---------- Keep music playing while moving between pages ---------- */
// Only while the player is open: internal links swap the page content instead of reloading,
// so the Spotify player is never torn down. Otherwise, links behave normally.
async function goTo(href,push){
  try{
    const res=await fetch(href);if(!res.ok)throw new Error(res.status);
    const doc=new DOMParser().parseFromString(await res.text(),'text/html');
    const next=doc.getElementById('site-content');if(!next)throw new Error('no content');
    if(push)history.pushState({soft:true},'',href);
    document.title=doc.title;document.body.dataset.page=doc.body.dataset.page||'';
    root.innerHTML=next.innerHTML;
    const nav=document.querySelector('.nav'),toggle=document.querySelector('.mobile-toggle');
    if(nav)nav.classList.remove('open');if(toggle)toggle.setAttribute('aria-expanded','false');
    renderPage();countVisit();
    const hash=new URL(href).hash;const target=hash&&document.getElementById(hash.slice(1));
    if(target)target.scrollIntoView();else window.scrollTo(0,0);
    root.focus({preventScroll:true});
  }catch(err){location.href=href}
}
function mountSoftNavigation(){
  root.setAttribute('tabindex','-1');
  history.replaceState({soft:true},'',location.href);
  document.addEventListener('click',e=>{
    if(music.state==='idle'||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
    const a=e.target.closest('a[href]');if(!a||a.target||a.hasAttribute('download'))return;
    const url=new URL(a.href,location.href);
    if(url.origin!==location.origin||!/(\.html|\/)$/.test(url.pathname))return;
    if(url.pathname===location.pathname&&url.search===location.search&&url.hash)return;
    e.preventDefault();goTo(url.href,true);
  });
  window.addEventListener('popstate',e=>{if(e.state&&e.state.soft)goTo(location.href,false)});
}

/* ---------- Visitor statistics (GoatCounter) ---------- */
// Counts one view per page, including pages opened while the music keeps playing
// (those swap content without a reload, so they are counted by hand).
const stats={ready:false,last:''};
function countVisit(){
  const path=location.pathname.replace(/\/index\.html$/,'/')+location.search; // '/' and '/index.html' count as one page
  if(!stats.ready||path===stats.last)return;
  stats.last=path;
  try{window.goatcounter.count({path,title:document.title})}catch(e){}
}
function mountAnalytics(){
  const code=String(ANALYTICS.goatcounter||'').trim();
  if(!code||!/^https?:$/.test(location.protocol))return;
  const endpoint=`https://${code}.goatcounter.com/count`;
  window.goatcounter=Object.assign(window.goatcounter||{},{no_onload:true,endpoint});
  const s=document.createElement('script');s.async=true;s.src='https://gc.zgo.at/count.js';s.dataset.goatcounter=endpoint;
  s.onload=()=>{stats.ready=true;countVisit()};
  document.head.appendChild(s);
}

/* ---------- Init ---------- */
function init(){
  mountAnalytics();
  mountMusic();
  renderPage();
  const toggle=document.querySelector('.mobile-toggle');const nav=document.querySelector('.nav');
  if(toggle&&nav)toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open))});
  const year=document.getElementById('year');if(year)year.textContent=new Date().getFullYear();
  const penguin=document.getElementById('penguin-float');const bubble=document.getElementById('penguin-bubble');
  if(penguin&&bubble){penguin.addEventListener('click',()=>{const open=bubble.classList.toggle('show');penguin.setAttribute('aria-expanded',String(open))})}
  mountFooterPenguin();mountPenguinTaps();
  if(root&&window.fetch&&window.history.pushState)mountSoftNavigation();
}
document.addEventListener('DOMContentLoaded',init);