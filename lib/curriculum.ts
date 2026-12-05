const topics=[
["The Language of Cinema","Film grammar and visual language","Shot sizes and framing","Camera angles and perspective","Composition and visual hierarchy","Visual metaphors and symbolism"],
["Cinematography","Camera and sensor technology","Exposure and dynamic range","ISO, shutter and aperture","Frame rates and codecs","Cinematography fundamentals"],
["Lenses and Optics","Focal lengths and field of view","Prime vs zoom lenses","Anamorphic vs spherical","Lens compression and distortion","Filters, bokeh and depth of field"],
["Camera Shots and Coverage","Extreme wide to extreme close-up","POV and over-the-shoulder","Master shots and reverse shots","Insert and reaction shots","Dialogue coverage"],
["Camera Movement","Pan, tilt and static shots","Dolly, truck and pedestal","Crane, jib and orbit","Handheld, Steadicam and gimbal","Tracking, whip pans and rack focus"],
["Composition and Visual Design","Rule of thirds and symmetry","Leading lines and framing","Negative space and visual weight","Foreground, middle ground and background","Perspective and visual balance"],
["Lighting","Physics of light","Key, fill and backlight","Hard light and soft light","Motivated and practical lighting","Chiaroscuro and low-key lighting"],
["Colour Science and Grading","Colour spaces and gamma","Log, RAW and colour management","Exposure and white balance","Primary and secondary grading","ACES and film emulation"],
["Production Design","Set design and set dressing","Props and hero objects","Costumes and character design","Location design","World-building and continuity"],
["Directing","Director's role and vision","Blocking and staging","Directing actors","Subtext and emotional storytelling","Directing commercials and films"],
["Screenwriting","Idea, premise and logline","Three-act structure","Character arcs and conflict","Scene and dialogue writing","Treatments and screenplays"],
["Production and Coverage","Pre-production and shot lists","Storyboards and schedules","Scene coverage planning","Continuity and match-on-action","Production workflow"],
["Filler Shots and B-roll","Establishing shots and cutaways","Inserts and detail shots","Reaction and POV shots","Atmospheric B-roll","Transitions and B-roll sequences"],
["Film Editing","Continuity and montage editing","Match cuts and jump cuts","J-cuts and L-cuts","Pacing and editing rhythm","Dialogue and multicamera editing"],
["Sound Recording","Sound waves and acoustics","Microphones and polar patterns","Boom and lavalier techniques","Dialogue and room tone","Gain staging and production audio"],
["Sound Design","Foley and sound effects","Ambient sound and atmosphere","Sound layering and transitions","EQ, compression and reverb","Audio perspective and film mixing"],
["Music and Film Scoring","Music and emotional storytelling","Leitmotifs and character themes","Orchestral and electronic scoring","Music synchronization","Music versus silence"],
["VFX, CGI and Virtual Production","Visual effects fundamentals","Green screen and compositing","Tracking and rotoscoping","Blender and 3D integration","Nuke, virtual production and AI VFX"],
["Film Analysis and History","History of world cinema","Film movements and genres","Directors and cinematographers","Shot-by-shot film analysis","Sound and editing deconstruction"],
["Professional Filmmaking","Film production pipeline","Camera and lighting crew workflows","Budgeting and production management","Commercial and documentary production","Showreel and professional development"]
];
export const departments=topics.map(([title,...lessons])=>({title,description:"A structured path to master "+title.toLowerCase()+".",lessons:lessons.map(name=>({title:name,summary:"Understand the creative principles, practical techniques and professional workflow.",search:name+" filmmaking tutorial",quiz:{question:"What should guide decisions about "+name+"?",options:["The story and intended audience experience","The latest trend","The most expensive gear","Making every shot identical"],answer:0,explanation:"Technique should serve story, clarity and audience experience."}}))}));
