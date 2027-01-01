/* © 2026–2027 Padhopadao India. All Rights Reserved. Engineering Master™ — Founded by Ajay Yadav. No third-party libraries are used in this file. */
const EM_LOGO=new URL('logo.png',location.href).href;

const modules=[
{id:"drawing",icon:"📐",en:"Engineering Drawing",hi:"इंजीनियरिंग ड्रॉइंग",desc:"Dimensions, tolerances, GD&T & symbols",hdesc:"डाइमेंशन, टॉलरेंस, GD&T और सिंबल"},
{id:"material",icon:"🔩",en:"Material Master",hi:"मटेरियल मास्टर",desc:"Steel grades, properties & testing",hdesc:"स्टील ग्रेड, गुण और टेस्टिंग"},
{id:"welding",icon:"🔥",en:"Welding Master",hi:"वेल्डिंग मास्टर",desc:"Processes, symbols & defects",hdesc:"प्रोसेस, सिंबल और डिफेक्ट"},
{id:"manufacturing",icon:"🏭",en:"Manufacturing",hi:"मैन्युफैक्चरिंग",desc:"CNC, sheet metal & processes",hdesc:"CNC, शीट मेटल और प्रोसेस"},
{id:"inspection",icon:"📏",en:"Quality Inspection",hi:"क्वालिटी इंस्पेक्शन",desc:"Gauges, AQL, PPM & measurement",hdesc:"गेज, AQL, PPM और मेजरमेंट"},
{id:"core",icon:"📊",en:"Quality Core Tools",hi:"क्वालिटी कोर टूल्स",desc:"APQP, PPAP, FMEA, SPC & MSA",hdesc:"APQP, PPAP, FMEA, SPC और MSA"},
{id:"production",icon:"⚙️",en:"Production Master",hi:"प्रोडक्शन मास्टर",desc:"OEE, takt time & line balancing",hdesc:"OEE, टैक्ट टाइम और लाइन बैलेंसिंग"},
{id:"problem",icon:"🧩",en:"Problem Solving",hi:"प्रॉब्लम सॉल्विंग",desc:"5 Why, 8D, CAPA & PDCA",hdesc:"5 Why, 8D, CAPA और PDCA"},
{id:"supplier",icon:"🤝",en:"Supplier Quality",hi:"सप्लायर क्वालिटी",desc:"Audits, NCR & vendor performance",hdesc:"ऑडिट, NCR और वेंडर परफॉर्मेंस"},
{id:"expert",icon:"🎯",en:"Industrial Expert",hi:"इंडस्ट्रियल एक्सपर्ट",desc:"Real factory decisions & scenarios",hdesc:"फैक्ट्री के वास्तविक निर्णय और केस"}
];
const bank={
drawing:[
["What does a dimension tolerance define?","The permitted variation from a specified dimension","The material grade","The surface colour","The production quantity",0,"Tolerance defines the acceptable upper and lower variation around a specified dimension.","टॉलरेंस किसी डाइमेंशन में स्वीकार्य बदलाव की सीमा बताता है।"],
["Which instrument is commonly used for accurate external measurement?","Vernier caliper","Steel rule only","Try square","Feeler gauge only",0,"A vernier caliper measures external, internal and depth dimensions within its range.","Vernier Caliper से external, internal और depth measurement किया जा सकता है।"],
["What does a datum represent in GD&T?","A theoretically exact reference","A surface coating","A material defect","A welding current",0,"A datum is a theoretically exact point, axis or plane used as a reference.","GD&T में Datum एक reference point, axis या plane होता है।"],
["Which view shows the top of a component?","Top view","Front view","Side view","Section view",0,"The top view represents the object as seen from above.","Top View में component ऊपर से दिखाई देता है।"],
["What is the purpose of a section view?","Show internal features","Show only colour","Specify supplier name","Calculate cycle time",0,"A section view reveals internal details by imagining the object cut along a plane.","Section View से component के अंदर के features समझ आते हैं।"],
["What does a surface texture symbol communicate?","Surface finish requirement","Part weight only","Weld current","Packaging method",0,"Surface texture symbols specify requirements such as roughness and manufacturing method.","Surface Texture Symbol surface finish की requirement बताता है।"],
["A 20 ±0.1 mm dimension has what acceptable range?","19.9 to 20.1 mm","19.0 to 21.0 mm","20.1 to 20.2 mm","19.8 to 20.0 mm",0,"Subtract and add 0.1 mm: lower limit 19.9 mm and upper limit 20.1 mm.","20 में से 0.1 घटाएँ और जोड़ें: range 19.9 से 20.1 mm।"],
["Which symbol family controls form, orientation, location and runout?","GD&T","PLC","ERP","FIFO",0,"Geometric Dimensioning and Tolerancing controls geometric variation.","GD&T geometric variation को control करता है।"],
["Why are centre lines used in drawings?","Indicate axes and centres","Show hidden edges only","Mark rejected parts","Show paint thickness",0,"Centre lines identify centres, axes and symmetry.","Centre Line axis, centre और symmetry दर्शाती है।"],
["What should be checked before manufacturing from a drawing?","Revision, dimensions and notes","Only drawing colour","Only file size","Only title font",0,"Verify current revision, dimensions, tolerances, material and notes before production.","Production से पहले latest revision, dimensions, tolerance, material और notes जाँचें।"]
],
material:[
["What does CRC commonly stand for in sheet metal?","Cold Rolled Coil","Carbon Reinforced Cast","Copper Rolled Component","Cold Riveted Coil",0,"CRC commonly means Cold Rolled Coil, a flat steel product processed by cold rolling.","CRC का अर्थ Cold Rolled Coil है, जिसे cold rolling से बनाया जाता है।"],
["Which property describes resistance to indentation?","Hardness","Ductility","Density","Conductivity",0,"Hardness is resistance to localized plastic deformation, often measured by indentation.","Hardness indentation के प्रति resistance बताती है।"],
["What does HRC refer to in hardness testing?","Rockwell C scale","Hot Rolled Coil","High Resistance Copper","Hardness Rating Certificate",0,"HRC is the Rockwell C hardness scale.","HRC, Rockwell C hardness scale को दर्शाता है।"],
["Which material is generally known for corrosion resistance?","Stainless steel","Uncoated mild steel","Grey cast iron","Plain carbon steel",0,"Stainless steel contains sufficient chromium to form a protective passive film.","Stainless Steel में chromium protective passive layer बनाने में मदद करता है।"],
["What does tensile strength describe?","Maximum tensile stress before failure","Ability to conduct heat","Surface colour","Mass per unit volume",0,"Ultimate tensile strength is the maximum tensile stress reached in a tensile test.","Tensile Strength tensile test में maximum stress को दर्शाती है।"],
["Which test measures resistance to sudden impact?","Charpy impact test","Salt spray test","Bend radius check","Visual inspection",0,"A Charpy test measures energy absorbed by a specimen during impact fracture.","Charpy Test impact के दौरान absorbed energy मापता है।"],
["What is galvanizing?","Applying a zinc coating to steel","Heating steel to melting point","Adding copper to aluminium","Grinding a weld",0,"Galvanizing protects steel by applying a zinc coating.","Galvanizing में steel पर zinc coating की जाती है।"],
["Which document should confirm the supplied material grade?","Material test certificate","Packing photo only","Transport receipt only","Visitor pass",0,"A material test certificate records material identity and test results; verify traceability too.","Material Test Certificate grade और test results की पुष्टि में मदद करता है।"],
["What is ductility?","Ability to deform plastically before fracture","Resistance to scratching only","Ability to resist corrosion","Ability to conduct electricity",0,"Ductility is the capacity for plastic deformation, often measured by elongation.","Ductility टूटने से पहले plastic deformation की क्षमता है।"],
["What does SS304 identify?","A stainless steel grade","A welding process","A hardness scale","A drawing projection",0,"304 is a widely used austenitic stainless steel grade; confirm specification for application.","SS304 एक commonly used austenitic stainless steel grade है।"]
],
welding:[
["Which process uses a continuously fed wire electrode and shielding gas?","MIG/MAG welding","Oxy-fuel cutting","Spot facing","Brazing only",0,"MIG/MAG uses a continuously fed consumable wire electrode with shielding gas.","MIG/MAG में continuous wire electrode और shielding gas उपयोग होते हैं।"],
["What is porosity in a weld?","Gas cavities trapped in weld metal","Excessive plate thickness","A correct root gap","A drawing revision",0,"Porosity is a set of gas pores or cavities trapped in solidifying weld metal.","Porosity weld metal में trapped gas cavities होती हैं।"],
["What does TIG stand for?","Tungsten Inert Gas","Thermal Iron Grinding","Transfer Induction Gauge","Tensile Inspection Guide",0,"TIG welding uses a non-consumable tungsten electrode and inert shielding gas.","TIG में non-consumable tungsten electrode और inert gas का उपयोग होता है।"],
["What is undercut?","A groove at the weld toe left unfilled","A smooth weld cap","A correct tack weld","A type of filler wire",0,"Undercut is a groove melted into base metal near the weld toe and left unfilled.","Undercut weld toe के पास base metal में बनी unfilled groove है।"],
["Why is shielding gas used in gas-shielded welding?","Protect molten weld pool from atmosphere","Cool the operator","Increase plate thickness","Clean the drawing",0,"Shielding gas limits atmospheric contamination of the molten weld pool.","Shielding gas molten weld pool को atmospheric contamination से बचाती है।"],
["Which inspection is commonly performed first on a completed weld?","Visual inspection","Destructive tensile test always","Chemical analysis always","Radiography always",0,"Visual inspection is a common first step; other NDT depends on requirements.","Visual Inspection सामान्यतः शुरुआती जाँच है; आगे की NDT requirement पर निर्भर करती है।"],
["What is a tack weld used for?","Temporarily hold parts in position","Finish paint coating","Measure hardness","Remove slag",0,"Tack welds hold components in alignment before final welding.","Tack Weld final welding से पहले parts को position में रखता है।"],
["What does lack of fusion mean?","Weld metal has not fused properly with base metal or prior pass","Too much paint","Excessive polishing","Correct penetration",0,"Lack of fusion is a discontinuity where required fusion did not occur.","Lack of Fusion में weld और base metal के बीच proper fusion नहीं होता।"],
["Which process uses a non-consumable tungsten electrode?","TIG","MIG","SAW","Resistance spot welding",0,"TIG uses a tungsten electrode that is not consumed as filler metal.","TIG में tungsten electrode non-consumable होता है।"],
["What should determine weld acceptance?","Approved drawing, code and acceptance criteria","Inspector preference alone","Colour alone","Sound alone",0,"Acceptance must follow the applicable approved specification, code and criteria.","Weld acceptance approved drawing, code और criteria के अनुसार होनी चाहिए।"]
],
manufacturing:[
["What is the main purpose of a CNC machine?","Automated machining using programmed control","Manual painting","Material storage","Welding inspection",0,"CNC machines execute machining operations through programmed numerical control.","CNC machine programmed instructions से machining करती है।"],
["What does VMC commonly stand for?","Vertical Machining Centre","Variable Material Control","Visual Measurement Check","Vacuum Moulding Cell",0,"VMC commonly means Vertical Machining Centre.","VMC का अर्थ Vertical Machining Centre है।"],
["What happens during sheet metal bending?","A sheet is plastically deformed along a bend line","Metal is dissolved","A coating is sprayed","A hole is drilled",0,"Bending forms an angle or shape by applying force along a bend line.","Bending में force लगाकर sheet को angle या shape दिया जाता है।"],
["What is springback?","Elastic recovery after bending force is removed","A welding crack","A cutting tool","A surface treatment",0,"Springback is the partial return toward the original shape after unloading.","Bending force हटने के बाद sheet का कुछ वापस खुलना springback है।"],
["What is injection moulding mainly used for?","Producing moulded plastic parts","Forging steel shafts","Cutting gears","Measuring flatness",0,"Molten plastic is injected into a mould cavity and solidified into a part.","Molten plastic को mould में inject करके plastic part बनाया जाता है।"],
["What does a CNC tool offset help control?","Tool position or geometry compensation","Factory electricity bill","Material certificate number","Paint colour",0,"Offsets compensate for tool geometry and setup differences.","Tool Offset tool geometry और setup variation की compensation करता है।"],
["What is a fixture used for?","Locate and hold a workpiece","Measure employee attendance","Store drawings only","Heat treat material",0,"Fixtures locate and securely hold parts during manufacturing or inspection.","Fixture manufacturing या inspection में part को locate और hold करता है।"],
["What is the purpose of deburring?","Remove sharp edges and burrs","Increase burr height","Add welding spatter","Change material grade",0,"Deburring removes unwanted sharp projections created during machining or cutting.","Deburring unwanted sharp edges और burrs हटाता है।"],
["What does the bend radius affect?","Formability and risk of cracking","Only paint shade","Only packaging weight","Supplier code",0,"Bend radius affects strain, springback and cracking risk; use material/process guidance.","Bend Radius strain, springback और cracking risk को प्रभावित करता है।"],
["What is a process parameter?","A controllable setting that influences the process","A customer address","A finished goods label","A random guess",0,"Examples include speed, feed, temperature, pressure and current, depending on process.","Process Parameter जैसे speed, feed, temperature और pressure हो सकते हैं।"]
],
inspection:[
["What does PPM stand for in quality?","Parts Per Million","Process Per Machine","Product Production Method","Parts Per Month",0,"PPM expresses defective parts per one million parts inspected or produced, as defined.","PPM एक million parts के मुकाबले defective parts की संख्या बताता है।"],
["If 20 parts are defective out of 2,000, what is the defect rate?","1%","0.1%","2%","10%",0,"20 ÷ 2,000 × 100 = 1%.","20 ÷ 2,000 × 100 = 1%. "],
["Which tool is suitable for checking a small gap?","Feeler gauge","Vernier height gauge only","Spring balance","Tachometer",0,"A feeler gauge uses thin blades to check clearances or gaps.","Feeler Gauge छोटे gap या clearance को check करता है।"],
["What does AQL mean?","Acceptance Quality Limit","Automatic Quantity Level","Approved Quick Layout","Average Quality Loss",0,"AQL is a sampling scheme parameter used to determine lot acceptance; it is not a guarantee of zero defects.","AQL sampling inspection में lot acceptance criteria का parameter है।"],
["What is calibration?","Comparison with a traceable standard and adjustment if needed","Cleaning a tool only","Painting a gauge","Replacing every instrument monthly",0,"Calibration establishes measurement relationship to standards; adjustment is separate if required.","Calibration measurement को traceable standards से compare करता है; adjustment अलग प्रक्रिया है।"],
["What is measurement uncertainty?","A parameter describing doubt in a measurement result","A guaranteed error-free value","A material grade","A drawing scale",0,"Uncertainty quantifies the dispersion of values reasonably attributable to a measurement.","Measurement Uncertainty result से जुड़ी doubt की मात्रा बताती है।"],
["What should an inspector do if a gauge is past calibration due date?","Follow procedure and remove it from use pending disposition","Use it without checking","Change its label","Ignore the due date",0,"Follow site procedure; quarantine or identify the gauge and arrange calibration or disposition.","Procedure के अनुसार gauge को use से रोककर calibration/disposition कराएँ।"],
["What is a first-off inspection?","Inspection of the first produced part after setup/changeover","Final audit of a supplier","A customer survey","A packaging test",0,"First-off inspection verifies setup and initial output before continuing production.","First-off Inspection setup के बाद पहले part की जाँच है।"],
["A part measures 10.05 mm against 10.00 ±0.02 mm. Is it acceptable?","No, it exceeds the upper limit","Yes, it is exactly nominal","Yes, all readings are acceptable","Cannot compare units",0,"The upper limit is 10.02 mm; 10.05 mm is outside tolerance.","Upper limit 10.02 mm है; 10.05 mm tolerance के बाहर है।"],
["What is traceability?","Ability to track item history, application or location","A surface finish value","A welding current setting","A type of caliper",0,"Traceability links a product or material to its history, records and identifiers.","Traceability से product/material की history और records track होते हैं।"]
],
core:[
["What does APQP stand for?","Advanced Product Quality Planning","Annual Production Quantity Plan","Approved Process Quality Parameter","Automotive Product Quick Purchase",0,"APQP is a structured approach to planning product quality from concept through launch.","APQP product quality planning की structured approach है।"],
["What is the main purpose of PPAP?","Demonstrate that production process can meet requirements","Set employee salary","Approve transport route","Replace all inspections",0,"PPAP provides evidence that the supplier understands requirements and can produce conforming parts.","PPAP process capability और requirement understanding का evidence देता है।"],
["What does FMEA help identify?","Potential failure modes and their effects","Only finished product price","Employee attendance","Supplier bank details",0,"FMEA proactively identifies failures, effects, causes and actions to reduce risk.","FMEA potential failures, effects और causes identify करता है।"],
["What does SPC stand for?","Statistical Process Control","Supplier Product Cost","Standard Production Cycle","System Part Check",0,"SPC uses statistical methods to monitor and understand process variation.","SPC statistical methods से process variation monitor करता है।"],
["What is MSA used to evaluate?","Measurement system performance","Machine colour","Material price","Warehouse capacity",0,"MSA evaluates measurement system characteristics such as repeatability and reproducibility.","MSA measurement system की performance evaluate करता है।"],
["What is a Control Plan?","Document defining controls for process/product characteristics","A holiday calendar","A purchase invoice","A machine brochure",0,"A Control Plan describes what to control, how, when and the reaction plan.","Control Plan बताता है क्या, कैसे और कब control करना है।"],
["What does Cpk consider?","Process centring and spread relative to specification limits","Only average output","Only machine speed","Only inspection sample size",0,"Cpk compares the nearest specification limit to the process mean in standard deviation units.","Cpk process mean और variation को specification limits से compare करता है।"],
["Which is a common core quality tool for process risk analysis?","PFMEA","Invoice register","Dispatch note","Attendance sheet",0,"PFMEA analyses potential failures in a process and prioritizes risk-reduction actions.","PFMEA process failure risks और actions का analysis करता है।"],
["What is the purpose of a process flow diagram?","Show sequence of manufacturing and inspection steps","Show only company hierarchy","Calculate salary","Record customer feedback only",0,"A process flow diagram maps the steps and helps identify risks and controls.","Process Flow Diagram manufacturing और inspection steps दिखाता है।"],
["What is a reaction plan in a Control Plan?","Defined action when a process goes out of control or requirement is not met","A marketing slogan","A tool purchase list","A drawing border",0,"A reaction plan defines containment, escalation and corrective actions when issues occur.","Reaction Plan issue आने पर containment और corrective action बताता है।"]
],
production:[
["What is takt time?","Available production time divided by customer demand","Machine breakdown time only","Total shift duration multiplied by demand","Inspection time per batch",0,"Takt time is available production time divided by customer demand for that period.","Takt Time = Available Production Time ÷ Customer Demand."],
["What does OEE stand for?","Overall Equipment Effectiveness","Operator Efficiency Estimate","Output Engineering Evaluation","Overall Employee Engagement",0,"OEE combines availability, performance and quality.","OEE = Availability × Performance × Quality."],
["What is cycle time?","Time taken to complete one process cycle or unit","Customer demand per month","Time for annual audit","Material shelf life",0,"Cycle time is the actual time required to complete a process cycle or unit.","Cycle Time एक unit या process cycle पूरा करने का actual time है।"],
["What is line balancing intended to do?","Distribute work across stations to meet flow requirements","Increase waiting between stations","Remove all quality checks","Increase inventory intentionally",0,"Line balancing allocates tasks to stations to reduce bottlenecks and uneven workloads.","Line Balancing stations में work distribute करके bottlenecks घटाता है।"],
["If available time is 420 minutes and demand is 210 units, takt time is?","2 minutes/unit","0.5 minutes/unit","10 minutes/unit","21 minutes/unit",0,"420 ÷ 210 = 2 minutes per unit.","420 ÷ 210 = 2 मिनट प्रति unit।"],
["What is a bottleneck?","The step limiting overall process throughput","The fastest workstation","A safety sign","A finished product label",0,"A bottleneck constrains the output of the entire process.","Bottleneck पूरी process की output limit करता है।"],
["What does WIP mean?","Work in Process","Work Inspection Procedure","Weld Improvement Plan","Warehouse Item Price",0,"WIP is inventory that has entered production but is not yet finished.","WIP वह material है जो production में है लेकिन finished नहीं हुआ।"],
["Which practice helps reduce unnecessary movement?","Workplace layout improvement","Increasing batch paperwork","Adding extra handling","Random storage",0,"Improved layout and 5S reduce motion and material handling waste.","बेहतर layout और 5S unnecessary movement घटाते हैं।"],
["What is a production plan based on?","Demand, capacity, material and priorities","Only machine colour","Only employee age","Random selection",0,"A feasible plan considers demand, capacity, materials, constraints and priorities.","Production Plan में demand, capacity, material और priorities देखे जाते हैं।"],
["What does downtime mean?","Time equipment is not operating when required","Time of full production","Time spent measuring a part","Customer lead time always",0,"Downtime is the period equipment is unavailable or not running as planned.","Downtime वह समय है जब equipment required होने पर operate नहीं कर रहा।"]
],
problem:[
["What is the first step in a structured problem-solving activity?","Clearly define the problem","Immediately blame an operator","Change all machines","Close the complaint",0,"A clear problem statement establishes what, where, when and how much.","Problem Statement में what, where, when और how much स्पष्ट करें।"],
["What is the purpose of 5 Why analysis?","Explore underlying causes by repeated questioning","Calculate material density","Measure surface roughness","Approve a purchase order",0,"Asking why iteratively helps move beyond symptoms toward root causes.","बार-बार Why पूछकर root cause तक पहुँचने में मदद मिलती है।"],
["A fishbone diagram is also called?","Cause-and-effect diagram","Gantt chart","Histogram","Control chart",0,"The fishbone diagram organizes possible causes under categories.","Fishbone Diagram संभावित causes को categories में व्यवस्थित करता है।"],
["What does CAPA stand for?","Corrective and Preventive Action","Control and Production Approval","Customer Audit Process Assessment","Cost Analysis Per Article",0,"CAPA addresses existing nonconformities and actions to prevent recurrence or occurrence.","CAPA existing issue और recurrence रोकने के actions पर काम करता है।"],
["What is containment?","Immediate action to protect the customer from suspect product","Permanent solution by itself","A machine purchase","A training certificate",0,"Containment isolates suspect material while investigation and corrective action continue.","Containment suspect material को अलग करके customer को protect करता है।"],
["What is PDCA?","Plan-Do-Check-Act","Prepare-Design-Control-Approve","Process-Document-Confirm-Audit","Plan-Deliver-Cost-Adjust",0,"PDCA is an iterative cycle for improvement and learning.","PDCA continuous improvement का iterative cycle है।"],
["What is an 8D report used for?","Structured team-based problem solving","Daily attendance","Material pricing","Machine lubrication schedule",0,"8D guides team problem solving, containment, root cause and corrective action.","8D team-based problem solving और corrective action के लिए है।"],
["How should a root cause be verified?","Use evidence and test whether removing it prevents recurrence","Choose the easiest explanation","Assume the oldest machine is responsible","Close the issue after a meeting",0,"Evidence and verification demonstrate that the identified cause explains the problem.","Evidence से verify करें कि cause हटाने पर issue दोबारा नहीं आता।"],
["What is a corrective action intended to do?","Eliminate the cause of a detected nonconformity","Only sort current stock","Hide the defect","Increase inspection paperwork only",0,"Corrective action addresses the cause to prevent recurrence.","Corrective Action cause को हटाकर recurrence रोकता है।"],
["Why is effectiveness verification important?","Confirm actions worked and issue did not recur","Confirm report font","Avoid collecting data","Replace customer approval",0,"Effectiveness checks verify the action achieved its intended result over an appropriate period.","Effectiveness Verification से पता चलता है action काम कर रहा है या नहीं।"]
],
supplier:[
["What is the purpose of a supplier audit?","Assess supplier processes against defined requirements","Set supplier's selling price only","Replace incoming inspection in every case","Check only office decoration",0,"Supplier audits evaluate process controls, capability and compliance with requirements.","Supplier Audit supplier process और requirement compliance evaluate करता है।"],
["What does NCR stand for?","Non-Conformance Report","New Cost Request","Normal Control Register","Next Customer Review",0,"An NCR records a product or process nonconformity and its disposition/actions.","NCR product या process की nonconformity record करता है।"],
["What is supplier OTD?","On-Time Delivery","Overall Tool Design","Operator Training Document","Open Technical Drawing",0,"OTD measures deliveries made on or before the agreed date, based on defined rules.","OTD agreed date पर delivery performance मापता है।"],
["What should happen to suspect incoming material?","Identify and segregate it pending disposition","Mix it with accepted stock","Send it to production without review","Remove its traceability label",0,"Segregation prevents unintended use until authorized disposition is made.","Suspect material को disposition तक अलग और identified रखें।"],
["What is a supplier corrective action request?","A formal request to investigate and address a supplier issue","A purchase discount coupon","A transport booking","A drawing format",0,"SCAR requests root-cause analysis, corrective actions and effectiveness evidence.","SCAR supplier से root cause और corrective action माँगता है।"],
["Which is useful for supplier performance evaluation?","Quality, delivery and responsiveness","Logo colour only","Office size only","Distance only",0,"A balanced scorecard may include quality, delivery, cost and responsiveness.","Supplier performance में quality, delivery, cost और responsiveness देख सकते हैं।"],
["What is the purpose of an approved vendor list?","Identify suppliers approved for specified scope","List all rejected parts","Record employee shifts","Track machine breakdowns",0,"An AVL identifies suppliers approved for particular materials or services.","AVL approved suppliers की list है।"],
["What does traceability support during a supplier issue?","Identify affected batches and shipments","Change the material grade","Increase drawing scale","Skip containment",0,"Lot and batch traceability helps define the affected scope for containment.","Lot traceability affected batches identify करने में मदद करती है।"],
["What is a deviation permit?","Authorized temporary approval to depart from a specified requirement","A permanent drawing revision automatically","A supplier invoice","A calibration label",0,"A deviation requires documented authorization, scope and validity before use.","Deviation Permit specified requirement से temporary approved departure है।"],
["What should be checked before approving a new supplier?","Capability, quality system and required compliance","Only lowest quote","Only website design","Only company name",0,"Approval should use risk-based evaluation of capability, process and relevant requirements.","New Supplier approval में capability और relevant requirements verify करें।"]
],
expert:[
["A customer reports repeated dimensional rejection. What should you do first?","Contain affected stock and define the problem with data","Immediately change the drawing","Blame the operator","Ship the stock anyway",0,"Protect the customer first, establish scope and collect evidence before root-cause work.","पहले customer protection के लिए containment करें, फिर data से problem define करें।"],
["A process is producing parts outside specification. What is the safest quality response?","Stop or control the process per procedure and segregate suspect output","Continue until shift ends","Adjust records to pass","Ignore one out of ten defects",0,"Follow the control and escalation plan, contain output and verify restart conditions.","Procedure के अनुसार process control करें और suspect output segregate करें।"],
["A supplier changes raw material without approval. What is the key concern?","Unapproved change and product risk","Faster transport","Better packaging","Lower paperwork",0,"Material changes may affect performance and require formal review and approval.","Material change product performance प्रभावित कर सकता है और approval चाहिए।"],
["An inspection gauge gives inconsistent readings. What should be investigated?","Gauge condition, method, operator and measurement system","Only supplier invoice","Only product colour","Only shift timing",0,"Check calibration status, damage, technique, environment and MSA as appropriate.","Gauge, method, operator और measurement system जाँचें।"],
["Production output is high but customer complaints rise. What is likely missing?","Balanced control of quality and delivery","More output targets only","Less inspection records","Faster dispatch regardless of defects",0,"Output alone is not success; quality, safety and delivery must be balanced.","सिर्फ output पर्याप्त नहीं; quality, safety और delivery भी जरूरी हैं।"],
["A drawing revision changes a critical dimension. What should be verified?","Revision implementation, stock impact and process capability","Only drawing border","Only supplier address","Only packing quantity",0,"Control the revision, assess WIP/stock, communicate and validate the updated process.","Revision लागू करें, stock impact देखें और updated process validate करें।"],
["A machine is frequently stopping. Which data is most useful?","Downtime reason, frequency and duration","Operator shoe size","Product colour","Office attendance",0,"Categorized downtime data helps prioritize causes and improvement actions.","Downtime reason, frequency और duration से causes prioritize होते हैं।"],
["A defect appears only after painting. What is a good investigation approach?","Map process stages and compare pre/post-paint condition","Assume raw material is bad","Skip paint inspection","Change all suppliers",0,"Compare evidence at each stage and examine handling, preparation, coating and curing.","हर process stage पर evidence compare करें, खासकर preparation और coating।"],
["A corrective action is implemented but the defect returns. What next?","Reopen analysis and verify root cause and action effectiveness","Close the issue again","Increase report length","Stop recording defects",0,"Recurrence suggests the cause or action may not have been adequately verified.","Issue दोबारा आया है तो root cause और action effectiveness फिर verify करें।"],
["Which decision best reflects a quality engineer's role?","Use evidence, standards and risk to make a controlled decision","Approve by intuition only","Prioritize speed over safety","Hide nonconforming results",0,"Professional decisions should be evidence-based and follow applicable requirements.","Quality decision evidence, standards और risk पर आधारित होना चाहिए।"]
]
};
const state=JSON.parse(localStorage.getItem("em_progress")||'{"xp":0,"played":0,"correct":0,"best":0,"moduleDone":{}}');
state.profile=state.profile||"";state.history=state.history||[];
let lang="en",currentModule=null,questions=[],index=0,score=0,selected=null,answered=false,seconds=60,tick=null,lastXP=0;
const $=id=>document.getElementById(id);
function save(){localStorage.setItem("em_progress",JSON.stringify(state));}
function t(en,hi){return lang==="en"?en:hi}
function moduleName(m){return lang==="en"?m.en:m.hi}
function rankInfo(){let tiers=[["Beginner Engineer","शुरुआती इंजीनियर",0,500],["Junior Engineer","जूनियर इंजीनियर",500,1000],["Quality Engineer","क्वालिटी इंजीनियर",1000,2500],["Senior Engineer","सीनियर इंजीनियर",2500,5000],["Engineering Expert","इंजीनियरिंग एक्सपर्ट",5000,10000],["Engineering Master","इंजीनियरिंग मास्टर",10000,Infinity]];let i=tiers.findIndex(x=>state.xp>=x[2]&&state.xp<x[3]);return {tier:tiers[i],next:tiers[Math.min(i+1,5)],i};}
function renderHome(){
 $("xp").textContent=state.xp;$("played").textContent=state.played;$("accuracy").textContent=(state.played?Math.round(state.correct/state.played*100):0)+"%";let r=rankInfo();$("rank").textContent=lang==="en"?r.tier[0]:r.tier[1];let start=r.tier[2],end=r.tier[3]===Infinity?state.xp+1:r.tier[3];$("rankBar").style.width=(r.tier[3]===Infinity?100:Math.min(100,(state.xp-start)/(end-start)*100))+"%";$("rankXP").textContent=state.xp+" / "+(r.tier[3]===Infinity?"MAX":r.tier[3])+" XP";$("nextRank").textContent=t("Next: ","अगला: ")+(lang==="en"?r.next[0]:r.next[1]);$("bestScore").textContent=t("Best quiz score: ","सर्वश्रेष्ठ क्विज़ स्कोर: ")+state.best+"/10";
 $("moduleGrid").innerHTML=modules.map(m=>`<button class="module" onclick="startQuiz('${m.id}')"><span class="count">${(state.moduleDone[m.id]||0)} ${t("played","बार खेले")}</span><span class="ico">${m.icon}</span><strong>${moduleName(m)}</strong><small>${t(m.desc,m.hdesc)}</small><div class="progress"><i style="width:${Math.min(100,(state.moduleDone[m.id]||0)*10)}%"></i></div></button>`).join("");
 $("heroTitle").textContent=t("Become an Engineering Master.","इंजीनियरिंग मास्टर बनें।");$("heroDesc").textContent=t("Build practical engineering knowledge through quick quizzes, real-world questions and factory challenges. Choose a module and start learning.","Quick Quiz, वास्तविक सवालों और Factory Challenges से practical engineering knowledge बढ़ाएँ। कोई module चुनें और सीखना शुरू करें।");$("heroEyebrow").textContent=t("LEARN • PLAY • PRACTICE • ACHIEVE","सीखें • खेलें • अभ्यास करें • आगे बढ़ें");
 $("moduleTitle").textContent=t("Choose Your Engineering Module","अपना Engineering Module चुनें");$("moduleSub").textContent=t("10 learning paths • Start with any module","10 learning paths • किसी भी module से शुरू करें");$("rankTitle").textContent=t("Your Rank","आपकी रैंक");$("howTitle").textContent=t("How to Play","कैसे खेलें");$("howText").textContent=t("Select a module, answer 10 questions and read the explanation after every answer.","एक module चुनें, 10 सवालों के जवाब दें और हर जवाब के बाद explanation पढ़ें।");$("learningNote").textContent=t("Knowledge first: explanations are included with every question.","पहले सीखें: हर सवाल के साथ explanation दी गई है।");$("certTitle").textContent=t("Achievement","उपलब्धि");$("certText").textContent=t("Complete quizzes to earn XP and unlock your next rank.","Quiz पूरा करके XP कमाएँ और अगली rank unlock करें।");$("xpLabel").textContent="TOTAL XP";$("playedLabel").textContent=t("QUESTIONS PLAYED","खेले गए सवाल");$("accuracyLabel").textContent=t("ACCURACY","सटीकता");$("resetBtn").textContent=t("Reset Progress","प्रोग्रेस रीसेट");
}
function show(id){["home","quiz","result"].forEach(s=>$(s).classList.toggle("active",s===id));}
function startQuiz(id){currentModule=modules.find(m=>m.id===id);questions=[...bank[id]].sort(()=>Math.random()-.5);index=0;score=0;lastXP=0;show("quiz");$("quizName").textContent=moduleName(currentModule);$("quizModule").textContent=t("ENGINEERING CHALLENGE","इंजीनियरिंग चैलेंज");renderQuestion();}
function renderQuestion(){selected=null;answered=false;seconds=60;clearInterval(tick);$("feedback").classList.add("hidden");$("nextBtn").disabled=true;$("nextBtn").textContent=index===9?t("Finish Quiz ✓","क्विज़ पूरा करें ✓"):t("Next Question →","अगला सवाल →");let q=questions[index];$("qCount").textContent=t("Question ","सवाल ")+(index+1)+"/10";$("question").textContent=lang==="en"?q[0]:q[0]+"\n\n"+q[7];$("options").innerHTML=q.slice(1,5).map((v,i)=>`<button class="option" onclick="choose(${i})"><b>${String.fromCharCode(65+i)}.</b> ${v}</button>`).join("");$("quizProgress").style.width=(index*10)+"%";$("timer").textContent="⏱ 60s";tick=setInterval(()=>{if(answered)return;seconds--;$("timer").textContent="⏱ "+seconds+"s";if(seconds<=0){choose(-1);}},1000);}
function choose(i){if(answered)return;answered=true;clearInterval(tick);selected=i;let q=questions[index],correct=i===q[5];if(correct)score++;state.played++;if(correct)state.correct++;let opts=[...$("options").children];opts.forEach((b,n)=>{b.disabled=true;if(n===q[5])b.classList.add("correct");if(n===i&&!correct)b.classList.add("wrong");});let fb=$("feedback");fb.classList.remove("hidden");fb.classList.toggle("good",correct);fb.classList.toggle("bad",!correct);fb.innerHTML=`<strong>${correct?t("Correct! +10 XP","सही जवाब! +10 XP"):t("Not quite. Correct answer: ","सही जवाब: ")+q[q[5]+1]}</strong><p style="margin:6px 0 0">${lang==="en"?q[6]:q[8]}</p>`;if(correct){state.xp+=10;lastXP+=10;}save();$("xp").textContent=state.xp;$("nextBtn").disabled=false;$("quizProgress").style.width=((index+1)*10)+"%";}
function nextQuestion(){if(!answered)return;if(index<9){index++;renderQuestion();}else finishQuiz();}
function finishQuiz(){clearInterval(tick);let bonus=score===10?50:score>=8?20:0;state.xp+=bonus;lastXP+=bonus;state.best=Math.max(state.best,score);state.moduleDone[currentModule.id]=(state.moduleDone[currentModule.id]||0)+1;save();let r=rankInfo();$("resultEmoji").textContent=score>=8?"🏆":score>=5?"🎯":"📘";$("resultTitle").textContent=score>=8?t("Excellent work!","शानदार प्रदर्शन!"):score>=5?t("Good effort! Keep learning.","अच्छी कोशिश! सीखते रहें।"):t("Practice makes progress.","अभ्यास से सुधार होगा।");$("resultText").textContent=t("You completed "+currentModule.en+". Review explanations and try again to improve your score.","आपने "+currentModule.hi+" पूरा किया। बेहतर score के लिए दोबारा अभ्यास करें।");$("resultScore").textContent=score+"/10";$("resultXP").textContent="+"+lastXP;$("resultAccuracy").textContent=(score*10)+"%";$("resultRank").textContent=lang==="en"?r.tier[0]:r.tier[1];$("resultEyebrow").textContent=t("CHALLENGE COMPLETED","चैलेंज पूरा हुआ");$("scoreLabel").textContent=t("CORRECT","सही जवाब");$("homeBtn").textContent=t("All Modules","सभी Modules");$("replayBtn").textContent=t("Play Again","दोबारा खेलें");show("result");}
function replay(){startQuiz(currentModule.id)}
function goHome(){clearInterval(tick);renderHome();show("home")}
function toggleLang(){lang=lang==="en"?"hi":"en";$("langBtn").textContent=lang==="en"?"हिंदी":"English";renderHome();if($("quiz").classList.contains("active")&&currentModule){$("quizName").textContent=moduleName(currentModule);renderQuestion();}if($("result").classList.contains("active")){$("resultRank").textContent=lang==="en"?rankInfo().tier[0]:rankInfo().tier[1];}}
function resetProgress(){if(confirm(t("Reset all saved game progress?","सारी saved game progress रीसेट करें?"))){localStorage.removeItem("em_progress");location.reload();}}

function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function saveProfile(){
 const n=$("playerName").value.trim();
 if(!n){$("profileStatus").textContent="Please enter your name first.";return;}
 state.profile=n;save();$("profileStatus").textContent="Profile saved: "+n;renderLeaderboard();
}
function renderLeaderboard(){
 const el=$("leaderboard");if(!el)return;
 if($("playerName"))$("playerName").value=state.profile||"";
 const rows=[...(state.history||[])].sort((a,b)=>b.score-a.score||b.xp-a.xp);
 el.innerHTML=rows.length?rows.slice(0,5).map((r,i)=>`<div class="row between" style="padding:7px 0;border-bottom:1px solid var(--line)"><span>${i+1}. ${escapeHtml(r.name)}</span><b>${r.score}/10</b></div>`).join(""):"Complete a quiz to create your local score history.";
}
function addCustomQuestion(){
 const id=$("adminModule").value,q=$("adminQuestion").value.trim();
 const opts=[$("adminA").value.trim(),$("adminB").value.trim(),$("adminC").value.trim(),$("adminD").value.trim()];
 const ex=$("adminExplanation").value.trim();
 if(!q||opts.some(x=>!x)||!ex){$("adminStatus").textContent="Fill the question, all options and explanation.";return;}
 const custom=JSON.parse(localStorage.getItem("em_custom_questions")||"{}");
 custom[id]=custom[id]||[];custom[id].push([q,...opts,Number($("adminCorrect").value),ex,ex]);
 localStorage.setItem("em_custom_questions",JSON.stringify(custom));
 $("adminStatus").textContent="Question added successfully.";
 ["adminQuestion","adminA","adminB","adminC","adminD","adminExplanation"].forEach(x=>$(x).value="");
}
function printCertificate(){
 let _h="";const w={document:{write:function(s){_h+=s},close:function(){emShowCert(_h)}}};
 const demo=window.EM_DEMO===true;const name=demo?"Your Name":(state.profile||"Student / Engineer"), mod=demo?"Sample Module":(currentModule?currentModule.en:"Engineering Master"); const certId="EM-"+Date.now().toString(36).toUpperCase()+"-"+Math.random().toString(36).slice(2,7).toUpperCase();
 w.document.write(`<!doctype html><html><head><title>Engineering Master Certificate</title><style>body{font-family:Georgia,serif;background:#f3f5f8;padding:25px}.sheet{background:white;color:#14233b;max-width:850px;margin:20px auto;padding:55px;border:12px double #b68a35;text-align:center}h1{font-size:38px;color:#173c70}.name{font-size:30px;font-weight:bold;border-bottom:1px solid #888;display:inline-block;padding:10px 35px}.muted{color:#475569}</style></head><body><div class="sheet"><img src="${EM_LOGO}" alt="Padhopadao India logo" style="height:74px"><p class="muted">PADHOPADAO INDIA PRESENTS</p><h1>ENGINEERING MASTER</h1><h2>CERTIFICATE OF ACHIEVEMENT</h2><p>This certificate is presented to</p><div class="name">${escapeHtml(name)}</div><p>for completing the ${escapeHtml(mod)} challenge</p>${demo?"<h2>Score: 10/10 | XP earned: +150</h2><p style=\"color:#b00020;font-weight:bold\">SAMPLE CERTIFICATE – DEMO ONLY</p>":"<h2>Score: "+score+"/10 | XP earned: +"+lastXP+"</h2>"}<p class="muted">Date: ${new Date().toLocaleDateString()} • Certificate ID: ${certId}</p><p class="muted">Learning achievement only; not an accredited professional qualification.</p><p class="muted" style="font-size:12px">© 2026–2027 Padhopadao India. All Rights Reserved. Engineering Master™ · Founded by Ajay Yadav · www.padhopadaoindia.com</p></div></body></html>`);
 w.document.close();
}


function factoryDecision(choice){
 const fb=$("simFeedback");
 document.querySelectorAll(".machine").forEach(m=>m.classList.remove("active","alert"));
 if(choice==="sort"){
  $("machine3").classList.add("active");
  fb.innerHTML="<b>Correct decision! +50 XP</b><br>Place the batch on hold, identify and segregate the 8 suspect parts, then inspect the affected lot and investigate the process. Do not release until disposition is authorized.";
  if(!state.factoryMissionDone){state.xp+=50;state.factoryMissionDone=true;save();renderHome();}
 }else if(choice==="accept"){
  $("machine3").classList.add("alert");
  fb.innerHTML="<b>Incorrect decision.</b><br>Out-of-tolerance parts must not be accepted without an authorized concession. Contain the suspect lot and follow the control plan.";
 }else{
  $("machine2").classList.add("alert");
  fb.innerHTML="<b>Not the best first action.</b><br>Do not reject the whole batch before confirming scope and disposition. First contain and segregate suspect parts, then inspect and decide.";
 }
}
function resetFactory(){
 $("simFeedback").textContent="Choose the safest quality decision to complete the mission.";
 document.querySelectorAll(".machine").forEach(m=>m.classList.remove("active","alert"));
}
function exportQuestionBank(){
 const data=localStorage.getItem("em_custom_questions")||"{}";
 const blob=new Blob([data],{type:"application/json"});
 const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download="engineering-master-custom-questions.json";a.click();URL.revokeObjectURL(url);
}
function importQuestionBank(ev){
 const file=ev.target.files&&ev.target.files[0];if(!file)return;
 const reader=new FileReader();
 reader.onload=()=>{
  try{
   const data=JSON.parse(reader.result);
   if(!data||typeof data!=="object"||Array.isArray(data))throw new Error("Invalid format");
   const valid={};
   modules.forEach(m=>{if(Array.isArray(data[m.id]))valid[m.id]=data[m.id].filter(q=>Array.isArray(q)&&q.length>=9&&typeof q[0]==="string"&&q.slice(1,5).every(x=>typeof x==="string")&&Number.isInteger(q[5])&&q[5]>=0&&q[5]<=3);});
   localStorage.setItem("em_custom_questions",JSON.stringify(valid));
   $("adminStatus").textContent="Question bank imported successfully.";
  }catch(e){$("adminStatus").textContent="Could not import: invalid JSON/question format.";}
 };
 reader.readAsText(file);ev.target.value="";
}


function inspectStation(key){
 const data={
 cut:["Laser Cutting","Checks: material grade and thickness, program revision, edge quality, burrs and dimensional accuracy. Confirm first-off approval after setup."],
 bend:["Sheet Metal Bending","Checks: bend angle, inside radius, flange length, springback and surface damage. Verify tooling and approved drawing revision."],
 qc:["Quality Inspection","Checks: calibrated instruments, sampling plan, critical dimensions, traceability and documented acceptance criteria."],
 pack:["Packing & Dispatch","Checks: approved packing standard, part protection, quantity, identification labels and batch traceability."]
 }[key];
 document.querySelectorAll(".iso-machine").forEach(x=>x.classList.remove("active"));
 const map={cut:".m1",bend:".m2",qc:".m3",pack:".m4"};
 document.querySelector(map[key]).classList.add("active");
 $("stationTitle").textContent=data[0];$("stationDetail").textContent=data[1];
}
function scenarioAnswer(scenario,choice){
 const correct=[1,0,2][scenario], names=["Incoming Quality","Process Defect","Measurement"];
 const key="em_scenario_"+scenario;
 if(localStorage.getItem(key)==="done"){
  $("scenarioFeedback").textContent="You have already completed this scenario on this browser. Export progress to keep your record.";
  return;
 }
 if(choice===correct){
  state.xp=(state.xp||0)+30;localStorage.setItem(key,"done");save();renderHome();
  $("scenarioFeedback").innerHTML="<b>Correct decision! +30 XP</b><br>"+[
   "Hold and identify the material, verify certificate traceability and resolve the mismatch through the approved purchasing/quality process before release.",
   "Contain suspect output, identify the affected scope and investigate welding parameters, consumables, preparation and process controls.",
   "Follow the site's calibration procedure, identify/quarantine the overdue gauge and arrange authorized calibration or disposition."
  ][scenario];
 }else{
  $("scenarioFeedback").innerHTML="<b>Not the safest choice.</b><br>"+[
   "Material identity and specification mismatch must be resolved before use. Do not make an unauthorized PO change.",
   "Painting over a weld defect or shipping suspect output does not control the risk. Contain and investigate.",
   "A reading that appears acceptable does not make an overdue instrument valid. Follow the calibration procedure."
  ][scenario];
 }
}
function exportProgress(){
 const payload={format:"EngineeringMasterProgressV1",exportedAt:new Date().toISOString(),progress:state,customQuestions:JSON.parse(localStorage.getItem("em_custom_questions")||"{}"),scenarios:[0,1,2].map(i=>localStorage.getItem("em_scenario_"+i)==="done")};
 const blob=new Blob([JSON.stringify(payload,null,2)],{type:"application/json"});const url=URL.createObjectURL(blob);
 const a=document.createElement("a");a.href=url;a.download="engineering-master-progress-backup.json";a.click();URL.revokeObjectURL(url);
 $("backupStatus").textContent="Progress backup exported.";
}
function importProgress(ev){
 const file=ev.target.files&&ev.target.files[0];if(!file)return;
 const reader=new FileReader();
 reader.onload=()=>{
  try{
   const payload=JSON.parse(reader.result);
   if(payload.format!=="EngineeringMasterProgressV1"||!payload.progress||typeof payload.progress!=="object")throw new Error("Invalid backup");
   const p=payload.progress;
   if(!Number.isFinite(p.xp)||!Number.isFinite(p.played)||!Number.isFinite(p.correct)||p.xp<0||p.played<0||p.correct<0||p.correct>p.played)throw new Error("Invalid values");
   localStorage.setItem("em_progress",JSON.stringify(p));
   if(payload.customQuestions&&typeof payload.customQuestions==="object")localStorage.setItem("em_custom_questions",JSON.stringify(payload.customQuestions));
   if(Array.isArray(payload.scenarios))payload.scenarios.forEach((done,i)=>{if(i<3&&done)localStorage.setItem("em_scenario_"+i,"done");});
   $("backupStatus").textContent="Backup imported. Reloading…";setTimeout(()=>location.reload(),500);
  }catch(e){$("backupStatus").textContent="Import failed: invalid backup file.";}
 };
 reader.readAsText(file);ev.target.value="";
}

const adminSelect=$("adminModule");
modules.forEach(m=>{const o=document.createElement("option");o.value=m.id;o.textContent=m.en;adminSelect.appendChild(o);});
const baseStartQuiz=startQuiz;
startQuiz=function(id){
 const custom=JSON.parse(localStorage.getItem("em_custom_questions")||"{}");
 const original=[...bank[id]];
 bank[id]=original.concat(custom[id]||[]);
 baseStartQuiz(id);
 bank[id]=original;
};
const baseFinishQuiz=finishQuiz;
finishQuiz=function(){
 baseFinishQuiz();
 state.history=state.history||[];
 state.history.push({name:state.profile||"Guest Player",score:score,xp:state.xp});
 state.history=state.history.slice(-30);save();renderLeaderboard();
};
renderHome();

function emShowCert(h){var o=document.getElementById('certOv');if(o)o.remove();o=document.createElement('div');o.id='certOv';o.setAttribute('role','dialog');o.setAttribute('aria-label','Certificate');o.style.cssText='position:fixed;inset:0;z-index:200;background:#000c;display:flex;flex-direction:column;padding:10px;gap:8px';
o.innerHTML='<div style="display:flex;gap:8px;justify-content:flex-end"><button class="btn primary" id="certPrint">🖨 Print / Save PDF</button><button class="btn" id="certClose">✕ Close</button></div><iframe id="certFrame" title="Certificate" style="flex:1;width:100%;border:0;border-radius:12px;background:#fff"></iframe>';
document.body.appendChild(o);document.getElementById('certFrame').srcdoc=h;
document.getElementById('certClose').onclick=function(){o.remove();window.EM_DEMO=false};
document.getElementById('certPrint').onclick=function(){var f=document.getElementById('certFrame');try{f.contentWindow.focus();f.contentWindow.print()}catch(e){window.print()}};}
function demoCertificate(){window.EM_DEMO=true;printCertificate()}

/* ===== site integration: bilingual landing + legal anchors ===== */
function applyLandingLang(){document.querySelectorAll('[data-hi]').forEach(function(e){e.textContent=lang==="en"?e.getAttribute('data-en'):e.getAttribute('data-hi')});var b=$("langNav");if(b)b.textContent=lang==="en"?"हिंदी":"English";document.documentElement.lang=lang==="en"?"en":"hi"}
(function(){var _tl=toggleLang;toggleLang=function(){_tl();applyLandingLang()}})();
function openLegal(){var h=(location.hash||'').slice(1),d=document.getElementById(h);if(d&&d.tagName==='DETAILS'){d.open=true;setTimeout(function(){d.scrollIntoView({behavior:'smooth',block:'start'})},30)}}
window.addEventListener('hashchange',openLegal);
applyLandingLang();openLegal();

/* ===== Certificate: same design as the main site (name entry, seal, signature) ===== */
function emCertGrade(p){return p>=90?'Distinction':p>=75?'Merit':'Pass'}
function emMakeCert(name,mod,sc,n,xp,demo){
 var W=1754,H=1240,c=document.createElement('canvas');c.width=W;c.height=H;var x=c.getContext('2d');
 var NAVY='#0f1b2d',GOLD='#b8892b',GOLD2='#e2c36b',GREEN='#2f8a1f',INK='#26364d',cx=W/2;
 var d=new Date(),pct=n?Math.round(sc/n*100):0,ds=d.toLocaleDateString('en-GB',{day:'2-digit',month:'long',year:'numeric'});
 var ymd=d.getFullYear()+('0'+(d.getMonth()+1)).slice(-2)+('0'+d.getDate()).slice(-2);
 var id='PPI-EM-'+ymd+'-'+Math.random().toString(36).slice(2,8).toUpperCase();
 function ls(v){try{x.letterSpacing=v+'px'}catch(e){}}
 function t(s,px,y,f,col,al,sp){x.font=f;x.fillStyle=col;x.textAlign=al||'center';ls(sp||0);x.fillText(s,px,y);ls(0)}
 x.fillStyle='#fffdf8';x.fillRect(0,0,W,H);
 x.save();x.translate(W/2,H/2+20);x.strokeStyle='rgba(184,137,43,.07)';x.lineWidth=2;for(var r=120;r<760;r+=26){x.beginPath();x.arc(0,0,r,0,Math.PI*2);x.stroke()}x.restore();
 x.strokeStyle=NAVY;x.lineWidth=14;x.strokeRect(34,34,W-68,H-68);x.strokeStyle=GOLD;x.lineWidth=4;x.strokeRect(58,58,W-116,H-116);x.strokeStyle=NAVY;x.lineWidth=1.5;x.strokeRect(70,70,W-140,H-140);
 [[58,58],[W-58,58],[58,H-58],[W-58,H-58]].forEach(function(p){x.fillStyle=GOLD;x.save();x.translate(p[0],p[1]);x.rotate(Math.PI/4);x.fillRect(-14,-14,28,28);x.restore();x.fillStyle=NAVY;x.beginPath();x.arc(p[0],p[1],5,0,7);x.fill()});
 var lg=emImgs.logo,sg=emImgs.sig,ly=200;
 x.save();x.beginPath();x.arc(cx,ly,78,0,Math.PI*2);x.closePath();x.fillStyle='#fff';x.fill();x.clip();try{if(lg.naturalWidth)x.drawImage(lg,cx-78,ly-78,156,156)}catch(e){}x.restore();
 x.strokeStyle=GOLD;x.lineWidth=6;x.beginPath();x.arc(cx,ly,82,0,Math.PI*2);x.stroke();
 t('PADHOPADAO INDIA',cx,342,'700 30px Inter,Arial,sans-serif',NAVY,'center',9);
 t('ENGINEERING MASTER™  ·  LEARN, PLAY, ACHIEVE',cx,382,'600 20px Inter,Arial,sans-serif',GREEN,'center',5);
 t('Certificate of Achievement',cx,500,'700 98px Georgia,"Times New Roman",serif',NAVY);
 x.strokeStyle=GOLD;x.lineWidth=3;x.beginPath();x.moveTo(cx-300,538);x.lineTo(cx-18,538);x.moveTo(cx+18,538);x.lineTo(cx+300,538);x.stroke();
 x.fillStyle=GOLD;x.save();x.translate(cx,538);x.rotate(Math.PI/4);x.fillRect(-8,-8,16,16);x.restore();
 t('THIS CERTIFICATE IS PROUDLY PRESENTED TO',cx,610,'600 24px Inter,Arial,sans-serif',INK,'center',6);
 var fs=124;do{x.font='italic 700 '+fs+'px Georgia,"Times New Roman",serif';fs-=4}while(x.measureText(name).width>1180&&fs>48);
 t(name,cx,740,x.font,GOLD,'center');var nw=Math.min(x.measureText(name).width+120,1300);
 x.strokeStyle=NAVY;x.lineWidth=2;x.beginPath();x.moveTo(cx-nw/2,772);x.lineTo(cx+nw/2,772);x.stroke();
 t('for completing the Engineering Master challenge',cx,842,'400 33px Georgia,"Times New Roman",serif',INK);
 t(mod,cx,906,'700 40px Inter,Arial,sans-serif',NAVY);
 t('Score  '+sc+' / '+n+'   ·   '+pct+'%   ·   XP earned +'+xp,cx,968,'600 30px Inter,Arial,sans-serif',GREEN,'center',1);
 var fy=1076;
 t(ds,300,fy,'600 28px Inter,Arial,sans-serif',NAVY);x.strokeStyle=NAVY;x.lineWidth=2;x.beginPath();x.moveTo(170,fy+14);x.lineTo(430,fy+14);x.stroke();
 t('DATE OF ISSUE',300,fy+44,'600 17px Inter,Arial,sans-serif',INK,'center',4);
 x.save();x.translate(cx,fy-16);x.scale(.8,.8);x.fillStyle=GOLD2;x.beginPath();for(var k=0;k<48;k++){var a=k/48*Math.PI*2,r2=k%2?66:75;x.lineTo(Math.cos(a)*r2,Math.sin(a)*r2)}x.closePath();x.fill();
 x.fillStyle=GOLD;x.beginPath();x.arc(0,0,60,0,7);x.fill();x.save();x.beginPath();x.arc(0,0,54,0,7);x.clip();x.fillStyle='#0b0b0b';x.fillRect(-54,-54,108,108);try{if(lg.naturalWidth)x.drawImage(lg,-54,-54,108,108)}catch(e){}x.restore();x.restore();
 if(sg.naturalWidth){var sh=104,sw=sh*sg.naturalWidth/sg.naturalHeight;x.drawImage(sg,W-300-sw/2,fy+8-sh,sw,sh)}else t('Ajay Yadav',W-300,fy-4,'italic 400 62px "Brush Script MT","Segoe Script",cursive',NAVY);
 x.strokeStyle=NAVY;x.lineWidth=2;x.beginPath();x.moveTo(W-460,fy+14);x.lineTo(W-140,fy+14);x.stroke();
 t('AJAY YADAV',W-300,fy+42,'700 19px Inter,Arial,sans-serif',NAVY,'center',3);
 t('Founder, Padhopadao India',W-300,fy+68,'400 16px Inter,Arial,sans-serif',INK);
 t('Certificate ID: '+id,cx,H-118,'600 18px Inter,Arial,sans-serif',INK,'center',2);
 t('© 2026–2027 Padhopadao India. All Rights Reserved. Engineering Master™ · www.padhopadaoindia.com · Learning achievement only, not an accredited qualification.',cx,H-92,'400 14px Inter,Arial,sans-serif',INK);
 var gr=emCertGrade(pct),GC=gr==='Distinction'?['#b8892b','#e2c36b']:gr==='Merit'?['#6b7785','#c9d1da']:['#2f8a1f','#8ccf7c'],ry=898;
 x.save();x.translate(236,ry);x.lineWidth=14;x.strokeStyle='#e8e2d2';x.beginPath();x.arc(0,0,58,0,Math.PI*2);x.stroke();x.strokeStyle=GC[0];x.lineCap='round';x.beginPath();x.arc(0,0,58,-Math.PI/2,-Math.PI/2+Math.PI*2*Math.max(.02,Math.min(1,pct/100)));x.stroke();
 t(pct+'%',0,12,'800 34px Inter,Arial,sans-serif',NAVY);t('SCORE',0,38,'600 11px Inter,Arial,sans-serif',INK,'center',3);x.restore();
 x.save();x.translate(W-236,ry);x.fillStyle=GC[1];x.beginPath();for(var q=0;q<24;q++){var aa=q/24*Math.PI*2,rr=q%2?58:66;x.lineTo(Math.cos(aa)*rr,Math.sin(aa)*rr)}x.closePath();x.fill();
 x.fillStyle=GC[0];x.beginPath();x.arc(0,0,50,0,7);x.fill();x.strokeStyle='#fff';x.lineWidth=2;x.beginPath();x.arc(0,0,44,0,7);x.stroke();
 x.fillStyle='#fff';x.beginPath();for(var q2=0;q2<10;q2++){var a2=-Math.PI/2+q2*Math.PI/5,r3=q2%2?9:20;x.lineTo(Math.cos(a2)*r3,-10+Math.sin(a2)*r3)}x.closePath();x.fill();
 t(gr.toUpperCase(),0,33,'800 11px Inter,Arial,sans-serif','#fff','center',0);x.restore();
 if(demo){x.save();x.translate(cx,H/2+30);x.rotate(-.35);t('SAMPLE',0,0,'800 220px Inter,Arial,sans-serif','rgba(207,47,53,.10)');x.restore()}
 return {url:c.toDataURL('image/png'),id:id}
}
var emImgs={logo:new Image(),sig:new Image()};emImgs.logo.src='logo.png';emImgs.sig.src='signature.png';
function emOv(html){var o=document.getElementById('certOv');if(o)o.remove();o=document.createElement('div');o.id='certOv';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');
 o.style.cssText='position:fixed;inset:0;z-index:200;background:#0b1b2ecc;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;padding:12px;gap:10px;overflow:auto';
 o.innerHTML=html;document.body.appendChild(o);return o}
function emCloseCert(){var o=document.getElementById('certOv');if(o)o.remove();window.EM_DEMO=false}
function emCertShow(name,mod,sc,n,xp,demo){
 var go=function(){var c=emMakeCert(name,mod,sc,n,xp,demo);
  var o=emOv('<div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center"><a class="btn primary" style="text-decoration:none;color:#fff" id="certDl" download="Padhopadao_India_Engineering_Master_'+c.id+'.png" href="'+c.url+'">⬇ Download image</a><button class="btn" id="certPrint">🖨 Print / Save PDF</button><button class="btn" id="certClose">✕ Close</button></div><img alt="Engineering Master Certificate of Achievement" src="'+c.url+'" style="width:100%;max-width:900px;height:auto;border-radius:10px;background:#fff;box-shadow:0 10px 40px #0008">');
  document.getElementById('certClose').onclick=emCloseCert;
  document.getElementById('certPrint').onclick=function(){var f=document.createElement('iframe');f.style.cssText='position:fixed;width:0;height:0;border:0;right:0;bottom:0';document.body.appendChild(f);var w=f.contentWindow;w.document.open();w.document.write('<!doctype html><html><head><title>Certificate</title><style>@page{size:A4 landscape;margin:0}html,body{margin:0}img{width:100vw;height:auto;display:block}</style></head><body><img src="'+c.url+'"></body></html>');w.document.close();var im=w.document.querySelector('img');var pr=function(){try{w.focus();w.print()}catch(e){window.print()}setTimeout(function(){f.remove()},2000)};if(im.complete)pr();else im.onload=pr};};
 if(emImgs.logo.complete&&emImgs.sig.complete)go();else{var k=0,d=function(){if(++k>=2)go()};[emImgs.logo,emImgs.sig].forEach(function(i){if(i.complete)d();else{i.onload=d;i.onerror=d}})}
}
function printCertificate(){
 var demo=window.EM_DEMO===true;
 var o=emOv('<div style="background:#fff;color:#0b1b2e;border-radius:16px;padding:20px;max-width:420px;width:100%;margin-top:8vh;box-shadow:0 10px 40px #0008"><h3 style="margin:0 0 6px;font-size:20px">'+(demo?'Demo certificate':'Your certificate')+'</h3><p style="margin:0 0 12px;color:#56637a;font-size:14px">'+t('Write the name to print on the certificate.','सर्टिफ़िकेट पर छपने वाला नाम लिखिए।')+'</p><input id="certName" maxlength="40" autocomplete="name" placeholder="'+t('Your full name','आपका पूरा नाम')+'" style="width:100%;padding:13px;border-radius:10px;font-size:17px;box-sizing:border-box"><div style="display:flex;gap:8px;margin-top:14px"><button class="btn primary" id="certGo" style="flex:1">'+t('Make certificate','सर्टिफ़िकेट बनाइए')+'</button><button class="btn" id="certX">'+t('Cancel','रद्द')+'</button></div></div>');
 var inp=document.getElementById('certName');inp.value=demo?'':(state.profile||'');setTimeout(function(){inp.focus()},50);
 document.getElementById('certX').onclick=emCloseCert;
 var run=function(){var nm=inp.value.trim();if(!nm){inp.style.border='2px solid #cf2f35';inp.focus();return}
  if(!demo){state.profile=nm;save()}
  var sc=demo?10:score,xp=demo?150:lastXP,mod=demo?'Sample Module':(currentModule?currentModule.en:'Engineering Master');
  emCertShow(nm,mod,sc,10,xp,demo)};
 document.getElementById('certGo').onclick=run;inp.onkeydown=function(e){if(e.key==='Enter')run()};
}
function demoCertificate(){window.EM_DEMO=true;printCertificate()}
