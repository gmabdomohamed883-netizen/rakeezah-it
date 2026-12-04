"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Network, Headphones, Server, ShieldCheck, Cloud, Database, Check, Menu, Globe2, Sparkles, ClipboardCheck, LockKeyhole, Activity } from "lucide-react";

const services = [
  { icon: Headphones, title: "Help Desk & IT Support", ar: "الدعم الفني ومكتب المساعدة", desc: "Responsive technical support, troubleshooting and device management.", arDesc: "دعم فني وحل المشكلات وإدارة أجهزة الموظفين." },
  { icon: Server, title: "System Administration", ar: "إدارة الأنظمة والخوادم", desc: "Windows Server, Active Directory, user access and maintenance.", arDesc: "إدارة Windows Server وActive Directory وصلاحيات المستخدمين." },
  { icon: Network, title: "Network Solutions", ar: "حلول الشبكات", desc: "Network design, routing, switching, Wi-Fi and VPN connectivity.", arDesc: "تصميم الشبكات وإدارة أجهزة التوجيه والتحويل والاتصال." },
  { icon: ShieldCheck, title: "Cybersecurity", ar: "الأمن السيبراني", desc: "Security reviews, firewall configuration and endpoint protection.", arDesc: "مراجعة الأمان وإعداد الجدران النارية وحماية الأجهزة." },
  { icon: Cloud, title: "Cloud & Microsoft 365", ar: "الحوسبة السحابية ومايكروسوفت 365", desc: "Cloud adoption, email configuration and Microsoft 365 support.", arDesc: "الخدمات السحابية وإعداد البريد ودعم Microsoft 365." },
  { icon: Database, title: "Backup & Recovery", ar: "النسخ الاحتياطي واستعادة البيانات", desc: "Backup planning, recovery testing and data protection.", arDesc: "خطط النسخ الاحتياطي واختبار الاستعادة وحماية البيانات." }
];

export default function Home() {
  const [arabic, setArabic] = useState(false);
  const t = (en: string, ar: string) => arabic ? ar : en;
  return <main className={arabic ? "rtl" : ""}>
    <header className="shell topbar">
      <Link href="/" className="brand"><span className="brandmark"><Network size={22}/></span><span>RAKEEZAH IT<small>TECHNOLOGY & IT SOLUTIONS</small></span></Link>
      <nav className="nav">
        <a href="#services">{t("Services","الخدمات")}</a><a href="#how">{t("How it works","كيف نعمل")}</a><Link href="/assessment">{t("IT Assessment","تقييم احتياجاتك")}</Link><a href="#contact">{t("Contact","تواصل معنا")}</a>
      </nav>
      <div className="actions"><button className="lang" onClick={()=>setArabic(!arabic)}><Globe2 size={14} style={{verticalAlign:"middle",marginRight:6}}/>{arabic ? "EN" : "عربي"}</button><Link className="btn" href="/assessment">{t("Get Started","ابدأ الآن")} <ArrowRight size={15}/></Link></div>
      <span className="mobile-only"><Menu/></span>
    </header>

    <section className="hero shell">
      <div className="hero-grid">
        <div>
          <div className="eyebrow"><span className="dot"/>{t("IT SERVICES FOR AMBITIOUS BUSINESSES","حلول تقنية للشركات الطموحة")}</div>
          <h1>{t("Technology that","تكنولوجيا تدعم")} <span>{t("keeps business","استمرارية")} </span>{t("moving forward.","أعمالك.")}</h1>
          <p className="lead">{t("From everyday IT support to networks, infrastructure and security — Rakeezah IT helps your business work smarter and stay connected.","من الدعم الفني اليومي إلى الشبكات والبنية التحتية والأمان — تساعدك Rakeezah IT على تشغيل أعمالك بكفاءة واتصال مستمر.")}</p>
          <div className="hero-buttons"><Link className="btn" href="/assessment">{t("Find Your IT Solution","اكتشف احتياجاتك التقنية")} <ArrowRight size={16}/></Link><a className="btn secondary" href="#services">{t("Explore Services","استكشف الخدمات")}</a></div>
          <div className="trust"><div><strong>360°</strong>{t("IT perspective","رؤية تقنية متكاملة")}</div><div><strong>On-site</strong>{t("& remote support","دعم ميداني وعن بُعد")}</div><div><strong>SMB</strong>{t("focused","للشركات الصغيرة والمتوسطة")}</div></div>
        </div>
        <div className="visual">
          <div className="visual-head"><span>RAKEEZAH / INFRASTRUCTURE</span><span className="status">● SYSTEM READY</span></div>
          <div className="network-art"><div className="orbit"><div className="core"><Network size={38}/></div><span className="node n1"><Server size={18}/></span><span className="node n2"><ShieldCheck size={18}/></span><span className="node n3"><Cloud size={18}/></span><span className="node n4"><Database size={18}/></span></div></div>
          <div className="mini-stats"><div className="mini-stat"><b>IT</b><span>SUPPORT</span></div><div className="mini-stat"><b>NET</b><span>NETWORKS</span></div><div className="mini-stat"><b>SEC</b><span>SECURITY</span></div></div>
        </div>
      </div>
    </section>

    <section className="section shell" id="services">
      <div className="section-head"><div className="kicker">{t("WHAT WE DO","خدماتنا")}</div><h2>{t("IT services built around your business","خدمات تقنية تناسب احتياجات أعمالك")}</h2><p>{t("Choose a service or tell us what is challenging your team. We will help you identify a practical next step.","اختر الخدمة التي تحتاجها أو أخبرنا بالتحديات التي تواجه فريقك لنساعدك في تحديد الخطوة المناسبة.")}</p></div>
      <div className="cards">{services.map((s,i)=>{const Icon=s.icon;return <article className="card" key={s.title}><div className="iconbox"><Icon size={21}/></div><h3>{t(s.title,s.ar)}</h3><p>{t(s.desc,s.arDesc)}</p><Link className="textlink" href="/services">{t("Explore service","اكتشف الخدمة")} <ArrowRight size={13} style={{verticalAlign:"middle"}}/></Link></article>})}</div>
    </section>

    <section className="section shell">
      <div className="split">
        <div><div className="kicker">{t("A CLEARER WAY TO GET IT HELP","طريقة أوضح للحصول على الدعم")}</div><h2>{t("Not sure what your business needs?","مش متأكد شركتك محتاجة إيه؟")}</h2><p className="muted">{t("You do not need to know the technical terms. Answer a few simple questions about your business and current challenges to receive an initial list of relevant services.","مش لازم تكون خبير تكنولوجيا. جاوب عن أسئلة بسيطة تخص شركتك والمشاكل الحالية، واحصل على قائمة مبدئية بالخدمات المناسبة.")}</p><div className="feature-list"><div className="feature"><span className="check"><Check size={15}/></span><div><b>{t("Understand your IT needs","حدد احتياجاتك التقنية")}</b><p>{t("Describe your setup, team size and challenges.","وضح طبيعة البنية التحتية وعدد الموظفين والتحديات.")}</p></div></div><div className="feature"><span className="check"><Check size={15}/></span><div><b>{t("Get service recommendations","احصل على ترشيحات للخدمات")}</b><p>{t("See which service areas may deserve attention first.","اعرف الخدمات التي قد تحتاج إلى اهتمام أولاً.")}</p></div></div></div><div style={{marginTop:25}}><Link className="btn" href="/assessment">{t("Start IT Assessment","ابدأ تقييم احتياجاتك")} <ArrowRight size={15}/></Link></div></div>
        <div className="assessment-box"><div className="eyebrow"><Sparkles size={14}/> {t("IT NEEDS DISCOVERY","اكتشاف الاحتياجات التقنية")}</div><h3>{t("A smarter first step.","خطوة أولى أكثر ذكاءً.")}</h3><p>{t("A short guided assessment can help organize your requirements before a technical consultation. Recommendations are preliminary and should be validated by an IT professional.","تقييم مبدئي يساعد في تنظيم احتياجاتك قبل الاستشارة الفنية. يجب مراجعة التوصيات بواسطة متخصص قبل اعتماد أي تنفيذ.")}</p><div className="feature-list"><div className="feature"><span className="check"><ClipboardCheck size={15}/></span><div><b>{t("Business profile","بيانات الشركة")}</b><p>{t("Company size and infrastructure","حجم الشركة والبنية التحتية")}</p></div></div><div className="feature"><span className="check"><Activity size={15}/></span><div><b>{t("Challenges and priorities","المشاكل والأولويات")}</b><p>{t("Identify areas that need attention","تحديد المجالات التي تحتاج إلى اهتمام")}</p></div></div><div className="feature"><span className="check"><LockKeyhole size={15}/></span><div><b>{t("Human-reviewed next steps","خطوات تراجعها الإدارة الفنية")}</b><p>{t("No automatic technical changes","لا يتم تنفيذ تغييرات تقنية تلقائياً")}</p></div></div></div></div>
      </div>
    </section>

    <section className="section shell" id="how"><div className="section-head"><div className="kicker">{t("HOW IT WORKS","كيف نعمل")}</div><h2>{t("From challenge to a clear plan","من المشكلة إلى خطة واضحة")}</h2></div><div className="steps">{[{n:"01",h:"Tell us about your business",a:"عرفنا على شركتك" ,p:"Share your company profile and IT setup.",pa:"شاركنا بيانات الشركة والبنية التقنية."},{n:"02",h:"Describe the challenge",a:"حدد التحدي",p:"Select the issues affecting your work.",pa:"اختر المشاكل التي تؤثر على العمل."},{n:"03",h:"Review recommendations",a:"راجع المقترحات",p:"Receive an initial service recommendation.",pa:"احصل على ترشيحات مبدئية للخدمات."},{n:"04",h:"Talk to our team",a:"تواصل مع فريقنا",p:"Discuss scope, timing and a quotation.",pa:"ناقش نطاق العمل والوقت وعرض السعر."}].map(x=><div className="step" key={x.n}><span className="kicker">{x.n}</span><strong>{t(x.h,x.a)}</strong><p>{t(x.p,x.pa)}</p></div>)}</div></section>

    <section className="shell section" id="contact"><div className="cta"><div><h2>{t("Let's make IT work for you.","خلّي التكنولوجيا تشتغل لصالحك.")}</h2><p>{t("Start with a conversation about your business needs.","ابدأ بمناقشة احتياجات شركتك التقنية.")}</p></div><Link href="/assessment" className="btn">{t("Request a consultation","اطلب استشارة")} <ArrowRight size={15}/></Link></div></section>
    <footer className="footer"><div className="shell footer-inner"><div className="brand"><span className="brandmark"><Network size={20}/></span><span>RAKEEZAH IT<small>TECHNOLOGY & IT SOLUTIONS</small></span></div><span>© {new Date().getFullYear()} Rakeezah IT. {t("All rights reserved.","جميع الحقوق محفوظة.")}</span><span>{t("Egypt · IT Services","مصر · خدمات تقنية المعلومات")}</span></div></footer>
  </main>;
}
