const styles = `
  * { margin: 0; padding: 0; box-sizing: border-box; }

  body { font-family: sans-serif; }

  /* NAVBAR */
  .nav {
    position: fixed; top: 0; left: 0; right: 0;
    height: 64px; background: white;
    border-bottom: 1px solid #e5e7eb;
    display: flex; align-items: center;
    justify-content: space-between; padding: 0 6%;
    z-index: 100;
  }
  .nav-logo { font-size: 1.3rem; font-weight: 700; color: #1a4080; }
  .nav-logo span { color: #2563eb; }
  .nav-btn {
    background: #2563eb; color: white; border: none;
    padding: 10px 20px; border-radius: 8px;
    font-size: .9rem; cursor: pointer;
  }

  /* HERO */
  .hero {
    min-height: 100vh; background: #eff6ff;
    display: flex; align-items: center;
    justify-content: center; text-align: center;
    padding: 80px 20px 0;
  }
  .hero h1 { font-size: 3rem; color: #0f2547; margin-bottom: 1rem; }
  .hero p { font-size: 1.1rem; color: #6b7280; margin-bottom: 2rem; }
  .btn {
    background: #2563eb; color: white; border: none;
    padding: 14px 32px; font-size: 1rem;
    border-radius: 10px; cursor: pointer;
  }

  /* FEATURES */
  .features { padding: 80px 6%; background: white; text-align: center; }
  .features h2 { font-size: 2rem; color: #0f2547; margin-bottom: 2.5rem; }
  .features-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
    gap: 1.5rem; max-width: 900px; margin: 0 auto;
  }
  .card {
    background: #f3f4f6; border-radius: 12px;
    padding: 2rem; text-align: right;
  }
  .card-icon { font-size: 2rem; margin-bottom: 1rem; }
  .card h3 { font-size: 1.1rem; color: #0f2547; margin-bottom: .5rem; }
  .card p { font-size: .93rem; color: #6b7280; line-height: 1.6; }

  /* ABOUT */
  .about {
    padding: 80px 6%; background: #0f2547;
    color: white; text-align: center;
  }
  .about h2 { font-size: 2rem; margin-bottom: 1rem; }
  .about p { font-size: 1rem; color: rgba(255,255,255,.7); max-width: 560px; margin: 0 auto 2.5rem; line-height: 1.75; }
  .stats {
    display: flex; justify-content: center;
    gap: 2rem; flex-wrap: wrap;
  }
  .stat {
    background: rgba(255,255,255,.08);
    border: 1px solid rgba(255,255,255,.12);
    border-radius: 12px; padding: 1.5rem 2rem;
  }
  .stat-number { font-size: 2rem; font-weight: 700; color: #3b82f6; }
  .stat-label { font-size: .85rem; color: rgba(255,255,255,.6); margin-top: .3rem; }

  /* FOOTER */
  .footer {
    background: #0f2547;
    border-top: 1px solid rgba(255,255,255,.08);
    padding: 1.5rem 6%;
    display: flex; align-items: center;
    justify-content: space-between; flex-wrap: wrap; gap: 1rem;
  }
  .footer-logo { font-size: 1.1rem; font-weight: 700; color: white; }
  .footer-logo span { color: #3b82f6; }
  .footer p { font-size: .83rem; color: rgba(255,255,255,.4); }

  /* RESPONSIVE */
  @media (max-width: 600px) {
    .hero h1 { font-size: 2rem; }
    .stats { flex-direction: column; align-items: center; }
    .footer { flex-direction: column; text-align: center; }
  }
`;

const features = [
  {
    icon: "⚡",
    title: "أداء عالي السرعة",
    desc: "معالجة فورية لجميع عملياتك اليومية بدون تأخير.",
  },
  {
    icon: "🔒",
    title: "حماية متكاملة",
    desc: "تشفير عالمي يضمن أمان بياناتك في كل لحظة.",
  },
  {
    icon: "🎯",
    title: "واجهة بديهية",
    desc: "تصميم سلس يجعل كل شخص محترفاً بدون تدريب.",
  },
];

export default function App() {
  return (
    <>
      <style>{styles}</style>

      {/* NAVBAR */}
      <nav className="nav">
        <div className="nav-logo">
          nova<span>.</span>
        </div>
        <button className="nav-btn">ابدأ مجاناً</button>
      </nav>

      <main dir="rtl">
        {/* HERO */}
        <section className="hero">
          <div>
            <h1>حلول ذكية لأعمال أسرع</h1>
            <p>منصة واحدة تجمع كل أدواتك في مكان واحد</p>
            <button className="btn">ابدأ مجاناً ←</button>
          </div>
        </section>

        {/* FEATURES */}
        <section className="features">
          <h2>لماذا نوفا؟</h2>
          <div className="features-grid">
            {features.map((f) => (
              <div className="card" key={f.title}>
                <div className="card-icon">{f.icon}</div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ABOUT */}
        <section className="about">
          <h2>من نحن</h2>
          <p>
            نوفا منصة متكاملة تساعد الفرق والشركات على العمل بذكاء أكبر. نؤمن أن
            التكنولوجيا يجب أن تخدم الإنسان.
          </p>
          <div className="stats">
            <div className="stat">
              <div className="stat-number">+١٢ك</div>
              <div className="stat-label">مستخدم نشط</div>
            </div>
            <div className="stat">
              <div className="stat-number">٩٩.٩٪</div>
              <div className="stat-label">وقت تشغيل</div>
            </div>
            <div className="stat">
              <div className="stat-number">٤.٩★</div>
              <div className="stat-label">تقييم المستخدمين</div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-logo">
          nova<span>.</span>
        </div>
        <p>© 2025 Nova App. جميع الحقوق محفوظة.</p>
      </footer>
    </>
  );
}
