"use client";

import type { CSSProperties } from "react";
import {
  Doodle,
  GridPaper,
  Highlight,
  WHIZZ,
  WhizzLogo,
} from "./whizz-shared";

const va = {
  page: {
    background: WHIZZ.paper,
    color: WHIZZ.purpleDeep,
    fontFamily: "'Nunito', system-ui, sans-serif",
    width: "100%",
    overflow: "hidden",
    position: "relative",
  } satisfies CSSProperties,
  maxw: {
    maxWidth: 1200,
    margin: "0 auto",
    padding: "0 56px",
    position: "relative",
  } satisfies CSSProperties,
};

function NavA() {
  return (
    <nav style={{ position: "relative", zIndex: 5 }}>
      <div
        className="wz-maxw"
        style={{
          ...va.maxw,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          paddingTop: 28,
          paddingBottom: 28,
        }}
      >
        <a href="#" style={{ display: "inline-flex", alignItems: "center", textDecoration: "none" }}>
          <WhizzLogo size={26} withWordmark />
        </a>
        <div style={{ display: "flex", gap: 36, alignItems: "center" }}>
          <div className="wz-nav-links" style={{ display: "flex", gap: 36, alignItems: "center" }}>
            {["Services", "Case study", "Pricing", "Reviews"].map((l) => (
              <a
                key={l}
                href={`#${l.toLowerCase().replace(" ", "-")}`}
                style={{
                  color: WHIZZ.purpleDeep,
                  textDecoration: "none",
                  fontWeight: 700,
                  fontSize: 15,
                  transition: "color 0.2s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = WHIZZ.orange)}
                onMouseLeave={(e) => (e.currentTarget.style.color = WHIZZ.purpleDeep)}
              >
                {l}
              </a>
            ))}
          </div>
          <a
            href="#cta"
            className="wz-nav-cta"
            style={{
              background: WHIZZ.purple,
              color: "#fff",
              padding: "12px 22px",
              borderRadius: 999,
              textDecoration: "none",
              fontWeight: 800,
              fontSize: 14,
              letterSpacing: "0.02em",
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              boxShadow: `0 6px 0 ${WHIZZ.purpleDeep}`,
              transition: "transform 0.15s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-2px)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
          >
            Cast a spell
            <span style={{ fontSize: 18, lineHeight: 1 }}>✦</span>
          </a>
        </div>
      </div>
    </nav>
  );
}

function HeroA() {
  return (
    <section className="wz-hero wz-section" style={{ position: "relative", paddingTop: 40, paddingBottom: 120 }}>
      <GridPaper />
      <div className="wz-doodle-decorative" style={{ position: "absolute", top: 60, left: "8%", opacity: 0.85 }}>
        <Doodle.wand size={90} rotate={-25} />
      </div>
      <div className="wz-doodle-decorative" style={{ position: "absolute", top: 100, right: "10%", opacity: 0.8 }}>
        <Doodle.sparkle size={36} color={WHIZZ.orange} fill rotate={10} />
      </div>
      <div className="wz-doodle-decorative" style={{ position: "absolute", top: 220, right: "6%", opacity: 0.85 }}>
        <Doodle.potion size={80} />
      </div>
      <div className="wz-doodle-decorative" style={{ position: "absolute", bottom: 60, left: "5%", opacity: 0.8 }}>
        <Doodle.heart size={50} color={WHIZZ.pink} />
      </div>
      <div className="wz-doodle-decorative" style={{ position: "absolute", bottom: 140, right: "12%", opacity: 0.85 }}>
        <Doodle.sparkle size={28} color={WHIZZ.purple} rotate={20} />
      </div>
      <div className="wz-doodle-decorative" style={{ position: "absolute", top: 320, left: "4%", opacity: 0.7 }}>
        <Doodle.sparkle size={20} color={WHIZZ.orange} fill />
      </div>

      <div className="wz-maxw" style={{ ...va.maxw, textAlign: "center", position: "relative", zIndex: 2 }}>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            padding: "8px 18px",
            background: "#fff",
            border: `2px solid ${WHIZZ.purple}`,
            borderRadius: 999,
            fontWeight: 800,
            fontSize: 13,
            color: WHIZZ.purple,
            letterSpacing: "0.04em",
            textTransform: "uppercase",
            marginBottom: 32,
          }}
        >
          <span style={{ width: 8, height: 8, background: WHIZZ.orange, borderRadius: "50%" }} />
          Built only for cosmetic clinics
        </div>

        <h1
          className="wz-hero-h1"
          style={{
            fontFamily: "'Nunito', sans-serif",
            fontWeight: 900,
            fontSize: 92,
            lineHeight: 0.98,
            color: WHIZZ.purpleDeep,
            margin: 0,
            letterSpacing: "-0.02em",
          }}
        >
          Marketing spells
          <br />
          that fill your <Highlight tilt={-3} size="1em">chairs.</Highlight>
        </h1>

        <p
          className="wz-hero-p"
          style={{
            fontSize: 22,
            lineHeight: 1.5,
            color: WHIZZ.purpleDeep,
            opacity: 0.78,
            maxWidth: 720,
            margin: "32px auto 0",
            fontWeight: 500,
          }}
        >
          We&apos;re <em style={{ color: WHIZZ.purple, fontWeight: 800 }}>Whizzards</em> — a team of digital
          marketers who only work with cosmetic clinics. Skin, hair, slimming, dental aesthetics. We turn your
          Instagram into a booking machine.
        </p>

        <div className="wz-hero-ctas" style={{ display: "flex", gap: 18, justifyContent: "center", marginTop: 44, flexWrap: "wrap" }}>
          <a
            href="#cta"
            style={{
              background: WHIZZ.orange,
              color: "#fff",
              padding: "20px 36px",
              borderRadius: 999,
              textDecoration: "none",
              fontWeight: 900,
              fontSize: 18,
              boxShadow: `0 8px 0 ${WHIZZ.orangeDeep}`,
              transition: "all 0.15s",
              display: "inline-flex",
              alignItems: "center",
              gap: 12,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-3px)";
              e.currentTarget.style.boxShadow = `0 11px 0 ${WHIZZ.orangeDeep}`;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = `0 8px 0 ${WHIZZ.orangeDeep}`;
            }}
          >
            Book a free strategy call
            <span style={{ fontSize: 22 }}>→</span>
          </a>
          <a
            href="#case-study"
            style={{
              background: "transparent",
              color: WHIZZ.purple,
              padding: "20px 30px",
              borderRadius: 999,
              textDecoration: "none",
              fontWeight: 800,
              fontSize: 18,
              border: `3px solid ${WHIZZ.purple}`,
              transition: "all 0.15s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = WHIZZ.purple;
              e.currentTarget.style.color = "#fff";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "transparent";
              e.currentTarget.style.color = WHIZZ.purple;
            }}
          >
            See the magic ↓
          </a>
        </div>

        <div
          className="wz-hero-stats"
          style={{
            marginTop: 80,
            display: "flex",
            justifyContent: "center",
            gap: 56,
            flexWrap: "wrap",
          }}
        >
          {[
            { n: "40+", l: "clinics scaled" },
            { n: "12M+", l: "monthly reach" },
            { n: "3.4×", l: "avg booking lift" },
            { n: "₹0", l: "for the first call" },
          ].map((s) => (
            <div key={s.l} style={{ textAlign: "center" }}>
              <div style={{ fontSize: 44, fontWeight: 900, color: WHIZZ.purple, lineHeight: 1 }}>{s.n}</div>
              <div
                style={{
                  fontSize: 13,
                  fontWeight: 700,
                  color: WHIZZ.purpleDeep,
                  opacity: 0.65,
                  marginTop: 6,
                  letterSpacing: "0.04em",
                  textTransform: "uppercase",
                }}
              >
                {s.l}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServicesA() {
  const services = [
    {
      title: "Social Media",
      sub: "Marketing",
      blurb:
        "Strategy, content, community. Your clinic's Instagram and Reels turned into a steady stream of consultation requests.",
      bullets: ["Content writing", "Content marketing", "SEO", "Influencer marketing"],
      doodle: <Doodle.bubble size={72} />,
      angle: -2,
    },
    {
      title: "Advertisement",
      sub: "Services",
      blurb:
        "Meta and Google ads tuned for cosmetic procedures. We know which creatives convert for skin, hair and slimming — and which get flagged.",
      bullets: ["Meta ads", "Google ads", "Performance analysis", "Marketing reports"],
      doodle: <Doodle.megaphone size={72} />,
      angle: 1.5,
    },
    {
      title: "Branding",
      sub: "Services",
      blurb:
        "Make your clinic feel like the premium choice in town. Logo, packaging, web, and ad films — shot in-clinic by our team.",
      bullets: ["Logo & design", "Packaging design", "Web design & dev", "Ad films & shoots"],
      doodle: <Doodle.pencil size={72} rotate={-20} />,
      angle: -1.5,
    },
  ];

  return (
    <section
      id="services"
      className="wz-section"
      style={{
        position: "relative",
        paddingTop: 100,
        paddingBottom: 120,
        background: WHIZZ.paperWarm,
      }}
    >
      <GridPaper color="rgba(74,30,138,0.06)" fade={false} />
      <div className="wz-doodle-decorative" style={{ position: "absolute", top: 60, right: "8%", opacity: 0.8 }}>
        <Doodle.sparkle size={40} color={WHIZZ.orange} fill rotate={-15} />
      </div>
      <div className="wz-doodle-decorative" style={{ position: "absolute", top: 30, left: "7%", opacity: 0.7 }}>
        <Doodle.arrowSquiggle size={120} color={WHIZZ.purple} rotate={10} />
      </div>

      <div className="wz-maxw" style={{ ...va.maxw, position: "relative", zIndex: 2 }}>
        <div style={{ textAlign: "center", marginBottom: 80 }}>
          <h2
            className="wz-section-h2"
            style={{
              fontFamily: "'Nunito', sans-serif",
              fontWeight: 900,
              fontSize: 76,
              color: WHIZZ.purpleDeep,
              margin: 0,
              letterSpacing: "-0.02em",
              lineHeight: 1,
            }}
          >
            What <Highlight tilt={-2}>we do?</Highlight>
          </h2>
          <p
            style={{
              fontSize: 19,
              color: WHIZZ.purpleDeep,
              opacity: 0.75,
              maxWidth: 580,
              margin: "20px auto 0",
              fontWeight: 500,
            }}
          >
            Three potions in our cauldron. Mix and match — or take the whole brew.
          </p>
        </div>

        <div className="wz-grid-3" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 28 }}>
          {services.map((s) => (
            <div
              key={s.title}
              className="wz-service-card"
              style={{
                background: "#fff",
                border: `2.5px solid ${WHIZZ.purpleDeep}`,
                borderRadius: 18,
                padding: "40px 32px 32px",
                position: "relative",
                transform: `rotate(${s.angle}deg)`,
                boxShadow: `8px 8px 0 ${WHIZZ.purple}`,
                transition: "transform 0.2s, box-shadow 0.2s",
                cursor: "pointer",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "rotate(0deg) translateY(-4px)";
                e.currentTarget.style.boxShadow = `12px 12px 0 ${WHIZZ.purple}`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = `rotate(${s.angle}deg)`;
                e.currentTarget.style.boxShadow = `8px 8px 0 ${WHIZZ.purple}`;
              }}
            >
              <div style={{ position: "absolute", top: -36, right: -28, padding: 4, transform: "rotate(6deg)" }}>
                {s.doodle}
              </div>
              <div
                style={{
                  fontFamily: "'Nunito', sans-serif",
                  fontWeight: 900,
                  fontSize: 34,
                  color: WHIZZ.purpleDeep,
                  lineHeight: 0.95,
                  marginBottom: 6,
                  letterSpacing: "-0.01em",
                  paddingRight: 60,
                }}
              >
                {s.title}
              </div>
              <div style={{ display: "inline-block" }}>
                <Highlight tilt={-2} size="1.5rem">
                  {s.sub}
                </Highlight>
              </div>
              <p
                style={{
                  fontSize: 15.5,
                  lineHeight: 1.55,
                  color: WHIZZ.purpleDeep,
                  opacity: 0.8,
                  marginTop: 28,
                  fontWeight: 500,
                }}
              >
                {s.blurb}
              </p>
              <ul style={{ listStyle: "none", padding: 0, margin: "24px 0 0", display: "grid", gap: 10 }}>
                {s.bullets.map((b) => (
                  <li
                    key={b}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 10,
                      fontSize: 14,
                      fontWeight: 700,
                      color: WHIZZ.purple,
                      fontStyle: "italic",
                    }}
                  >
                    <span
                      style={{
                        width: 7,
                        height: 7,
                        background: WHIZZ.orange,
                        borderRadius: "50%",
                        flexShrink: 0,
                      }}
                    />
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CaseStudyA() {
  return (
    <section
      id="case-study"
      className="wz-section"
      style={{ position: "relative", paddingTop: 120, paddingBottom: 120, background: WHIZZ.paper }}
    >
      <GridPaper />
      <div className="wz-doodle-decorative" style={{ position: "absolute", top: 80, left: "6%", opacity: 0.7 }}>
        <Doodle.sparkle size={32} color={WHIZZ.purple} rotate={15} />
      </div>
      <div className="wz-doodle-decorative" style={{ position: "absolute", bottom: 100, right: "8%", opacity: 0.7 }}>
        <Doodle.wand size={70} rotate={30} />
      </div>

      <div className="wz-maxw" style={{ ...va.maxw, position: "relative", zIndex: 2 }}>
        <div style={{ textAlign: "center", marginBottom: 60 }}>
          <div
            style={{
              fontWeight: 900,
              fontSize: 13,
              color: WHIZZ.orange,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              marginBottom: 12,
            }}
          >
            ★ Featured case study
          </div>
          <h2
            className="wz-section-h2"
            style={{
              fontFamily: "'Nunito', sans-serif",
              fontWeight: 900,
              fontSize: 64,
              color: WHIZZ.purpleDeep,
              margin: 0,
              lineHeight: 1,
              letterSpacing: "-0.02em",
            }}
          >
            From 12 walk-ins a week
            <br />
            to a <Highlight tilt={-3}>3-week waitlist.</Highlight>
          </h2>
        </div>

        <div
          className="wz-grid-2"
          style={{
            background: "#fff",
            border: `2.5px solid ${WHIZZ.purpleDeep}`,
            borderRadius: 24,
            overflow: "hidden",
            boxShadow: `12px 12px 0 ${WHIZZ.purple}`,
            display: "grid",
            gridTemplateColumns: "1.1fr 1fr",
          }}
        >
          <div
            className="wz-case-panel"
            style={{
              background: `linear-gradient(135deg, ${WHIZZ.purple} 0%, ${WHIZZ.purpleDeep} 100%)`,
              position: "relative",
              padding: 48,
              color: "#fff",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              minHeight: 480,
            }}
          >
            <div>
              <div
                style={{
                  display: "inline-block",
                  padding: "6px 14px",
                  background: "rgba(255,255,255,0.15)",
                  borderRadius: 999,
                  fontSize: 12,
                  fontWeight: 800,
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                }}
              >
                Skin & laser clinic · Bengaluru
              </div>
              <div
                style={{
                  fontSize: 40,
                  fontWeight: 900,
                  marginTop: 24,
                  lineHeight: 1,
                  letterSpacing: "-0.01em",
                }}
              >
                Skinmatics
              </div>
              <div style={{ fontSize: 16, opacity: 0.7, marginTop: 8, fontWeight: 500 }}>
                4 chairs · 1 location · 18 months on retainer
              </div>
            </div>

            <div style={{ position: "absolute", top: 32, right: 32, opacity: 0.18 }}>
              <Doodle.mirror size={140} color="#fff" />
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, marginTop: "auto" }}>
              <div>
                <div style={{ fontSize: 56, fontWeight: 900, color: WHIZZ.orange, lineHeight: 1 }}>+312%</div>
                <div
                  style={{
                    fontSize: 13,
                    fontWeight: 700,
                    opacity: 0.85,
                    marginTop: 6,
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                  }}
                >
                  Booking enquiries
                </div>
              </div>
              <div>
                <div style={{ fontSize: 56, fontWeight: 900, color: WHIZZ.orange, lineHeight: 1 }}>₹4.20</div>
                <div
                  style={{
                    fontSize: 13,
                    fontWeight: 700,
                    opacity: 0.85,
                    marginTop: 6,
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                  }}
                >
                  Cost per lead
                </div>
              </div>
            </div>
          </div>

          <div className="wz-case-copy" style={{ padding: "48px 48px 40px", display: "flex", flexDirection: "column", gap: 24 }}>
            <div>
              <div
                style={{
                  fontSize: 12,
                  fontWeight: 800,
                  color: WHIZZ.orange,
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                  marginBottom: 8,
                }}
              >
                The problem
              </div>
              <p
                style={{
                  fontSize: 16,
                  lineHeight: 1.55,
                  color: WHIZZ.purpleDeep,
                  margin: 0,
                  fontWeight: 500,
                }}
              >
                Beautiful work, no audience. Their Instagram had 4,200 followers and ads were running at ₹38 per
                lead with 80% no-shows.
              </p>
            </div>
            <div>
              <div
                style={{
                  fontSize: 12,
                  fontWeight: 800,
                  color: WHIZZ.orange,
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                  marginBottom: 8,
                }}
              >
                The spell
              </div>
              <p
                style={{
                  fontSize: 16,
                  lineHeight: 1.55,
                  color: WHIZZ.purpleDeep,
                  margin: 0,
                  fontWeight: 500,
                }}
              >
                In-clinic shoot day, before/after reels series, a Meta lead-form funnel with WhatsApp routing,
                and a 7-step nurture sequence written by humans.
              </p>
            </div>
            <div>
              <div
                style={{
                  fontSize: 12,
                  fontWeight: 800,
                  color: WHIZZ.orange,
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                  marginBottom: 8,
                }}
              >
                What changed
              </div>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: 10 }}>
                {[
                  "47k → 184k followers in 9 months",
                  "Cost per lead down 89% vs. their old agency",
                  "Booked solid with a 3-week waitlist by month 6",
                ].map((b) => (
                  <li
                    key={b}
                    style={{
                      display: "flex",
                      gap: 10,
                      alignItems: "flex-start",
                      fontSize: 15,
                      color: WHIZZ.purpleDeep,
                      fontWeight: 600,
                    }}
                  >
                    <span style={{ color: WHIZZ.orange, fontWeight: 900, fontSize: 18, lineHeight: 1.2 }}>✦</span>
                    {b}
                  </li>
                ))}
              </ul>
            </div>
            <a
              href="#"
              style={{
                marginTop: "auto",
                color: WHIZZ.purple,
                textDecoration: "none",
                fontWeight: 800,
                fontSize: 15,
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              Read the full breakdown <span style={{ fontSize: 18 }}>→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function TestimonialA() {
  return (
    <section
      id="reviews"
      className="wz-section"
      style={{
        position: "relative",
        paddingTop: 100,
        paddingBottom: 100,
        background: WHIZZ.purple,
        color: "#fff",
        overflow: "hidden",
      }}
    >
      <div className="wz-doodle-decorative" style={{ position: "absolute", top: 60, left: "6%", opacity: 0.25 }}>
        <Doodle.sparkle size={50} color="#fff" rotate={20} />
      </div>
      <div className="wz-doodle-decorative" style={{ position: "absolute", bottom: 60, right: "8%", opacity: 0.25 }}>
        <Doodle.sparkle size={36} color={WHIZZ.orange} fill rotate={-15} />
      </div>
      <div className="wz-doodle-decorative" style={{ position: "absolute", top: "40%", left: "3%", opacity: 0.2 }}>
        <Doodle.heart size={40} color="#fff" />
      </div>
      <div className="wz-doodle-decorative" style={{ position: "absolute", bottom: "30%", right: "4%", opacity: 0.2 }}>
        <Doodle.sparkle size={28} color="#fff" rotate={45} />
      </div>

      <div className="wz-maxw" style={{ ...va.maxw, position: "relative", zIndex: 2, textAlign: "center" }}>
        <div
          style={{
            fontSize: 80,
            lineHeight: 1,
            color: WHIZZ.orange,
            fontFamily: "Georgia, serif",
            marginBottom: -20,
          }}
        >
          &ldquo;
        </div>
        <p
          className="wz-testimonial-p"
          style={{
            fontFamily: "'Nunito', sans-serif",
            fontSize: 36,
            fontWeight: 700,
            lineHeight: 1.3,
            maxWidth: 920,
            margin: "0 auto",
            letterSpacing: "-0.01em",
          }}
        >
          We tried two agencies before Whizzcom. They were the first to actually understand that{" "}
          <Highlight tilt={-2} size="1em">&quot;book a consult&quot;</Highlight>{" "}
          ads convert differently for a slimming clinic than for a saree brand. Six months in, we stopped
          accepting new patients on weekends.
        </p>
        <div style={{ marginTop: 40, display: "flex", justifyContent: "center", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: "50%",
              background: WHIZZ.orange,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 900,
              fontSize: 22,
              color: WHIZZ.purpleDeep,
            }}
          >
            DP
          </div>
          <div style={{ textAlign: "left" }}>
            <div style={{ fontWeight: 800, fontSize: 17 }}>Dr. Preethi Udhayaraja</div>
            <div style={{ fontSize: 14, opacity: 0.75, fontWeight: 500 }}>
              Founder · Dental & Aesthetics, Chennai
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function PricingA() {
  const tiers = [
    {
      name: "Apprentice",
      sub: "month-to-month",
      price: "₹45k",
      tag: "/mo",
      blurb: "For solo practitioners testing the digital waters. One platform, one ad account.",
      features: [
        "Instagram content (12 posts/mo)",
        "1 ad platform — Meta or Google",
        "Monthly performance report",
        "WhatsApp lead routing",
        "Email + chat support",
      ],
      cta: "Start small",
      featured: false,
      angle: -1.5,
    },
    {
      name: "Whizzard",
      sub: "most popular",
      price: "₹85k",
      tag: "/mo",
      blurb: "For multi-chair clinics ready to scale. Full content + paid + monthly shoot day.",
      features: [
        "Everything in Apprentice",
        "Reels + static (24 pcs/mo)",
        "Meta + Google ads managed",
        "1 in-clinic shoot day / mo",
        "Influencer outreach (4/mo)",
        "Dedicated strategist",
      ],
      cta: "Cast the spell",
      featured: true,
      angle: 0,
    },
    {
      name: "Sorcerer",
      sub: "for chains",
      price: "Custom",
      tag: "",
      blurb: "Multi-location chains and franchise clinics. Full agency, dedicated team.",
      features: [
        "Everything in Whizzard",
        "Multi-location campaigns",
        "Branding + web rebuild",
        "Ad films & TVCs",
        "Weekly strategy syncs",
        "Slack + 4-hour SLA",
      ],
      cta: "Talk to us",
      featured: false,
      angle: 1.5,
    },
  ];

  return (
    <section
      id="pricing"
      className="wz-section"
      style={{
        position: "relative",
        paddingTop: 120,
        paddingBottom: 120,
        background: WHIZZ.paperWarm,
      }}
    >
      <GridPaper color="rgba(74,30,138,0.06)" fade={false} />
      <div className="wz-doodle-decorative" style={{ position: "absolute", top: 60, right: "10%", opacity: 0.8 }}>
        <Doodle.potion size={70} />
      </div>

      <div className="wz-maxw" style={{ ...va.maxw, position: "relative", zIndex: 2 }}>
        <div style={{ textAlign: "center", marginBottom: 64 }}>
          <h2
            className="wz-section-h2"
            style={{
              fontFamily: "'Nunito', sans-serif",
              fontWeight: 900,
              fontSize: 64,
              color: WHIZZ.purpleDeep,
              margin: 0,
              lineHeight: 1,
              letterSpacing: "-0.02em",
            }}
          >
            Pick your <Highlight tilt={-2}>potion.</Highlight>
          </h2>
          <p
            style={{
              fontSize: 18,
              color: WHIZZ.purpleDeep,
              opacity: 0.75,
              marginTop: 20,
              fontWeight: 500,
            }}
          >
            No annual lock-ins. Cancel after the third month if it&apos;s not magic.
          </p>
        </div>

        <div
          className="wz-grid-3"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 24,
            alignItems: "stretch",
          }}
        >
          {tiers.map((t) => (
            <div
              key={t.name}
              className="wz-pricing-card"
              data-featured={t.featured ? "true" : "false"}
              style={{
                background: t.featured ? WHIZZ.purpleDeep : "#fff",
                color: t.featured ? "#fff" : WHIZZ.purpleDeep,
                border: `2.5px solid ${WHIZZ.purpleDeep}`,
                borderRadius: 20,
                padding: "36px 30px 30px",
                position: "relative",
                transform: `rotate(${t.angle}deg) ${t.featured ? "scale(1.04)" : ""}`,
                boxShadow: t.featured
                  ? `10px 10px 0 ${WHIZZ.orange}`
                  : `8px 8px 0 ${WHIZZ.purple}`,
                display: "flex",
                flexDirection: "column",
                zIndex: t.featured ? 2 : 1,
                transition: "transform 0.2s",
              }}
            >
              {t.featured && (
                <div
                  style={{
                    position: "absolute",
                    top: -16,
                    left: "50%",
                    transform: "translateX(-50%) rotate(-3deg)",
                  }}
                >
                  <Highlight tilt={0} size="0.85rem">
                    ★ most popular
                  </Highlight>
                </div>
              )}
              <div
                style={{
                  fontFamily: "'Nunito', sans-serif",
                  fontWeight: 900,
                  fontSize: 30,
                  lineHeight: 1,
                  marginBottom: 4,
                }}
              >
                {t.name}
              </div>
              <div
                style={{
                  fontSize: 12,
                  fontWeight: 700,
                  color: WHIZZ.orange,
                  textTransform: "uppercase",
                  letterSpacing: "0.12em",
                }}
              >
                {t.sub}
              </div>

              <div style={{ display: "flex", alignItems: "baseline", gap: 4, marginTop: 24 }}>
                <div style={{ fontSize: 52, fontWeight: 900, lineHeight: 1, letterSpacing: "-0.02em" }}>
                  {t.price}
                </div>
                <div style={{ fontSize: 16, fontWeight: 700, opacity: 0.7 }}>{t.tag}</div>
              </div>

              <p
                style={{
                  fontSize: 14.5,
                  lineHeight: 1.5,
                  opacity: t.featured ? 0.85 : 0.7,
                  margin: "20px 0 24px",
                  fontWeight: 500,
                }}
              >
                {t.blurb}
              </p>

              <div
                style={{
                  height: 1,
                  background: t.featured ? "rgba(255,255,255,0.15)" : "rgba(74,30,138,0.15)",
                  margin: "0 0 20px",
                }}
              />

              <ul
                style={{
                  listStyle: "none",
                  padding: 0,
                  margin: 0,
                  display: "grid",
                  gap: 12,
                  flex: 1,
                }}
              >
                {t.features.map((f) => (
                  <li
                    key={f}
                    style={{
                      display: "flex",
                      gap: 10,
                      fontSize: 14,
                      fontWeight: 600,
                      lineHeight: 1.4,
                    }}
                  >
                    <span
                      style={{
                        color: WHIZZ.orange,
                        fontSize: 16,
                        fontWeight: 900,
                        lineHeight: 1.2,
                      }}
                    >
                      ✦
                    </span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#cta"
                style={{
                  display: "block",
                  textAlign: "center",
                  padding: "16px",
                  borderRadius: 999,
                  marginTop: 28,
                  background: t.featured ? WHIZZ.orange : "transparent",
                  color: t.featured ? "#fff" : WHIZZ.purple,
                  border: t.featured ? "none" : `2.5px solid ${WHIZZ.purple}`,
                  textDecoration: "none",
                  fontWeight: 900,
                  fontSize: 15,
                  letterSpacing: "0.02em",
                }}
              >
                {t.cta} →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CtaA() {
  return (
    <section
      id="cta"
      className="wz-section"
      style={{ position: "relative", paddingTop: 120, paddingBottom: 80, background: WHIZZ.paper }}
    >
      <GridPaper />
      <div className="wz-doodle-decorative" style={{ position: "absolute", top: 80, left: "10%", opacity: 0.85 }}>
        <Doodle.hat size={90} rotate={-15} />
      </div>
      <div className="wz-doodle-decorative" style={{ position: "absolute", top: 100, right: "8%", opacity: 0.85 }}>
        <Doodle.sparkle size={36} color={WHIZZ.orange} fill rotate={20} />
      </div>
      <div className="wz-doodle-decorative" style={{ position: "absolute", bottom: 220, left: "8%", opacity: 0.7 }}>
        <Doodle.sparkle size={28} color={WHIZZ.purple} rotate={-10} />
      </div>

      <div className="wz-maxw" style={{ ...va.maxw, textAlign: "center", position: "relative", zIndex: 2 }}>
        <h2
          className="wz-cta-h2"
          style={{
            fontFamily: "'Nunito', sans-serif",
            fontWeight: 900,
            fontSize: 80,
            color: WHIZZ.purpleDeep,
            margin: 0,
            lineHeight: 0.98,
            letterSpacing: "-0.02em",
          }}
        >
          Ready to make
          <br />
          some <Highlight tilt={-3}>magic?</Highlight>
        </h2>
        <p
          style={{
            fontSize: 20,
            color: WHIZZ.purpleDeep,
            opacity: 0.78,
            maxWidth: 600,
            margin: "32px auto 0",
            fontWeight: 500,
          }}
        >
          30-minute strategy call. No pitch deck, no obligation. We&apos;ll audit your current funnel and tell
          you exactly what we&apos;d change.
        </p>
        <a
          href="#"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 14,
            marginTop: 44,
            background: WHIZZ.orange,
            color: "#fff",
            padding: "22px 44px",
            borderRadius: 999,
            textDecoration: "none",
            fontWeight: 900,
            fontSize: 20,
            boxShadow: `0 10px 0 ${WHIZZ.orangeDeep}`,
            transition: "all 0.15s",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "translateY(-3px)";
            e.currentTarget.style.boxShadow = `0 13px 0 ${WHIZZ.orangeDeep}`;
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = `0 10px 0 ${WHIZZ.orangeDeep}`;
          }}
        >
          Book a free strategy call
          <span style={{ fontSize: 24 }}>→</span>
        </a>
        <div
          style={{
            marginTop: 18,
            fontSize: 13,
            color: WHIZZ.purpleDeep,
            opacity: 0.6,
            fontWeight: 600,
          }}
        >
          Or email <span style={{ color: WHIZZ.purple, fontWeight: 800 }}>spells@whizzcom.in</span> · We reply
          in &lt; 4 hours
        </div>
      </div>

      <div
        className="wz-maxw wz-footer"
        style={{
          ...va.maxw,
          marginTop: 100,
          paddingTop: 40,
          borderTop: `2px dashed ${WHIZZ.purple}`,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 20,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <WhizzLogo size={32} withWordmark={false} />
          <div style={{ fontSize: 13, color: WHIZZ.purpleDeep, opacity: 0.7, fontWeight: 600 }}>
            © 2026 Whizzcom Media Works · Made in Chennai with ✦
          </div>
        </div>
        <div style={{ display: "flex", gap: 24, fontSize: 14, fontWeight: 700 }}>
          {["Instagram", "LinkedIn", "Behance", "Privacy"].map((l) => (
            <a key={l} href="#" style={{ color: WHIZZ.purple, textDecoration: "none" }}>
              {l}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Landing() {
  return (
    <div style={va.page}>
      <NavA />
      <HeroA />
      <ServicesA />
      <CaseStudyA />
      <TestimonialA />
      <PricingA />
      <CtaA />
    </div>
  );
}
