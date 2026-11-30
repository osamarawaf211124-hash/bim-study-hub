export const PLAN=[
 {m:'Month 1: Build the foundation',items:[
  ['Understand the core BIM concepts and why ISO 19650 matters','learn'],
  ['Learn Revit basics, project setup, and standards','decks'],
  ['Build one small model (architectural, structural, or MEP)',''],
 ]},
 {m:'Month 2: Understand coordination',items:[
  ['Learn Navisworks basics','decks'],
  ['Combine models from different disciplines into one model (Append / Merge)','learn'],
  ['Run Clash Detection and understand the results','fix'],
  ['Document a few coordination issues with a proposed solution for each',''],
 ]},
 {m:'Month 3: Think like a BIM professional',items:[
  ['Study the ISO 19650 basics','learn'],
  ['Understand the CDE and information management workflows','learn'],
  ['Improve your portfolio with practical project examples: project scope, tools, coordination challenges, and what you learned',''],
  ['Start applying for suitable BIM jobs',''],
 ]},
];

export const TOPICS=[
 ['What is BIM?','Building Information Modeling',
  `<p>BIM is not a piece of software. It is <b>a model + a process + information</b>. The model is three-dimensional, and its elements are smart, meaning every wall or column carries data (material, dimensions, quantity, cost). The process is how the team exchanges models and information.</p>
   <div class="tip"><b>Difference from CAD:</b> In CAD you draw lines; in BIM you build elements. One change automatically updates all the views, schedules, and quantities.</div>
   <p class="note">The BIM Engineers post says BIM is about 80% communication and 20% engineering. That is their opinion, but it shows that coordination between people matters more than the tool.</p>`],
 ['LOD = LOG + LOI','Level of Development',
  `<p><b>LOG</b> = Level of Geometry, meaning how accurate the shape, size, and location are. <b>LOI</b> = Level of Information, meaning the data attached to the element. Together they make up <b>LOD</b>.</p>
   <div class="scroll"><table><tr><th>LOD</th><th>Stage</th><th>What the element shows</th></tr>
   <tr><td class="mono">100</td><td>Concept</td><td>A mass or symbol, approximate dimensions</td></tr>
   <tr><td class="mono">200</td><td>Design</td><td>Approximate geometry and main elements</td></tr>
   <tr><td class="mono">300</td><td>Coordination</td><td>Accurate dimensions, location, and quantity</td></tr>
   <tr><td class="mono">350</td><td>Coordination</td><td>Adds connections and interfaces with other systems</td></tr>
   <tr><td class="mono">400</td><td>Fabrication</td><td>Enough detail for fabrication and installation</td></tr>
   <tr><td class="mono">500</td><td>As-Built</td><td>A model verified on site</td></tr></table></div>
   <div class="warn"><b>Two common traps:</b> Asking for LOD 400 on everything raises modeling cost for no benefit, and not specifying LOD in the contract turns coordination meetings into arguments. One line in the BEP solves both.</div>
   <p class="note">LOIN (ISO 7817-1) is the modern international standard: define the information needed for each purpose instead of one level for everything. The stage numbers here are common examples and change depending on the contract.</p>`],
 ['BIM dimensions from 3D to 7D','4D · 5D · 6D · 7D',
  `<ul><li><b>3D</b>: shape and visualization.</li><li><b>4D</b>: time, by linking the schedule to the elements (construction simulation).</li><li><b>5D</b>: quantities and cost.</li><li><b>6D</b>: sustainability and energy.</li><li><b>7D</b>: facility and asset management after handover.</li></ul>
   <p>7D includes: as-built information, asset management, operation and maintenance, space management, energy, life-cycle cost, and stakeholder collaboration.</p>
   <div class="warn">Beyond 3D, the numbering is a convention, not a standard, and some sources define 6D differently. Agree on the meaning in the BEP.</div>`],
 ['QA vs QC','Quality Assurance / Control',
  `<p><b>QA</b> is preventive: you set the rules and workflow before the mistake happens (writing the BEP, training the team). <b>QC</b> is corrective: you inspect the output after it is produced (clash detection, naming checks).</p>
   <div class="tip"><b>Analogy:</b> QA is the written quality procedures before the pour, and QC is testing the concrete after the pour.</div>`],
 ['Project delivery methods','DBB · DB · IPD',
  `<div class="scroll"><table><tr><th>Method</th><th>Contractor joins</th><th>Contract</th><th>Collaboration</th></tr>
   <tr><td class="mono">DBB</td><td>After design is complete</td><td>Separate sequential contracts</td><td>Limited</td></tr>
   <tr><td class="mono">DB</td><td>Early (same entity)</td><td>One design-build contract</td><td>Medium to high</td></tr>
   <tr><td class="mono">IPD</td><td>From day one</td><td>One multi-party contract</td><td>Highest</td></tr></table></div>
   <p>The rule: the earlier the contractor joins and the more information and risk are shared, the more BIM pays off.</p>`],
 ['ISO 19650, CDE, BEP, and EIR','Information management',
  `<ul><li><b>ISO 19650</b>: a framework for managing information across the life of an asset.</li>
   <li><b>EIR</b>: the owner's information requirements.</li>
   <li><b>BEP</b>: the team's delivery plan in response to the EIR (who does what, LOD, naming, exchange).</li>
   <li><b>CDE</b>: the shared environment where all information is shared, instead of scattered emails and folders. Its states: Work in Progress → Shared → Published → Archive.</li></ul>
   <div class="tip">Why structured naming and revision tracking? To prevent confusion and reduce errors on large projects.</div>`],
 ['Coordination and clash detection','Coordination · Clash Detection',
  `<p>Coordination goes in this order: <b>1) visual inspection</b> (Navigation, Sectioning, Viewpoints), <b>2) data verification</b> (Selection Sets, Find Items, Properties), <b>3) clash detection</b> with Clash Detective.</p>
   <p>The BIM Coordinator combines the discipline models (federated model), finds the clash, understands <em>why it happened</em> and who is affected, and proposes solutions in the coordination meeting.</p>`],
 ['Clash types','Hard · Conservative · Clearance · Duplicates',
  `<ul><li><b>Hard</b>: an actual intersection between two elements. It is detected only when the triangles that make up the elements intersect.</li>
   <li><b>Hard (Conservative)</b>: more precise, catching overlaps that regular Hard might miss.</li>
   <li><b>Clearance</b>: a required safety distance between elements (Soft Clash).</li>
   <li><b>Duplicates</b>: duplicate elements in the same place.</li></ul>
   <p><b>Tolerance</b> sets the size of the overlap that the test ignores.</p>`],
 ['NWD, NWF, and NWC','Navisworks files',
  `<div class="scroll"><table><tr><th></th><th>NWD</th><th>NWF</th></tr>
   <tr><td>Concept</td><td>A full, locked copy of the project</td><td>A lightweight index that points to the original files</td></tr>
   <tr><td>Size</td><td>Large</td><td>Small</td></tr>
   <tr><td>Updating</td><td>Static, does not update</td><td>Updates with the original files</td></tr>
   <tr><td>Use</td><td>Final review and sharing</td><td>Ongoing coordination</td></tr>
   <tr><td>Opening</td><td>Opens in the free Freedom</td><td>Needs all the referenced files</td></tr></table></div>
   <div class="warn">Choosing the wrong format means broken links, missing models, or outdated data in the coordination meeting.</div>
   <p><b>NWC</b> is a cache file generated from the source file (Revit or DWG, for example) when Navisworks opens it, and it is saved next to the file. It is regenerated when the source changes.</p>
   <div class="warn"><b>Static vs dynamic:</b> NWD is static, while NWF and NWC are tied to the source. If the federated model is not refreshed before the test, false positives pile up and real problems slip through. Refresh the model before any clash test.</div>
   <p class="note">This note comes from practitioners' comments on The BIM Engineers post, not from Autodesk documentation.</p>`],
 ['Freedom vs Manage','Navisworks editions',
  `<p><b>Freedom</b> is free and read-only, and opens NWD, DWF, and RCP. <b>Manage</b> is the only one with Clash Detective. So the coordinator needs Manage, while the rest of the team can get by with Freedom for review.</p>
   <p>Review licenses at each project stage, because the coordinator's needs grow when the subcontractors' models arrive.</p>`],
 ['LOI can be lost on export','Native tools → Navisworks',
  `<p>If you have LOI requirements, do not assume they will reach Navisworks. When you export from a native tool (Civil 3D, for example) to a "dumb" AutoCAD DWG, data can be lost, sometimes because of <b>proxy objects</b>. Practitioners also say the result differs even between release years.</p>
   <div class="tip"><b>In practice:</b> After any export, open the model in Navisworks, check Properties on a sample of elements, and compare them with the source. Specify the export format and software version in the BEP.</div>
   <p class="note">This is from practitioners' experience in post comments, not from an Autodesk document. Verify on your actual files.</p>`],
 ['Navisworks products','Manage · Simulate · Freedom',
  `<div class="scroll"><table><tr><th>Product</th><th>What it does</th></tr>
   <tr><td class="mono">Freedom</td><td>Free, read-only, stakeholder review</td></tr>
   <tr><td class="mono">Simulate</td><td>Model merging and 4D scheduling, without Clash Detective</td></tr>
   <tr><td class="mono">Manage</td><td>All of that, plus Clash Detective for coordination</td></tr></table></div>
   <div class="tip">Real coordination belongs in Manage, because the clash test settings are saved with the file.</div>`],
 ['Revit Work Sharing','Central · Local · Worksets',
  `<ul><li><b>Central</b>: the shared main file.</li><li><b>Local</b>: your personal copy that you work on.</li><li><b>Worksets</b>: dividing the model into parts that someone owns.</li><li><b>Sync</b>: Synchronize with Central to save your work and pull in others' work.</li><li><b>Relinquish</b>: release ownership of elements when you finish.</li><li><b>Editing Requests</b>: asking to edit an element owned by someone else.</li></ul>
   <div class="tip">Write a comment with every Sync. If something goes wrong, Show History tells you who synced and when.</div>
   <p>Restore Backup is a rescue tool, not for daily use, and rolling back affects the whole team.</p>`],
 ['Coordination workflow step by step','From the model to Zero Clash',
  `<ul><li><b>1.</b> Build the architectural model and link in the structural, MEP, and electrical models.</li><li><b>2.</b> Visual Inspection first: a model in the wrong place or missing.</li><li><b>3.</b> Hard and Clearance tests from the Clash Matrix.</li><li><b>4.</b> Export XML and keep the test name and the x,y,z coordinates.</li><li><b>5.</b> Dynamo places the CLASH POINT family in Revit.</li><li><b>6.</b> Edit in Revit, export a new NWC, Refresh and Re-run.</li><li><b>7.</b> Repeat until Zero Clash.</li></ul>
   <div class="tip">Use Append, not Merge, in coordination, so the combined model stays updatable.</div>`],
 ['Hard, Clearance, and Tolerance','Test types and tolerance',
  `<ul><li><b>Hard</b>: an actual intersection. <b>Hard (Conservative)</b>: a more careful algorithm that catches very small intersections.</li><li><b>Clearance</b>: a clearance distance that must be met (Soft clash).</li><li><b>Duplicates</b>: duplicate elements in the same place.</li><li><b>Tolerance</b> in Hard: an intersection smaller than the value is ignored. In Clearance: it is the required distance.</li><li>A soft clash needs a distance rule before you run the test, otherwise nobody will see it.</li><li>The default value in the image is 0.001 m, and the Codigem code used 50 mm with Clearance.</li></ul>
   <div class="tip">The matrix numbers (5, -5.2, 5H, -5HC) are Tolerance. The meaning of H and C is my assumption: Hard and Clearance.</div>`],
 ['Filtering clashes during review','None · Exclusive · Inclusive',
  `<ul><li><b>None</b>: all clashes.</li><li><b>Exclusive</b>: only when both elements are selected.</li><li><b>Inclusive</b>: when at least one element is selected.</li><li><b>Dim Other / Hide Other</b> isolate the clashing pair. <b>Focus on Clash</b> zooms to it.</li></ul>
   <div class="tip">Select the columns and use Inclusive to see every clash related to them.</div>`],
 ['CLASH POINT, Dynamo, and ways to find the clash','Revit ↔ Navisworks',
  `<ul><li>The <b>CLASH POINT 400</b> family (Generic Model, a sphere with radius 400) has parameters: test, solved, active (= not solved), and name of clash.</li><li>Dynamo reads an Excel file containing the test name and x,y,z, and places the family at each clash.</li><li>A Generic Model Schedule shows you solved and active for each clash.</li><li>Three ways to reach the element: <b>Dynamo/clash point</b>, ID (Select by ID), and SwitchBack.</li><li><b>Clash Navigator</b> (a Revit plugin): displays the tests and clashes and creates a Clash Box at the point. It does not create a Clash Matrix.</li><li><b>Codigem</b>: this is what builds the Clash Matrix and the tests in Navisworks.</li></ul>`],
 ['Career path','Modeler → Coordinator → Manager',
  `<p>You start as a <b>BIM Modeler</b> (you build the model), then <b>BIM Coordinator</b> (you coordinate and resolve clashes), then <b>BIM Manager</b> (owns the BEP and monitors quality), then <b>BIM Director</b>.</p>
   <p>Skills that raise your value: Revit and Navisworks in depth, coordination thinking, knowledge of the disciplines, understanding the CDE, and communication. Also automation (Dynamo) and AI as supporting tools.</p>
   <div class="tip">A good portfolio shows your thinking: project scope, tools, coordination challenges and how you solved them, and what you learned. Not just nice pictures.</div>`],
];

export const CARDS=[
 ['What does BIM mean?','A model + a process + information, not just a program.'],
 ['The core difference between CAD and BIM','CAD is lines; BIM is smart elements with data, and one change updates all the views and quantities.'],
 ['LOG','Level of Geometry: how accurate the shape, size, and location are.'],
 ['LOI','Level of Information: the data attached to the element (material, performance, manufacturer, cost).'],
 ['LOD 100 and 200','Concept: a mass or symbol. Design: approximate geometry and main elements.'],
 ['LOD 300','Coordination: accurate size, shape, location, and quantity.'],
 ['LOD 350','Adds connections and interfaces with other systems. Closest to the coordinator\'s work.'],
 ['LOD 400 and 500','400 Fabrication: enough for fabrication and installation. 500 As-Built: verified on site.'],
 ['Why is asking for LOD 400 on everything wrong?','It raises modeling cost a lot for no benefit. Ask for the level the purpose needs.'],
 ['LOIN','Level of Information Need (ISO 7817-1): define the information required for each purpose and stage.'],
 ['4D and 5D','4D adds time (linking the schedule). 5D adds quantities and cost.'],
 ['7D BIM','Facility and asset management after handover: operation, maintenance, spaces, energy, and life-cycle cost.'],
 ['QA vs QC','QA is preventive (rules and steps before the mistake). QC is corrective (inspecting the output after the mistake).'],
 ['EIR','The owner\'s information requirements.'],
 ['BEP','The BIM execution plan: the team\'s response to the EIR (roles, LOD, naming, exchange).'],
 ['CDE','The shared environment for information. Its states: Work in Progress, Shared, Published, Archive.'],
 ['ISO 19650','A framework for information management across the asset life cycle.'],
 ['DBB vs DB vs IPD','DBB is sequential with limited collaboration. DB is one entity for design and construction. IPD is one multi-party agreement with the highest collaboration.'],
 ['Order of coordination steps','Visual inspection, then data verification, then Clash Detection.'],
 ['Hard Clash','An actual intersection between two elements. Detected only when the triangles intersect.'],
 ['Hard (Conservative)','A more precise type that catches overlaps regular Hard might miss.'],
 ['Clearance (Soft Clash)','A required safety distance between elements.'],
 ['Tolerance','The size of the overlap that the clash test ignores.'],
 ['NWD','A full, locked copy, large in size, opens in Freedom. For final review.'],
 ['NWF','A lightweight index that points to the original files and updates with them. For ongoing coordination.'],
 ['Freedom','Free Navisworks, read-only, opens NWD, DWF, and RCP.'],
 ['Which edition has Clash Detective?','Manage only.'],
 ['Central and Local','Central is the main shared file. Local is your copy that you work on.'],
 ['Sync and Relinquish','Sync saves your work and pulls in others\' work. Relinquish releases ownership of elements.'],
 ['Worksets','Dividing the model into parts, each with an owner during editing.'],
 ['Restore Backup','A rescue tool for major mistakes, not for daily use, and rolling back affects the whole team.'],
 ['Problem: no clashes in a Point Cloud','Change the type to Clearance with a Tolerance greater than zero, or Hard with a negative Tolerance.'],
 ['Problem: the whole model is shaded in the results','Select tab: remove Composite Object Clashing and run again.'],
 ['Problem: a Hard clash does not show','Try Hard (Conservative) and check the Tolerance value.'],
 ['NWC','A cache file generated from the source file on opening, and refreshed when the source changes.'],
 ['Why must the federated model be refreshed before the clash test?','Because an outdated model produces false positives and lets real problems slip through.'],
 ['When can LOI be lost?','When exporting from a native tool to a simple DWG (proxy objects, for example). Check Properties in Navisworks after the export.'],
 ['Simulate vs Manage','Simulate has model merging and 4D scheduling without Clash Detective. Manage has Clash Detective.'],
 ['BIM career path','Modeler → Coordinator → Manager → Director.'],
 ['Hard vs Clearance','Hard is an actual intersection. Clearance is a missing clearance distance without contact.'],
 ['Tolerance in Hard?','Intersections smaller than the value are ignored.'],
 ['Tolerance in Clearance?','It is the required distance between the two elements.'],
 ['Append vs Merge for coordination','Append: the file stays linked and updatable. Merge: for locking in a final model, and changes will not show.'],
 ['Order of the workflow','Visual Inspection → tests → XML → Dynamo → edit in Revit → new NWC → Re-run → Zero Clash.'],
 ['What do we keep from the XML?','The test name and the x,y,z coordinates of the clash point.'],
 ['solved and active','active = not solved. When you mark solved, active becomes No.'],
 ['Exclusive vs Inclusive','Exclusive: both elements are selected. Inclusive: at least one element is selected.'],
 ['Does Clash Navigator create a Clash Matrix?','No. It reviews the clashes in Revit. The Matrix comes from Codigem.'],
];

export const QZ=[
 ['What makes up LOD?',['LOG + LOI','CAD + BIM','BEP + EIR','4D + 5D'],0,'LOD is the combination of geometry accuracy (LOG) and information (LOI).'],
 ['Roughly which LOD best suits coordination and clash detection work?',['100','200','350','500'],2,'LOD 350 includes connections and interfaces with the systems, and that is what affects clashes.'],
 ['What does 4D add to the model?',['Cost','Time (the schedule)','Sustainability','Maintenance'],1,'4D links the schedule to the elements. Cost is 5D.'],
 ['What prevents the mistake before it happens?',['QC','QA','Clash Detection','As-Built'],1,'QA is a preventive process, while QC detects the mistake after it happens.'],
 ['Which one sets the information requirements from the owner\'s point of view?',['BEP','CDE','EIR','LOD'],2,'The EIR is the owner\'s requirements, and the BEP is the team\'s response to them.'],
 ['The highest level of collaboration among delivery methods:',['DBB','DB','IPD','They are all the same'],2,'IPD is one multi-party agreement with shared risk and reward.'],
 ['The correct order of coordination steps:',['Clash, then visual inspection, then data','Visual inspection, then data, then Clash','Data, then Clash, then inspection','Clash only'],1,'You start by looking, verify the data, and then run the Clash.'],
 ['Which clash type suits a safety distance between pipes?',['Hard','Clearance','Duplicates','Hard (Conservative)'],1,'Clearance monitors the required distance even if the elements do not intersect.'],
 ['Which lightweight Navisworks file points to the original files?',['NWD','NWF','RCP','DWF'],1,'NWF is an index that updates with the source. NWD is a full static copy.'],
 ['Which edition has Clash Detective?',['Freedom','Manage','Both','Neither'],1,'Manage is the only one. Freedom is read-only.'],
 ['A Hard clash exists but does not show in the results. What do you try?',['Hard (Conservative) and check Tolerance','Delete the model','Lower LOD to 100','Duplicates'],0,'Regular Hard relies on triangle intersection, and Conservative catches more cases.'],
 ['The result shades the whole model instead of the element. Which option is the suspect?',['Tolerance','Composite Object Clashing','Clearance','Duplicates'],1,'From the Select tab, remove Composite Object Clashing and run again.'],
 ['A point cloud has no clashes. What does Autodesk suggest?',['Hard with zero Tolerance','Clearance with a Tolerance greater than zero','Delete the RCP','Convert it to NWD'],1,'Or Hard with a negative Tolerance. The default settings are not suited to point clouds.'],
 ['In Work Sharing, what does Sync do?',['Deletes Central','Saves your work and pulls in others\' work','Only releases ownership of all elements','Converts the model to NWD'],1,'Synchronize with Central. And Relinquish is what releases ownership.'],
 ['Why do we say "without LOD in the contract, coordination meetings become arguments"?',['Because LOD has nothing to do with coordination','Because everyone assumes a different level of detail','Because LOD only sets the price','Because Navisworks requires it'],1,'Specifying LOD in the BEP aligns expectations.'],
 ['Before running a clash test on a federated model, what is the most important step?',['Convert it to Freedom','Refresh it with the latest versions of the source files','Raise the LOD to 500','Delete the viewpoints'],1,'A model that has not been refreshed piles up false positives and lets real problems slip through.'],
 ['In which type are intersections smaller than the Tolerance value ignored?',['Hard','Clearance','Duplicates','Workflow'],0,'In Hard, the tolerance hides small intersections. In Clearance, it is the required distance.'],
 ['Which of these suits a Soft clash best?',['Hard','Clearance','Duplicates','Merge'],1,'Clearance checks the required distance between elements.'],
 ['Why do we use Append in coordination?',['Because it is faster to print','The file stays linked so we can refresh it','Because it deletes the LOI','Because Merge does not exist'],1,'Append keeps the combined model updatable. Merge is for locking in a final model.'],
 ['What do we keep from the XML before Dynamo?',['The test name and x,y,z coordinates','Only the LOD','The viewpoints','The user names'],0,'Dynamo uses them to place the CLASH POINT family at each clash.'],
 ['With Inclusive, what shows up?',['All clashes','Clashes with at least one element selected','Clashes with both elements selected','Nothing'],1,'Exclusive is the one that requires both elements to be selected.'],
];

export const FIXES=[
 ['Point Cloud','No clashes, or very few, with RCP/RCS files from ReCap.','The test settings are not suited to the Point Cloud data type.','Use Clearance with a Tolerance greater than zero, or Hard with a negative Tolerance, and run the test.'],
 ['Whole model shaded','The results color the entire model or MEP system instead of the clashing element.','The article links it to the Composite Object Clashing option.','Open Clash Detective, go to the Select tab, remove Composite Object Clashing, and run again.'],
 ['Hard clash not showing','An overlap exists and is within the Tolerance, but it is not in the results.','Hard detects only when the elements\' triangles intersect, or the Tolerance excludes it.','Change to Hard (Conservative) and check the Tolerance value.'],
 ['0 clash tests created in Codigem','The preview shows a test but the message says 0 clash tests created.','The cause is not certain. From the images: possibly duplicate sets with the same name, or a typo in a Set name (ST-CLOUMN).','Check the Search Set names, remove duplicates, and make sure each Set returns elements before Create Clash Tests.'],
];

export const A='https://claude.ai/artifact/';
export const DECKS=[
 ['BIM Fundamentals','32 slides',A+'JxaoGREH5SdwwfErxs13LU',A+'HgopbwXVbyi6T8wi4SYUPm'],
 ['Revit Work Sharing','17 slides',A+'StdcBQD4Cv5MU4tF8jvVte',A+'Q7WVFBfS91wN3GtebMFR8r'],
 ['Collaboration and ISO 19650','15 slides',A+'FwcVeeV6JY9PV865A7SuSv',A+'PpHfjm3Zn8J3U8E1UcWM7Y'],
 ['Coordination and Navisworks Manage','Arabic 91 slides, English 91',A+'AgRtgxyevMhH5HwN2eMHB7',A+'VNi6n3MNtcLxBVNFX3BTbz'],
 ['Navisworks Coordination Workflow (Part 2)','48 slides, English only','',A+'QA25tQccBwd1AZ15Jscj7R'],
];

