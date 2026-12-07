/* =====================================================================
   SPEAKER PROFILE PAGE TruthSpeaks 365
   Reads ?id= from URL to show the right speaker
   ===================================================================== */

const SPEAKERS = {
  "christine-conti": {
    name: "Christine Conti",
    covers68: ["Bullying & teasing","Body image","Feeling \"not enough\"","Facing fear","Finding your voice","Setting boundaries","Turning setbacks into fuel"],
    covers: ["Bullying & teasing","Body image","Feeling \"not enough\"","Sexual assault","Anxiety & depression","Eating disorders","Facing fear","Finding your voice","Setting boundaries","Turning setbacks into fuel"],
    abstract: "In this presentation, students will hear Christine's story of facing a life-changing diagnosis and rebuilding her life one step at a time. They'll learn her F It Framework: Face it. Feel it. Flip it., a simple way to move through fear instead of staying stuck in it. Through real stories of setback and comeback and the 5-Count technique, students will see how fear can become fuel. The goal is for every student to leave believing their voice matters and ready to take one courageous step to use it.",
    role: "Fear Into Courage Speaker",
    sub: "Helping students turn their fear into courage and find their voice.",
    color: "var(--pink)",
    img: "/uploads/Christine+Conti+Full+Body+Shot+1.png.webp",
    bio: "Christine Conti helps students face their fears so they can discover their voice and take courageous action. An experienced educator, wellness advocate, and motivational speaker, Christine inspires students to practice the \"F It\" Framework: Face it. Feel it. Flip it. Through this simple and empowering approach, she guides students to strengthen resilience, speak up because their voice matters, and step forward with courage and confidence. Christine also helps students recognize that their hardships can become a source of strength, something they can use to inspire and help others in the world.",
    speaks: ["Finding your voice", "Facing fear with courage", "Building resilience", "Your voice matters", "Turning hardship into strength"],
    framework: "Face It. Feel It. Flip It.",
    learningObjectives: [
      "Name what fear feels like in their own lives and identify moments they stayed silent because of it.",
      "Learn and apply the F'it Framework: Face it, Feel it, Flip it.",
      "Practice the 5-Count technique to let fear in and move through it in real time.",
      "Analyze real stories of setback and comeback, and explain how each person turned fear into fuel.",
      "Commit to one action step for using their voice, whether that's speaking up, telling a trusted adult, or sharing their story to help someone else.",
    ],
    ctaTitle: <span>Bring <HL color="var(--pink)">Christine</HL> to your school or event.</span>,
  },
  "nicolle-gonzalez": {
    name: "Nicolle Gonzalez",
    covers68: ["Naming your emotions","Emotional regulation","Grounding techniques","Family pressure","Loneliness","Asking for help","Self-talk & self-worth"],
    covers: ["Naming your emotions","Emotional regulation","Grounding techniques","Family pressure","A parent's illness","Loneliness & isolation","Substance use & addiction","Incarceration & second chances","Asking for help","Self-talk & self-worth"],
    abstract: "In this presentation, students will hear Nicolle's story of moving through fear, isolation, addiction, and recovery. Using her Name It. Pause It. Say It. framework, they'll learn how to recognize what they're feeling, create space between emotion and reaction, and stop carrying everything alone. Through interactive activities and the Five Senses grounding technique, students will practice tools they can use in real time. The goal is for students to see that feelings are information, not weakness, and to leave knowing who they can reach out to for help.",
    role: "Emotions & Resilience Speaker",
    tagline: "Helping students identify what they're feeling and giving them tools to process, manage, and regulate their emotions.",
    color: "var(--sky)",
    img: "/uploads/nicolle-gonzalez.jpg",
    bio: "Nicolle Gonzalez is a bilingual speaker and social work student who empowers students to navigate difficult emotions with honesty, courage, and hope. Combining her personal story with practical tools, she teaches young people how to recognize what they are feeling, build healthy support systems, and move through life's challenges without letting them define who they are. Students walk away with more than inspiration. They leave with tools to process, manage, and regulate their emotions in real time, and the belief that they matter, they are enough, and they are capable of creating a brighter future.",
    speaks: ["Naming and recognizing your emotions", "Asking for help without shame", "Moving through adversity", "Self-worth and belonging", "Grounding and emotional regulation"],
    framework: "Identify It. Process It. Move Through It.",
    learningObjectives: [
      "Define what feelings are and learn to name the emotion they're experiencing instead of pushing it away.",
      "Understand that avoided emotions don't disappear - they pile up and eventually show up as anger, anxiety, shutting down, or self-criticism.",
      "Practice the Five Senses grounding technique to pause between what they feel and what they do next.",
      "Identify at least one trusted adult or peer and learn concrete language for starting a hard conversation, including a text they can actually send.",
      "Recognize that emotions are information, not weakness, and commit to one self-compassion practice they can use daily.",
    ],
    ctaTitle: <span>Bring <HL color="var(--sky)">Nicolle</HL> to your school or event.</span>,
  },
  "candice-beers": {
    name: "Candice Beers",
    covers68: ["Belonging","Self-worth","Stress in the body","Breathwork","Yoga & movement","Grounding"],
    covers: ["Teen pregnancy & parenting","Belonging","Self-worth","Stress in the body","Breathwork","Yoga & gentle movement","Mind-body connection","Grounding when life gets heavy"],
    abstract: "In this presentation, students will hear Candice's story of becoming a mom at 14 and finding her way to belonging and self-worth. They'll learn how stress shows up in the body and practice simple tools like breathwork, a body scan, and gentle movement to come back to themselves when life gets heavy. Students will build a three-minute reset routine they can use before a test, a game, or a hard conversation. The goal is for students to understand that their circumstances don't define their worth, and to leave with something real to reach for.",
    role: "Mind & Body Wellness Speaker",
    sub: "Helping students connect with their bodies and use breath and movement to work through challenges.",
    color: "var(--violet)",
    img: "/uploads/candice-portrait.jpg",
    bio: <React.Fragment>Candice became a mom at 14 and raised her son while she was still in high school. She knows what it's like to wonder where you belong and whether you're enough, and she shares how that season shaped her sense of belonging and self-worth. Today she is a yoga instructor, a licensed massage therapist, and the founder of <a href="https://www.pureskys.com" target="_blank" rel="noopener noreferrer" style={{ color: "var(--ink)", fontWeight: 700, textDecoration: "underline" }}>Pure Skys Spa &amp; Yoga Studio</a>, where she creates wellness programs for adults and young people, including Girl Scouts and a mentorship program for young women. She teaches students how to connect with their bodies and use breath and movement to work through challenges, so they have something to reach for when life gets heavy.</React.Fragment>,
    speaks: ["Connecting with your body", "Breath and movement for stress", "Belonging and self-worth", "Grounding when life gets heavy"],
    learningObjectives: [
      "Recognize how unexpected life events can affect how they feel, and notice the early signs of stress in their body.",
      "Practice a body scan, gentle movement, and breathing routine they can use in stressful moments.",
      "Name an emotion and choose a grounding image or phrase without judging it or pushing it away.",
      "Understand that their circumstances don't define their worth or where they belong.",
      "Build a three-minute reset routine they can use before a test, a game, or a hard conversation.",
    ],
    ctaTitle: <span>Bring <HL color="var(--violet)">Candice</HL> to your school or event.</span>,
  },
  "janais-mia-roberts": {
    name: "Janaïs Mia Roberts",
    covers68: ["Comparison","Self-worth","\"Not good enough\" self-talk","Confidence","Finding your voice","Trust & connection","Recognizing your strengths"],
    covers: ["Comparison","Self-worth","\"Not good enough\" self-talk","Confidence","Finding your voice","Trust & connection","Seeing beyond labels","Recognizing your strengths"],
    abstract: "In this hands-on presentation, students will take on comparison and the voice that says they're not good enough. Through interactive activities like Crossing the Line, Anchors & Wings, and Peeling the Onion, they'll share perspectives, discover what they have in common, and see each other beyond labels and first impressions. Students will practice honest, respectful communication and recognize the strengths they and their classmates bring. The goal is for students to stop measuring themselves against everyone else and leave with more confidence in their own voice.",
    role: "Connection & Confidence Speaker",
    sub: "Helping students quiet comparison, find their self-worth, and build real connection.",
    color: "var(--lime)",
    img: "/uploads/janais-portrait.jpg",
    bio: "Janaïs is an educator, mentor, and leadership facilitator who talks with students about comparison, the voice that says you're not good enough, and how to find your own self-worth. She believes strong groups are built on trust, and trust is built through real connection, so her sessions are hands-on and highly interactive. Through activities like Crossing the Line, Anchors & Wings, and Peeling the Onion, students share their perspectives, discover what they have in common, and see each other beyond labels and first impressions. Drawing on her background in youth mentorship, vocal coaching, and public speaking, she helps students stop measuring themselves against everyone else, find their voice, and recognize the strengths they bring. She holds a Master of Education in Educational Leadership from William Paterson University.",
    speaks: ["Comparison and self-worth", "Finding your voice", "Trust and connection", "Recognizing your strengths"],
    learningObjectives: [
      "Take part in activities that build trust, reflection, and real connection with their classmates.",
      "Identify the strengths they bring and recognize the strengths in the people around them.",
      "Practice honest, respectful communication that helps a group work together.",
      "See how different perspectives make a team stronger, and look past first impressions to find common ground.",
      "Walk away with more confidence in their own voice and a shared sense of purpose with their peers.",
    ],
    ctaTitle: <span>Bring <HL color="var(--lime)">Janaïs</HL> to your school or event.</span>,
  },
  "erin-pompa": {
    name: "Erin Pompa",
    abstract: "In this presentation, students will hear a powerful story about overcoming perfectionism, self-doubt, and people pleasing. This story will teach important life skills, helping students deal with tough times using resilience and determination. We'll use a simple PAG framework to show them positive ways to cope and change negative self-talk. They'll also learn about gratitude and acceptance, getting tools to live a rich and brave life. The goal is to inspire personal growth, encouraging a positive mindset that helps them face challenges with confidence and take care of their well-being.",
    role: "Founder & Speaker",
    tagline: "The shift starts here.",
    sub: "I'll help you embrace the power of a perspective shift.",
    color: "var(--lime)",
    img: "/uploads/NCSL+Carousel+post.png.webp",
    bio: "Erin Pompa founded TruthSpeaks 365 because she believes more women, especially women of color, need to be at the front of the room. A speaker, coach, and educator with decades of experience, Erin brings the kind of energy that makes a room go quiet and then loud again. She doesn't just inspire. She equips.",
    speaks: ["Perspective shift", "The power of your story", "Resilience and self-belief", "Leadership and voice"],
    ctaTitle: <span>Bring <HL color="var(--lime)">TruthSpeaks 365</HL> to your school or event.</span>,
  },
};

/* Old ?id= links go to each speaker's own page */
(function () {
  if (window.TS_SPEAKER_ID) return;
  const p = new URLSearchParams(window.location.search);
  const oldId = p.get("id");
  if (oldId && SPEAKERS[oldId] && oldId !== "erin-pompa") {
    const g = p.get("grade");
    window.location.replace("/speakers/" + oldId + (g ? "?grade=" + encodeURIComponent(g) : ""));
  }
})();

function App() {
  useLucide();
  const id = window.TS_SPEAKER_ID || new URLSearchParams(window.location.search).get("id") || "christine-conti";
  const s = SPEAKERS[id] || SPEAKERS["christine-conti"];
  const g68 = new URLSearchParams(window.location.search).get("grade") === "68";
  const themes = (g68 && s.covers68) || s.covers;

  return (
    <React.Fragment>
      <NavBar active="Work With Us" />

      {/* Hero */}
      <section style={{ background: "var(--ink)", overflow: "hidden" }}>
        <div className="ts-wrap ts-speaker-hero" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 0, alignItems: "stretch", minHeight: 560 }}>
          {/* Left text */}
          <div className="ts-reveal ts-speaker-hero-text" style={{ padding: "80px 48px 80px 0", display: "flex", flexDirection: "column", justifyContent: "center" }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: s.color, color: "var(--ink)", borderRadius: 999, padding: "6px 16px", marginBottom: 24, fontFamily: "var(--font-body)", fontWeight: 800, fontSize: 12, letterSpacing: "0.1em", textTransform: "uppercase", border: "2px solid rgba(255,255,255,.2)", alignSelf: "flex-start" }}>
              <Icon name="mic" size={12} color="var(--ink)" /> {s.role}
            </div>
            <h1 style={{ fontFamily: "var(--font-display)", fontWeight: 900, textTransform: "uppercase", letterSpacing: "-0.04em", fontSize: "clamp(44px, 6vw, 80px)", lineHeight: 0.92, margin: "0 0 24px", color: "var(--white)" }}>
              <HL color={s.color}>{s.name.split(" ")[0]}</HL><br />{s.name.split(" ").slice(1).join(" ")}
            </h1>
            {s.tagline && <p style={{ fontFamily: "var(--font-body)", fontSize: "clamp(17px, 1.8vw, 20px)", lineHeight: 1.5, color: "var(--fg-on-dark1)", maxWidth: 480, margin: "0 0 10px", fontWeight: 600 }}>{s.tagline}</p>}
            {s.sub && <p style={{ fontFamily: "var(--font-body)", fontSize: 17, lineHeight: 1.5, color: "var(--fg-on-dark2)", maxWidth: 440, margin: "0 0 32px" }}>{s.sub}</p>}
            <div style={{ marginTop: s.sub ? 0 : 22 }}>
              <a href="https://calendar.app.google/3rMyUJt4Q6iRzvzW7" style={{ display: "inline-flex", alignItems: "center", gap: 10, background: "var(--lime)", color: "var(--ink)", border: "2px solid var(--ink)", borderRadius: 999, padding: "14px 28px", fontFamily: "var(--font-body)", fontWeight: 900, fontSize: 17, textDecoration: "none", boxShadow: "4px 4px 0 var(--ink)", transition: "all .15s cubic-bezier(.2,.8,.2,1)" }}
                onMouseEnter={e => { e.currentTarget.style.transform = "translate(-2px,-2px)"; e.currentTarget.style.boxShadow = "6px 6px 0 var(--ink)"; }}
                onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "4px 4px 0 var(--ink)"; }}>
                Book this speaker <Icon name="arrow-right" size={18} color="var(--ink)" />
              </a>
            </div>
          </div>
          {/* Right photo */}
          <div style={{ position: "relative", display: "flex", alignItems: "flex-end", justifyContent: "center" }}>
            <div className="ts-speaker-photo" style={{ width: "100%", height: "100%", minHeight: 500, position: "relative", overflow: "hidden", borderLeft: `4px solid ${s.color}`, "--accent-color": s.color }}>
              {s.img
                ? <img src={s.img} alt={s.name} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top center", display: "block" }} />
                : <div style={{ width: "100%", height: "100%", minHeight: 500, background: s.color, opacity: 0.25 }} />
              }
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg, rgba(22,20,19,.3) 0%, transparent 40%)" }}></div>
            </div>
          </div>
        </div>
      </section>

      {/* About the speaker, about the talk, objectives, what it covers */}
      <section style={{ background: "var(--paper)", padding: "80px 0" }}>
        <div className="ts-wrap ts-split" style={{ maxWidth: 1120, margin: "0 auto", display: "grid", gridTemplateColumns: s.covers ? "1.7fr 1fr" : "1fr", gap: 32, alignItems: "start" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 28, minWidth: 0 }}>
          <div>
            <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 800, textTransform: "uppercase", letterSpacing: "-0.02em", fontSize: "clamp(26px, 3vw, 38px)", lineHeight: 1.05, color: "var(--ink)", margin: "0 0 18px" }}>
              About <HL color={s.color}>{s.name.split(" ")[0]}</HL>
            </h2>
            <p style={{ fontFamily: "var(--font-body)", fontSize: 18, lineHeight: 1.7, color: "var(--ink-500)", margin: 0 }}>{s.bio}</p>
          </div>
          {s.abstract && <div style={{ background: "var(--white)", border: "2px solid var(--ink)", borderRadius: 20, padding: "26px 28px", boxShadow: `5px 5px 0 ${s.color}` }}>
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 13, textTransform: "uppercase", letterSpacing: "0.06em", color: "var(--ink)", marginBottom: 12 }}>About the talk</div>
            <p style={{ fontFamily: "var(--font-body)", fontSize: 17, lineHeight: 1.65, color: "var(--ink-500)", margin: 0 }}>{s.abstract}</p>
          </div>}
          <div style={{ background: "var(--ink)", borderRadius: 20, padding: "28px 28px", border: "2px solid var(--ink)", boxShadow: `5px 5px 0 ${s.color}` }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
              <Icon name="graduation-cap" size={20} color={s.color} />
              <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 13, textTransform: "uppercase", letterSpacing: "0.06em", color: "var(--white)" }}>Students will be able to</span>
            </div>
            {s.framework && (
              <div style={{ background: s.color, border: "2px solid var(--ink)", borderRadius: 14, padding: "14px 18px", marginBottom: 18 }}>
                <div style={{ fontFamily: "var(--font-body)", fontWeight: 700, fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--ink)", marginBottom: 4 }}>Her framework</div>
                <div style={{ fontFamily: "var(--font-display)", fontWeight: 900, fontSize: 19, color: "var(--ink)", textTransform: "uppercase", letterSpacing: "-0.01em" }}>{s.framework}</div>
              </div>
            )}
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {(s.learningObjectives || s.speaks).map((item, i) => (
                <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 14 }}>
                  <span style={{ width: 30, height: 30, borderRadius: 999, background: "var(--lime)", border: "2px solid var(--ink)", display: "grid", placeItems: "center", flexShrink: 0, marginTop: 1 }}>
                    <Icon name="check" size={16} color="var(--ink)" />
                  </span>
                  <span style={{ fontFamily: "var(--font-body)", fontWeight: 600, fontSize: 15, color: "var(--white)", lineHeight: 1.5 }}>{item}</span>
                </div>
              ))}
            </div>
          </div>
          </div>
          {s.covers && <div style={{ background: s.color, border: "2px solid var(--ink)", borderRadius: 20, padding: "26px 28px", position: "sticky", top: 100 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
              <Icon name="message-circle" size={18} color="var(--ink)" />
              <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 13, textTransform: "uppercase", letterSpacing: "0.06em", color: "var(--ink)" }}>Themes within this presentation</span>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {themes.map(c => (
                <span key={c} style={{ background: "var(--white)", border: "1.5px solid var(--ink)", borderRadius: 999, padding: "7px 14px", fontFamily: "var(--font-body)", fontWeight: 700, fontSize: 14, color: "var(--ink)" }}>{c}</span>
              ))}
            </div>
            {g68 && <div style={{ marginTop: 16, fontFamily: "var(--font-body)", fontSize: 14, lineHeight: 1.5, fontStyle: "italic", color: "var(--ink)" }}>Every talk is adjusted for middle school. Heavier parts of a speaker's story are only shared with your school's approval.</div>}
          </div>}
        </div>
      </section>

      <BottomCTA
        eyebrow=""
        title={s.ctaTitle}
        body=""
        btn="Schedule my free call →"
        href="https://calendar.app.google/3rMyUJt4Q6iRzvzW7"
      />
      <Footer />
    </React.Fragment>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
