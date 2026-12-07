/* =====================================================================
   FAQ PAGE, TruthSpeaks 365
   ===================================================================== */

const FAQS = [
  { q: "Do you travel?", a: "Yes. We travel across the country, and outside the US, to share our experience, strength, and hope. We're based in Madison, New Jersey." },
  { q: "Can you present virtually?", a: "Yes. We offer virtual presentations and virtual professional development." },
  { q: "Who do you speak to?", a: "Students in grades 3 through 12, college students, and adults. We work with schools, districts, conferences, youth organizations, and other organizations, and we offer professional development for teachers, staff, and anyone who serves youth." },
  { q: "How do you handle sensitive topics?", a: "With a lot of care. Many of our speakers are former educators, some are studying to become mental health professionals, and many of us are parents. Before every event, we get approval from the person hiring us on which parts of our stories we share. During every presentation, students can step out if something makes them uncomfortable. We always point students to their counselors and teachers, and we always encourage getting help." },
  { q: "Do any of your speakers present in Spanish?", a: "Yes. Two of our speakers are fully bilingual and can present in Spanish, or in Spanish and English." },
  { q: "Do you offer follow-up lessons after a presentation?", a: "Yes. Every presentation for grades 6 through 12 includes our extended learning portal, with follow-up lessons that keep the conversation going after we leave. We're adding to it all the time." },
  { q: "How far in advance should we book?", a: "We recommend at least 90 days. Some schools book up to two years in advance, so as soon as you know you want to work with us, book a free call." },
  { q: "How much does it cost?", a: "Every event is different, so pricing depends on the format, the number of sessions, and travel. Book a free call and we'll walk you through your options." }
];

const FAQList = () => (
  <section style={{ background: "var(--paper)", padding: "72px 0 84px" }}>
    <div className="ts-wrap" style={{ maxWidth: 880, margin: "0 auto", display: "flex", flexDirection: "column", gap: 18 }}>
      {FAQS.map((f, i) => (
        <div key={i} className="ts-reveal" style={{ background: "var(--white)", border: "2px solid var(--ink)", borderRadius: 20, padding: "24px 26px", boxShadow: "4px 4px 0 var(--ink-200)" }}>
          <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "clamp(19px, 2vw, 23px)", textTransform: "uppercase", letterSpacing: "-0.01em", color: "var(--ink)", margin: "0 0 10px", lineHeight: 1.15 }}>{f.q}</h2>
          <p style={{ fontFamily: "var(--font-body)", fontSize: 16.5, lineHeight: 1.65, color: "var(--ink-500)", margin: 0 }}>{f.a}</p>
        </div>
      ))}
    </div>
  </section>
);

function App() {
  useLucide();
  return (
    <React.Fragment>
      <NavBar active="" />
      <PageHero
        chip="FAQ"
        eyebrow="Questions we hear a lot"
        title={<span>Frequently asked <HL color="var(--lime)">questions.</HL></span>}
        sub="Everything schools, districts, and organizations ask us before booking a TruthSpeaks 365 speaker."
      />
      <FAQList />
      <BottomCTA
        eyebrow=""
        title={<span>Still have a question? <HL color="var(--pink)">Let's talk.</HL></span>}
        body=""
        btn="Book a free call →"
        href="https://calendar.app.google/3rMyUJt4Q6iRzvzW7"
      />
      <Footer />
    </React.Fragment>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
