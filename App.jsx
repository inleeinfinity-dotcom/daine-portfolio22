import React, { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  Link as LinkIcon,
  Plus,
  Trash2,
  Briefcase,
  LineChart,
  Newspaper,
  User,
  Search,
  ExternalLink,
  Save,
  LogIn,
  LogOut,
  ShieldCheck,
  Image as ImageIcon,
  Loader2,
  AlertTriangle,
} from "lucide-react";
import { initializeApp } from "firebase/app";
import {
  getAuth,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
} from "firebase/auth";
import {
  doc,
  getDoc,
  getFirestore,
  onSnapshot,
  serverTimestamp,
  setDoc,
} from "firebase/firestore";

const DEFAULT_DATA = {
  profile: {
    name: "이다인",
    title: "WM · 연금 · 금융마케팅 포트폴리오",
    tagline:
      "운용사 연금/WM 마케팅 실무, 데이터 기반 상품 분석, 핀테크 MBA 경험을 바탕으로 고객의 미래 자산관리 고민을 콘텐츠와 솔루션으로 풀어내고자 합니다.",
    email: "in.leeinfinity@gmail.com",
    phone: "010-0000-0000",
    location: "Seoul, Korea",
    links: [
      { label: "LinkedIn", url: "" },
      { label: "Notion", url: "" },
      { label: "GitHub", url: "" },
    ],
  },
  intro: [
    {
      title: "나에 대한 소개",
      body:
        "미디어 전공에서 금융·데이터·핀테크 분야로 확장해온 지원자입니다. 자문사, 증권사 리서치, 자산운용사 경험을 통해 금융상품을 이해하고 이를 고객과 판매사가 이해하기 쉬운 언어로 전달하는 역량을 쌓았습니다.",
    },
    {
      title: "핵심 역량",
      body:
        "펀드 제안서, 카드뉴스, 리플렛, 투자광고 시안 제작 경험과 Bloomberg, 펀드스퀘어, 펀드닥터 등 데이터 기반 분석 경험을 보유하고 있습니다.",
    },
  ],
  records: [
    {
      period: "2026",
      title: "연금/WM 마케팅 실무",
      org: "자산운용사",
      body:
        "펀드 제안서, 카드뉴스, 리플렛, 판매사 대응자료, 강의자료 보조 등 연금 및 WM 채널 대상 마케팅 자료를 제작했습니다.",
    },
    {
      period: "2024 - 현재",
      title: "핀테크 MBA",
      org: "성균관대학교",
      body:
        "재무관리, 딥러닝과 금융, 블록체인, 데이터 기반 투자분석을 학습하며 금융 실무와 기술을 연결하는 관점을 키웠습니다.",
    },
    {
      period: "이전 경력",
      title: "리서치·자문사·미디어 경험",
      org: "증권사 / 투자자문사 / 방송·홍보",
      body:
        "리서치 데이터 조사, 포트폴리오 운영 지원, 컴플라이언스 문서, 매뉴얼 작성, 콘텐츠 제작 경험을 통해 분석력과 커뮤니케이션 역량을 축적했습니다.",
    },
  ],
  issues: [
    {
      tag: "퇴직연금",
      title: "디폴트옵션과 실적배당형 확대",
      body:
        "DC·IRP 가입자의 방치자금을 줄이고 장기 수익률을 개선하기 위해 TDF, BF, 인컴형 상품 등 위험도별 포트폴리오 제안 역량이 중요해지고 있습니다.",
    },
    {
      tag: "WM",
      title: "은행·증권·운용사 간 연금 머니무브",
      body:
        "원리금보장형 중심에서 ETF, TDF, 월지급식, 인컴형 상품으로 수요가 확장되면서 사업자별 상품 라인업과 상담 역량이 차별화 요소가 되고 있습니다.",
    },
    {
      tag: "디지털자산",
      title: "디지털자산의 제도권 편입 가능성",
      body:
        "현물 ETF, 토큰화 펀드, 스테이블코인, CBDC 논의가 확대되며 장기적으로 연금·WM 포트폴리오에서 대체자산 관점의 리서치가 필요해지고 있습니다.",
    },
  ],
  portfolio: [
    {
      category: "카드뉴스",
      title: "코스닥 액티브 펀드 카드뉴스",
      body:
        "바이오, IT, 신성장 섹터와 EPS 성장성을 중심으로 코스닥 시장의 초과수익 기회를 설명한 콘텐츠입니다.",
      url: "",
      imageUrl: "",
    },
    {
      category: "리플렛",
      title: "연금 계좌용 펀드 요약 리플렛",
      body:
        "투자 포인트, 위험요인, 성과지표, 활용 가능한 계좌를 간결하게 정리한 판매사·고객용 요약자료입니다.",
      url: "",
      imageUrl: "",
    },
    {
      category: "리서치",
      title: "WM 및 연금 이슈 정리 노트",
      body:
        "디폴트옵션, 실물이전, 기금형 퇴직연금, 시니어 WM, 연금 대시보드 등 주요 이슈를 정리한 자료입니다.",
      url: "",
      imageUrl: "",
    },
  ],
};

const firebaseConfig = {
  apiKey: "AIzaSyDpqUAvlpTdp30Zs894C9IhMH-VXorjtyI",
  authDomain: "daine-portfolio.firebaseapp.com",
  projectId: "daine-portfolio",
  storageBucket: "daine-portfolio.firebasestorage.app",
  messagingSenderId: "877867692196",
  appId: "1:877867692196:web:5a9c40cac098ddefd6b631",
  measurementId: "G-0LV8ZJXJ97",
};

const ADMIN_EMAIL = "in.leeinfinity@gmail.com";
const COLLECTION_NAME = "portfolio";
const DOCUMENT_ID = "main";
const isFirebaseConfigured = Object.values(firebaseConfig).every(Boolean);

const app = isFirebaseConfigured ? initializeApp(firebaseConfig) : null;
const auth = app ? getAuth(app) : null;
const db = app ? getFirestore(app) : null;

function Field({ label, value, onChange, textarea = false, placeholder = "", type = "text" }) {
  return (
    <label className="block">
      <span className="mb-1 block text-xs font-medium text-slate-500">{label}</span>
      {textarea ? (
        <textarea
          value={value || ""}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          rows={4}
          className="w-full rounded-2xl border border-slate-200 bg-white/80 px-4 py-3 text-sm outline-none transition focus:border-slate-400 focus:ring-4 focus:ring-slate-100"
        />
      ) : (
        <input
          value={value || ""}
          type={type}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full rounded-2xl border border-slate-200 bg-white/80 px-4 py-3 text-sm outline-none transition focus:border-slate-400 focus:ring-4 focus:ring-slate-100"
        />
      )}
    </label>
  );
}

function SectionTitle({ icon: Icon, eyebrow, title, description }) {
  return (
    <div className="mb-6 flex items-start gap-3">
      <div className="rounded-2xl bg-slate-900 p-3 text-white shadow-sm">
        <Icon size={20} />
      </div>
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">{eyebrow}</p>
        <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-950">{title}</h2>
        {description && <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">{description}</p>}
      </div>
    </div>
  );
}

function Card({ children, className = "" }) {
  return <div className={`rounded-[2rem] border border-slate-200 bg-white/80 p-6 shadow-sm backdrop-blur ${className}`}>{children}</div>;
}

function EmptyState({ text }) {
  return <div className="rounded-3xl border border-dashed border-slate-300 p-8 text-center text-sm text-slate-500">{text}</div>;
}

function StatusBanner({ type = "info", children }) {
  const style =
    type === "error"
      ? "border-rose-200 bg-rose-50 text-rose-800"
      : type === "success"
        ? "border-emerald-200 bg-emerald-50 text-emerald-800"
        : "border-amber-200 bg-amber-50 text-amber-900";

  return (
    <div className={`mb-6 rounded-[1.5rem] border p-4 text-sm leading-6 ${style}`}>
      {children}
    </div>
  );
}

function useHashRoute() {
  const [route, setRoute] = useState(window.location.hash || "#/public");

  useEffect(() => {
    const onHashChange = () => setRoute(window.location.hash || "#/public");
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  return route;
}

function PublicSite({ data }) {
  const [query, setQuery] = useState("");

  const filteredPortfolio = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return data.portfolio;
    return data.portfolio.filter((item) =>
      [item.category, item.title, item.body].join(" ").toLowerCase().includes(q)
    );
  }, [data.portfolio, query]);

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,#e2e8f0,transparent_35%),linear-gradient(180deg,#f8fafc,#eef2f7)] text-slate-900">
      <div className="mx-auto max-w-6xl px-5 py-8 md:py-12">
        <header className="sticky top-4 z-20 mb-8 rounded-[2rem] border border-white/70 bg-white/75 px-5 py-4 shadow-sm backdrop-blur-xl">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-slate-400">Personal Portfolio</p>
              <h1 className="mt-1 text-xl font-black tracking-tight text-slate-950 md:text-2xl">{data.profile.name}</h1>
            </div>
            <nav className="flex flex-wrap gap-2 text-sm font-semibold text-slate-600">
              <a href="#intro" className="rounded-2xl px-3 py-2 hover:bg-slate-100">소개</a>
              <a href="#records" className="rounded-2xl px-3 py-2 hover:bg-slate-100">기록</a>
              <a href="#issues" className="rounded-2xl px-3 py-2 hover:bg-slate-100">연금 이슈</a>
              <a href="#portfolio" className="rounded-2xl px-3 py-2 hover:bg-slate-100">포트폴리오</a>
              <a href="#/admin" className="rounded-2xl border border-slate-200 bg-white px-3 py-2 text-slate-500 hover:text-slate-950">Admin</a>
            </nav>
          </div>
        </header>

        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="grid gap-6 md:grid-cols-[1.25fr_0.75fr]"
        >
          <Card className="overflow-hidden p-0">
            <div className="relative p-8 md:p-10">
              <div className="absolute right-8 top-8 hidden h-28 w-28 rounded-full bg-slate-900/5 md:block" />
              <p className="mb-4 inline-flex rounded-full bg-slate-950 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-white">
                WM · Pension · Fintech
              </p>
              <h2 className="max-w-3xl text-4xl font-black tracking-tight text-slate-950 md:text-6xl">{data.profile.title}</h2>
              <p className="mt-6 max-w-2xl text-base leading-8 text-slate-600 md:text-lg">{data.profile.tagline}</p>
            </div>
          </Card>

          <Card>
            <h3 className="mb-4 text-lg font-bold">Contact</h3>
            <div className="space-y-4 text-sm text-slate-600">
              <a className="flex items-center gap-3 hover:text-slate-950" href={`mailto:${data.profile.email}`}>
                <Mail size={17} /> {data.profile.email}
              </a>
              <div className="flex items-center gap-3">
                <Phone size={17} /> {data.profile.phone}
              </div>
              <div className="flex items-center gap-3">
                <LinkIcon size={17} /> {data.profile.location}
              </div>
              <div className="flex flex-wrap gap-2 pt-2">
                {data.profile.links.filter((l) => l.label).map((link, index) => (
                  <a
                    key={index}
                    href={link.url || "#"}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded-full border border-slate-200 px-3 py-1.5 text-xs font-semibold hover:bg-slate-50"
                  >
                    {link.label} <ExternalLink size={12} />
                  </a>
                ))}
              </div>
            </div>
          </Card>
        </motion.section>

        <section id="intro" className="mt-14 scroll-mt-28">
          <SectionTitle
            icon={User}
            eyebrow="Category 01"
            title="나에 대한 소개"
            description="지원자 소개, 강점, 커리어 방향성을 정리하는 영역입니다."
          />
          <div className="grid gap-4 md:grid-cols-2">
            {data.intro.map((item, index) => (
              <Card key={index}>
                <h3 className="text-lg font-bold">{item.title}</h3>
                <p className="mt-3 leading-7 text-slate-600">{item.body}</p>
              </Card>
            ))}
          </div>
        </section>

        <section id="records" className="mt-14 scroll-mt-28">
          <SectionTitle
            icon={Briefcase}
            eyebrow="Category 02"
            title="지금까지 한 것들 기록"
            description="경력, 프로젝트, 학습, 세미나, 실무 경험을 타임라인으로 보여주는 영역입니다."
          />
          <div className="space-y-4">
            {data.records.map((item, index) => (
              <Card key={index}>
                <div className="grid gap-2 md:grid-cols-[160px_1fr] md:gap-6">
                  <div>
                    <p className="text-sm font-black text-slate-950">{item.period}</p>
                    <p className="mt-1 text-xs font-semibold text-slate-400">{item.org}</p>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold">{item.title}</h3>
                    <p className="mt-2 leading-7 text-slate-600">{item.body}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>

        <section id="issues" className="mt-14 scroll-mt-28">
          <SectionTitle
            icon={LineChart}
            eyebrow="Category 03"
            title="WM 및 연금 이슈 정리"
            description="퇴직연금, 디폴트옵션, 시니어 WM, 디지털자산, 상품 트렌드 등 관심 이슈를 정리하는 영역입니다."
          />
          <div className="grid gap-4 md:grid-cols-3">
            {data.issues.map((item, index) => (
              <Card key={index}>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600">{item.tag}</span>
                <h3 className="mt-4 text-lg font-bold">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{item.body}</p>
              </Card>
            ))}
          </div>
        </section>

        <section id="portfolio" className="mt-14 scroll-mt-28">
          <SectionTitle
            icon={Newspaper}
            eyebrow="Category 04"
            title="카드뉴스 · 포트폴리오 기록"
            description="카드뉴스, 리플렛, 보고서, 발표자료, 이미지 링크를 모아두는 영역입니다."
          />
          <div className="mb-5 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div className="relative w-full md:max-w-md">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={17} />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="포트폴리오 검색"
                className="w-full rounded-2xl border border-slate-200 bg-white px-11 py-3 text-sm outline-none transition focus:border-slate-400 focus:ring-4 focus:ring-slate-100"
              />
            </div>
          </div>

          {filteredPortfolio.length === 0 ? (
            <EmptyState text="검색 결과가 없습니다." />
          ) : (
            <div className="grid gap-4 md:grid-cols-3">
              {filteredPortfolio.map((item, index) => (
                <Card key={`${item.title}-${index}`} className="min-h-[260px] overflow-hidden">
                  {item.imageUrl ? (
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      className="mb-5 h-40 w-full rounded-[1.5rem] object-cover"
                    />
                  ) : (
                    <div className="mb-5 flex h-28 items-end rounded-[1.5rem] bg-gradient-to-br from-slate-100 to-slate-200 p-4">
                      <span className="rounded-full bg-white/80 px-3 py-1 text-xs font-bold text-slate-600 shadow-sm">{item.category}</span>
                    </div>
                  )}
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600">{item.category}</span>
                  <h3 className="mt-4 text-lg font-bold">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{item.body}</p>
                  {item.url && (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-slate-950 hover:underline"
                    >
                      자료 보기 <ExternalLink size={15} />
                    </a>
                  )}
                </Card>
              ))}
            </div>
          )}
        </section>

        <footer className="mt-16 border-t border-slate-200 py-8 text-center text-xs text-slate-400">
          © {new Date().getFullYear()} {data.profile.name}. WM · Pension · Fintech Portfolio.
        </footer>
      </div>
    </main>
  );
}

function AdminLogin({ onLogin, error, loading }) {
  return (
    <main className="min-h-screen bg-slate-950 px-5 py-10 text-white">
      <div className="mx-auto flex min-h-[80vh] max-w-md items-center">
        <Card className="w-full border-slate-800 bg-white p-8 text-slate-950">
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-2xl bg-slate-950 p-3 text-white">
              <ShieldCheck size={22} />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400">Admin</p>
              <h1 className="text-2xl font-black">관리자 로그인</h1>
            </div>
          </div>
          {!isFirebaseConfigured && (
            <StatusBanner type="error">
              Firebase 설정값이 아직 완전히 연결되지 않았습니다. firebaseConfig 값을 확인해주세요.
            </StatusBanner>
          )}
          {error && <StatusBanner type="error">{error}</StatusBanner>}
          <div className="grid gap-4">
            <StatusBanner>
              비밀번호를 따로 만들 필요 없이 Google 계정으로 로그인합니다. 관리자 이메일은 {ADMIN_EMAIL}입니다.
            </StatusBanner>
            <button
              onClick={onLogin}
              disabled={loading || !isFirebaseConfigured}
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-slate-950 px-4 py-3 text-sm font-bold text-white disabled:cursor-not-allowed disabled:bg-slate-400"
            >
              {loading ? <Loader2 className="animate-spin" size={17} /> : <LogIn size={17} />} Google로 로그인
            </button>
            <a href="#/public" className="text-center text-sm font-semibold text-slate-500 hover:text-slate-950">
              공개 사이트로 돌아가기
            </a>
          </div>
        </Card>
      </div>
    </main>
  );
}

function AdminEditor({ data, setData, onSave, onLogout, user, saving, saveMessage, saveError }) {
  const updateProfile = (key, value) => {
    setData((prev) => ({ ...prev, profile: { ...prev.profile, [key]: value } }));
  };

  const updateProfileLink = (index, key, value) => {
    setData((prev) => {
      const links = [...prev.profile.links];
      links[index] = { ...links[index], [key]: value };
      return { ...prev, profile: { ...prev.profile, links } };
    });
  };

  const addProfileLink = () => {
    setData((prev) => ({
      ...prev,
      profile: {
        ...prev.profile,
        links: [...prev.profile.links, { label: "새 링크", url: "" }],
      },
    }));
  };

  const removeProfileLink = (index) => {
    setData((prev) => ({
      ...prev,
      profile: {
        ...prev.profile,
        links: prev.profile.links.filter((_, i) => i !== index),
      },
    }));
  };

  const addItem = (section, item) => {
    setData((prev) => ({ ...prev, [section]: [...prev[section], item] }));
  };

  const updateItem = (section, index, key, value) => {
    setData((prev) => {
      const next = [...prev[section]];
      next[index] = { ...next[index], [key]: value };
      return { ...prev, [section]: next };
    });
  };

  const removeItem = (section, index) => {
    setData((prev) => ({ ...prev, [section]: prev[section].filter((_, i) => i !== index) }));
  };

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,#e2e8f0,transparent_35%),linear-gradient(180deg,#f8fafc,#eef2f7)] text-slate-900">
      <div className="mx-auto max-w-6xl px-5 py-8 md:py-12">
        <header className="sticky top-4 z-20 mb-8 rounded-[2rem] border border-white/70 bg-white/80 px-5 py-4 shadow-sm backdrop-blur-xl">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-slate-400">Admin Dashboard</p>
              <h1 className="mt-1 text-xl font-black tracking-tight text-slate-950 md:text-2xl">포트폴리오 수정</h1>
              <p className="mt-1 text-xs text-slate-500">로그인 계정: {user?.email}</p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <a href="#/public" className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold shadow-sm">
                공개 페이지 보기
              </a>
              <button
                onClick={onSave}
                disabled={saving}
                className="inline-flex items-center gap-2 rounded-2xl bg-slate-950 px-4 py-2 text-sm font-semibold text-white shadow-sm disabled:cursor-not-allowed disabled:bg-slate-400"
              >
                {saving ? <Loader2 className="animate-spin" size={16} /> : <Save size={16} />} 저장
              </button>
              <button
                onClick={onLogout}
                className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold shadow-sm"
              >
                <LogOut size={16} /> 로그아웃
              </button>
            </div>
          </div>
        </header>

        {saveMessage && <StatusBanner type="success">{saveMessage}</StatusBanner>}
        {saveError && <StatusBanner type="error">{saveError}</StatusBanner>}

        <section className="grid gap-6 md:grid-cols-[1.2fr_0.8fr]">
          <Card>
            <SectionTitle icon={User} eyebrow="Profile" title="기본 소개" />
            <div className="grid gap-4">
              <Field label="이름" value={data.profile.name} onChange={(v) => updateProfile("name", v)} />
              <Field label="타이틀" value={data.profile.title} onChange={(v) => updateProfile("title", v)} />
              <Field label="소개 문구" textarea value={data.profile.tagline} onChange={(v) => updateProfile("tagline", v)} />
            </div>
          </Card>

          <Card>
            <SectionTitle icon={Mail} eyebrow="Contact" title="연락처" />
            <div className="grid gap-4">
              <Field label="이메일" value={data.profile.email} onChange={(v) => updateProfile("email", v)} />
              <Field label="연락처" value={data.profile.phone} onChange={(v) => updateProfile("phone", v)} />
              <Field label="지역" value={data.profile.location} onChange={(v) => updateProfile("location", v)} />
              {data.profile.links.map((link, index) => (
                <div key={index} className="rounded-2xl bg-slate-50 p-3">
                  <div className="grid gap-2 md:grid-cols-2">
                    <Field label="링크명" value={link.label} onChange={(v) => updateProfileLink(index, "label", v)} />
                    <Field label="URL" value={link.url} onChange={(v) => updateProfileLink(index, "url", v)} />
                  </div>
                  <button onClick={() => removeProfileLink(index)} className="mt-2 inline-flex items-center gap-2 rounded-2xl bg-rose-50 px-3 py-2 text-xs font-bold text-rose-600">
                    <Trash2 size={14} /> 링크 삭제
                  </button>
                </div>
              ))}
              <button onClick={addProfileLink} className="inline-flex w-fit items-center gap-2 rounded-2xl border border-dashed border-slate-300 bg-white px-4 py-3 text-sm font-bold">
                <Plus size={16} /> 링크 추가
              </button>
            </div>
          </Card>
        </section>

        <AdminListSection
          icon={User}
          eyebrow="Category 01"
          title="나에 대한 소개"
          items={data.intro}
          fields={[
            { key: "title", label: "제목" },
            { key: "body", label: "내용", textarea: true },
          ]}
          onAdd={() => addItem("intro", { title: "새 소개", body: "내용을 입력하세요." })}
          onUpdate={(index, key, value) => updateItem("intro", index, key, value)}
          onRemove={(index) => removeItem("intro", index)}
        />

        <AdminListSection
          icon={Briefcase}
          eyebrow="Category 02"
          title="지금까지 한 것들 기록"
          items={data.records}
          fields={[
            { key: "period", label: "기간" },
            { key: "org", label: "기관/조직" },
            { key: "title", label: "제목" },
            { key: "body", label: "내용", textarea: true },
          ]}
          onAdd={() => addItem("records", { period: "기간", title: "새 기록", org: "기관명", body: "내용을 입력하세요." })}
          onUpdate={(index, key, value) => updateItem("records", index, key, value)}
          onRemove={(index) => removeItem("records", index)}
        />

        <AdminListSection
          icon={LineChart}
          eyebrow="Category 03"
          title="WM 및 연금 이슈 정리"
          items={data.issues}
          fields={[
            { key: "tag", label: "태그" },
            { key: "title", label: "제목" },
            { key: "body", label: "내용", textarea: true },
          ]}
          onAdd={() => addItem("issues", { tag: "태그", title: "새 이슈", body: "내용을 입력하세요." })}
          onUpdate={(index, key, value) => updateItem("issues", index, key, value)}
          onRemove={(index) => removeItem("issues", index)}
        />

        <AdminListSection
          icon={ImageIcon}
          eyebrow="Category 04"
          title="카드뉴스 · 포트폴리오 기록"
          items={data.portfolio}
          fields={[
            { key: "category", label: "분류" },
            { key: "title", label: "제목" },
            { key: "body", label: "내용", textarea: true },
            { key: "url", label: "자료 링크 URL" },
            { key: "imageUrl", label: "썸네일 이미지 URL" },
          ]}
          onAdd={() => addItem("portfolio", { category: "분류", title: "새 포트폴리오", body: "내용을 입력하세요.", url: "", imageUrl: "" })}
          onUpdate={(index, key, value) => updateItem("portfolio", index, key, value)}
          onRemove={(index) => removeItem("portfolio", index)}
        />
      </div>
    </main>
  );
}

function AdminListSection({ icon, eyebrow, title, items, fields, onAdd, onUpdate, onRemove }) {
  return (
    <section className="mt-12">
      <SectionTitle icon={icon} eyebrow={eyebrow} title={title} />
      <div className="space-y-4">
        {items.map((item, index) => (
          <Card key={index}>
            <div className="mb-4 flex items-center justify-between gap-3">
              <p className="text-sm font-black text-slate-400">#{index + 1}</p>
              <button onClick={() => onRemove(index)} className="inline-flex items-center gap-2 rounded-2xl bg-rose-50 px-3 py-2 text-xs font-bold text-rose-600">
                <Trash2 size={14} /> 삭제
              </button>
            </div>
            <div className="grid gap-3 md:grid-cols-2">
              {fields.map((field) => (
                <div key={field.key} className={field.textarea ? "md:col-span-2" : ""}>
                  <Field
                    label={field.label}
                    value={item[field.key] || ""}
                    textarea={field.textarea}
                    onChange={(value) => onUpdate(index, field.key, value)}
                  />
                </div>
              ))}
            </div>
          </Card>
        ))}
      </div>
      <button onClick={onAdd} className="mt-4 inline-flex items-center gap-2 rounded-2xl border border-dashed border-slate-300 bg-white px-4 py-3 text-sm font-bold">
        <Plus size={16} /> 추가
      </button>
    </section>
  );
}

export default function EditablePortfolioSite() {
  const route = useHashRoute();
  const [data, setData] = useState(DEFAULT_DATA);
  const [user, setUser] = useState(null);
  const [authReady, setAuthReady] = useState(true);
  const [loadingData, setLoadingData] = useState(false);
  const [loginLoading, setLoginLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [loginError, setLoginError] = useState("");
  const [saveMessage, setSaveMessage] = useState("");
  const [saveError, setSaveError] = useState("");

  useEffect(() => {
    if (!auth) return;
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthReady(true);
    });
    return unsubscribe;
  }, []);

  useEffect(() => {
    if (!db) {
      setLoadingData(false);
      return;
    }

    const ref = doc(db, COLLECTION_NAME, DOCUMENT_ID);
    const unsubscribe = onSnapshot(
      ref,
      (snapshot) => {
        if (snapshot.exists()) {
          const remoteData = snapshot.data();
          setData({ ...DEFAULT_DATA, ...remoteData });
        } else {
          setData(DEFAULT_DATA);
        }
        setLoadingData(false);
      },
      (error) => {
        console.error(error);
        setSaveError("Firestore 데이터를 불러오지 못했습니다. 보안 규칙과 Firebase 설정을 확인해주세요.");
        setLoadingData(false);
      }
    );

    return unsubscribe;
  }, []);

  const isAdmin = user?.email === ADMIN_EMAIL && user?.emailVerified;
  const isAdminRoute = route === "#/admin";

  const handleLogin = async () => {
    if (!auth) return;
    setLoginLoading(true);
    setLoginError("");
    try {
      const provider = new GoogleAuthProvider();
      provider.setCustomParameters({ prompt: "select_account" });
      const credential = await signInWithPopup(auth, provider);
      if (credential.user.email !== ADMIN_EMAIL || !credential.user.emailVerified) {
        await signOut(auth);
        setLoginError("관리자 Google 계정이 아닙니다. in.leeinfinity@gmail.com 계정으로 로그인해주세요.");
        return;
      }
      window.location.hash = "#/admin";
    } catch (error) {
      console.error(error);
      setLoginError("Google 로그인에 실패했습니다. Firebase Authentication에서 Google 제공업체를 활성화했는지 확인해주세요.");
    } finally {
      setLoginLoading(false);
    }
  };

  const handleLogout = async () => {
    if (!auth) return;
    await signOut(auth);
    window.location.hash = "#/public";
  };

  const handleSave = async () => {
    if (!db) return;
    setSaving(true);
    setSaveMessage("");
    setSaveError("");
    try {
      const ref = doc(db, COLLECTION_NAME, DOCUMENT_ID);
      const snapshot = await getDoc(ref);
      await setDoc(
        ref,
        {
          ...data,
          createdAt: snapshot.exists() ? snapshot.data().createdAt || serverTimestamp() : serverTimestamp(),
          updatedAt: serverTimestamp(),
        },
        { merge: true }
      );
      setSaveMessage("저장 완료! 공개 페이지에 바로 반영됩니다.");
      setTimeout(() => setSaveMessage(""), 2500);
    } catch (error) {
      console.error(error);
      setSaveError("저장에 실패했습니다. Firestore 보안 규칙, 관리자 이메일, 인터넷 연결을 확인해주세요.");
    } finally {
      setSaving(false);
    }
  };

  if (loadingData || !authReady) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-950 text-white">
        <div className="flex items-center gap-3 rounded-3xl bg-white/10 px-5 py-4 text-sm font-semibold">
          <Loader2 className="animate-spin" size={18} /> 사이트 데이터를 불러오는 중
        </div>
      </main>
    );
  }

  if (isAdminRoute && !isAdmin) {
    return <AdminLogin onLogin={handleLogin} error={loginError} loading={loginLoading} />;
  }

  if (isAdminRoute && isAdmin) {
    return (
      <AdminEditor
        data={data}
        setData={setData}
        onSave={handleSave}
        onLogout={handleLogout}
        user={user}
        saving={saving}
        saveMessage={saveMessage}
        saveError={saveError}
      />
    );
  }

  return (
    <>
      {!isFirebaseConfigured && (
        <div className="fixed bottom-4 left-1/2 z-50 w-[calc(100%-2rem)] max-w-2xl -translate-x-1/2 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-900 shadow-xl">
          <div className="flex gap-3">
            <AlertTriangle size={18} className="mt-0.5 shrink-0" />
            <p>
              Firebase 설정값이 없어서 예시 데이터로만 표시 중입니다. firebaseConfig 값을 넣으면 Firestore 데이터와 자동 연동됩니다.
            </p>
          </div>
        </div>
      )}
      <PublicSite data={data} />
    </>
  );
}
