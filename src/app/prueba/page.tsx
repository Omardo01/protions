"use client";

// ─── Assets Hero ─────────────────────────────────────────────────────────────
const heroPhone    = "http://localhost:3845/assets/29821299c6710840ac6e224a11ef430b8eb8c0d1.png";
const heroContainer = "http://localhost:3845/assets/ec583976970bb7a8cdbcb91f6b307965b8737e37.png";
const heroApp      = "http://localhost:3845/assets/dee65e3bf3e6c28182cb7542893c492166b7728c.png";
const heroCtaGlow  = "http://localhost:3845/assets/2f0693323d2f1eb0bcfd1db017d5afd1e55a41b1.svg";
const heroCursor   = "http://localhost:3845/assets/c549f810dbd1b17a6eb761991445d763a1a3955a.svg";
const heroUserGroup = "http://localhost:3845/assets/e39dfd1d6b1bf7bd8257c77e8a5610bdc8074942.svg";
const heroLogo     = "http://localhost:3845/assets/10646b95f7291e599a23a6dd6160bbd43f20e846.svg";
const heroLogoText = "http://localhost:3845/assets/f8fefd0fccfc1b5e43f511ecabf71e59f240b60a.svg";
const heroArrow1   = "http://localhost:3845/assets/a301f47d23ebbefbb9f8d82a61b74902b2529512.svg";
const heroArrow2   = "http://localhost:3845/assets/1a8c206f51a883ac115895cbba4d9486730da27c.svg";
const heroLocation = "http://localhost:3845/assets/09448e6b771b923a61d06e763f47a9ff35eff917.svg";
const heroVectorChart = "http://localhost:3845/assets/730c4d56b4f8c86e6b2996532f8d388282ffbef5.svg";
const avatar1  = "http://localhost:3845/assets/1786c9efa9514dae5fce0b8b105380d5af0f0b7b.png";
const avatar2  = "http://localhost:3845/assets/126cc12cf195e4996c211cbff392872a47b1d5ca.png";
const avatar3  = "http://localhost:3845/assets/c2c6ef78f0bf1d4e1eb6867d3bdcb7bb9f65ba5c.png";
const avatar4  = "http://localhost:3845/assets/1420257af1f889015f4746e0aca3cca1d2602e59.png";
const avatarFaisal = "http://localhost:3845/assets/9bb85f799dae1b3dc5868a1dfc11aa52373a2f25.png";

// ─── Assets Features Split ────────────────────────────────────────────────────
const s2Chart1    = "http://localhost:3845/assets/5e56bcd7778869321571709188c1a01e4c9b8021.svg";
const s2CheckIcon = "http://localhost:3845/assets/bf045567afcdf934fbcda4c283d7bc3a937d4b04.svg";
const s2TrialGlow = "http://localhost:3845/assets/56480cabca585611a5a049ddb449c29291af23e9.svg";
const s2ArrowBtn  = "http://localhost:3845/assets/1192b887eed52a22c124df1bc7cfce1c2dae6f92.svg";
const s2EmailGlow = "http://localhost:3845/assets/6ba3b63737409d0f0d83f054bc14f5a5294e85fc.svg";
const s2Vector1   = "http://localhost:3845/assets/14946ff3688ef8ff4a8ead5c3b6117fcc70b9484.svg";

// ─── Assets Create Solution ───────────────────────────────────────────────────
const s3UserGroup  = "http://localhost:3845/assets/10de5ed8790403d89963c7a3c511d92c0bc226b9.svg";
const s3Agreement  = "http://localhost:3845/assets/aeeedccdfffc9e6a27b38e0f7db7aa408ffadd68.svg";
const s3Colors     = "http://localhost:3845/assets/2c09a1df4691d6cb993ad2d1001c653d27157efc.svg";
const s3Settings   = "http://localhost:3845/assets/c48cc58d020764799de3cb813a7fc3ed80dae4f5.svg";
const s3Phone1     = "http://localhost:3845/assets/91e76274ad2eb0fa08fe796d3cfb98d74ef4a7a1.png";
const s3Phone2     = "http://localhost:3845/assets/ec583976970bb7a8cdbcb91f6b307965b8737e37.png";
const s3Phone3     = "http://localhost:3845/assets/b65f3ea5b64362aa860c1839958fd6747759ebe4.png";
const s3PhoneApp   = "http://localhost:3845/assets/dee65e3bf3e6c28182cb7542893c492166b7728c.png";
const s3GridBg     = "http://localhost:3845/assets/0b1446bd90eea1b937f3adb4bf29cfae5f88d16c.svg";

// ─── Assets Integrations ──────────────────────────────────────────────────────
const integrationsBg = "http://localhost:3845/assets/cf8b20b3066444e3d07300972baf27edca01989c.svg";
const intIcons = [
  "http://localhost:3845/assets/d10500a833a7021486f612c9c32acb52b7f2d8f6.png",
  "http://localhost:3845/assets/f407d79265ecb06e2be974d70f2c2f9891dc0bb8.png",
  "http://localhost:3845/assets/2545c5da8a4007641617ed41cec8cbe647c877a1.png",
  "http://localhost:3845/assets/89e81408295e8d3997e44e237beff006a37a82b5.png",
  "http://localhost:3845/assets/5911f7f9bb34ea0eb1a75a99de29913139603447.png",
  "http://localhost:3845/assets/b7d35c9f69e647583cc18d2b49f9e04aa0149546.png",
  "http://localhost:3845/assets/ed21e36ceeb0fcf074ec7981e573eb5469232508.png",
  "http://localhost:3845/assets/b755ed5d140e176d9f6584fea495579e03636cdf.png",
  "http://localhost:3845/assets/ee5160f943ec7a078cd958c8fabceb19ae3c5cca.png",
  "http://localhost:3845/assets/64b7f03cfef446b24303dd762ade38a71fb73d64.png",
  "http://localhost:3845/assets/7940d6c75c4d77a8fa846637db3e22654c9d1c15.png",
  "http://localhost:3845/assets/532bf29299484d0669e9f47b20a8a594e4039c7d.png",
  "http://localhost:3845/assets/21e14ba90c4396eb3b07178600dc99273bace371.png",
  "http://localhost:3845/assets/9fdb434eb764f0670836dce9ae8729768ea14e60.png",
];
const intGlow  = "http://localhost:3845/assets/731127b18b543c986a8a5190121e2835c784bd7e.svg";
const intArrow = "http://localhost:3845/assets/a581e82f840cc174731ce7814c43c67ef50f69fb.svg";

// ─── Assets CTA ───────────────────────────────────────────────────────────────
const ctaBg    = "http://localhost:3845/assets/dd04ad021bd7c150b394d21982066312e3ebd028.svg";
const ctaCheck = "http://localhost:3845/assets/bf045567afcdf934fbcda4c283d7bc3a937d4b04.svg";

// ─── Assets Footer ────────────────────────────────────────────────────────────
const footerLogo    = "http://localhost:3845/assets/6706dd3087ca73b6c1d4885d0ba91da3e9abb7e7.svg";
const footerDivider = "http://localhost:3845/assets/c7443e06b7f0a0e023de51b108abce3acfabbc4b.svg";

// ─── Navbar ───────────────────────────────────────────────────────────────────
function Navbar() {
  return (
    <nav
      className="absolute top-0 left-0 right-0 z-50 flex items-center justify-between px-[120px]"
      style={{ paddingTop: "32px" }}
    >
      {/* Logo: ícono + texto "Obliq" */}
      <div className="relative w-[116px] h-[45px] overflow-visible">
        <img src={heroLogo} alt="Obliq icon" className="absolute left-0 top-0 h-[44px] w-[44px] object-contain" />
        <img src={heroLogoText} alt="Obliq" className="absolute left-[50px] top-[14px] h-[17px] object-contain" />
      </div>

      {/* Nav links */}
      <div
        className="flex items-center gap-12 text-[16px] font-medium text-black"
        style={{ fontFamily: "'Inter Display','Inter',sans-serif" }}
      >
        {["About", "Pricing", "Contact", "Blog"].map((l) => (
          <a key={l} href="#" className="hover:opacity-60 transition-opacity">{l}</a>
        ))}
      </div>

      {/* Sign Up button */}
      <button
        className="h-[42px] w-[84px] rounded-[6.5px] text-white text-[14.5px] font-medium"
        style={{
          fontFamily: "'Inter','sans-serif'",
          background:
            "linear-gradient(69deg,rgba(21,21,21,.5) 74%,rgba(61,58,58,.5) 100%), linear-gradient(#151515 0%,#2e2d2d 100%)",
          boxShadow: "0 0 0 0.8px black",
        }}
      >
        Sign Up
      </button>
    </nav>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────
function HeroSection() {
  return (
    <section
      className="relative w-full overflow-hidden bg-[#fbfcfd]"
      style={{ height: "1324px" }}
    >
      {/* Gradient background — matches Figma ellipses */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 1100px 700px at 50% 18%, rgba(110,81,224,.14) 0%, rgba(110,81,224,.06) 45%, transparent 70%), " +
            "radial-gradient(ellipse 600px 500px at 15% 55%, rgba(110,81,224,.07) 0%, transparent 60%), " +
            "radial-gradient(ellipse 600px 500px at 85% 55%, rgba(110,81,224,.07) 0%, transparent 60%)",
        }}
      />

      {/* ── Centered heading block ── */}
      <div className="absolute top-[200px] left-1/2 -translate-x-1/2 w-[691px] flex flex-col items-center gap-12 text-center">
        {/* Title */}
        <div className="flex flex-col items-center gap-6">
          <h1
            className="text-[62px] leading-[68px] font-semibold text-[#060b13]"
            style={{ fontFamily: "'Inter Display','Inter',sans-serif" }}
          >
            {"Organiza tus "}
            <span className="text-[#0767ff]">pro</span>
            {"yectos"}<br />
            {"y se mas "}
            <span className="text-[#0767ff]">Pro</span>
            {"ductivo"}
          </h1>
          <p
            className="text-[16px] text-[#555] tracking-[-0.18px]"
            style={{ fontFamily: "'Inter Display','Inter',sans-serif" }}
          >
            Unlock powerful insights from your data with Stellar&apos;s advanced analytics suite.
          </p>
        </div>

        {/* CTA pill button */}
        <div className="relative inline-flex">
          {/* Outer gradient border ring */}
          <div
            className="absolute inset-0 rounded-[130px] border border-[#3c3655]"
            style={{ background: "linear-gradient(to top,white,transparent)" }}
          />
          {/* White inner ring */}
          <div className="absolute inset-[6px] rounded-[130px] bg-white border border-[#3c3655]" />
          {/* The actual button */}
          <div
            className="relative m-[12px] h-[66px] w-[241px] rounded-[53px] overflow-hidden flex items-center"
            style={{
              backgroundImage:
                "linear-gradient(181deg,rgba(255,47,47,.6) 3%,rgba(239,123,22,.6) 37%,rgba(138,67,225,.6) 68%,rgba(213,17,253,.6) 96%)," +
                "linear-gradient(149deg,rgb(220,143,255) 15%,rgb(119,195,255) 36%,rgb(137,244,216) 63%,rgb(156,123,255) 84%)",
            }}
          >
            {/* Dark inner pill */}
            <div
              className="absolute inset-[2px] rounded-[190px] overflow-hidden flex items-center border border-[#3c3655] bg-[#1c1c1c]"
              style={{ boxShadow: "0 0 0 1px rgba(255,255,255,.24)" }}
            >
              {/* Purple glow on right */}
              <div
                className="absolute right-[7px] top-1/2 -translate-y-1/2 h-[46px] w-[128px] rounded-[99px] blur-[14px] opacity-60"
                style={{ background: "linear-gradient(to left,rgba(110,81,224,.8),transparent)" }}
              />
              {/* Label */}
              <span
                className="relative z-10 mx-auto text-white text-[20px] tracking-[-0.2px]"
                style={{ fontFamily: "'Inter Display','Inter',sans-serif", paddingRight: "52px" }}
              >
                Get CRM Access
              </span>
              {/* Circle icon on right */}
              <div className="absolute right-[7px] top-1/2 -translate-y-1/2 w-[46px] h-[46px] flex-shrink-0">
                <img src={heroCtaGlow} alt="" className="absolute inset-0 w-full h-full" />
                <img
                  src={heroCursor}
                  alt=""
                  className="absolute inset-0 w-5 h-5 m-auto"
                  style={{ transform: "rotate(-45deg)" }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Phone mockup ── */}
      <div
        className="absolute overflow-hidden"
        style={{ top: 609, left: "calc(50% + 50px)", width: 540, height: 715 }}
      >
        <img src={heroPhone} alt="App mockup" className="absolute inset-0 w-full h-full object-cover" />
        {/* App container on phone */}
        <div
          className="absolute overflow-hidden rounded-[49px]"
          style={{ left: 55, top: "calc(50% - 60px)", width: 281, transform: "translateY(-50%)" }}
        >
          <img src={heroContainer} alt="" className="absolute inset-0 w-full h-full object-cover rounded-[49px]" />
          <div className="relative" style={{ height: 567, width: 292 }}>
            <img src={heroApp} alt="" className="absolute inset-0 w-full h-full object-cover" />
          </div>
        </div>
      </div>

      {/* ── Floating card: Sales Meeting (top-right) ── */}
      <div className="absolute" style={{ right: 120, top: 692 }}>
        <div
          className="bg-white border border-[#eae5ff] rounded-[13px] px-6 py-[26px]"
          style={{
            transform: "rotate(-2deg)",
            boxShadow: "0 0.4px 0.8px rgba(0,0,0,.04), 0 0 0 2px rgba(255,255,255,.4)",
          }}
        >
          <div className="flex gap-[60px] items-center">
            <div>
              <p className="text-[18px] font-medium text-black tracking-[-0.24px] leading-6">Sales Meeting</p>
              <p className="text-[12px] text-black tracking-[-0.24px] leading-[18px] mt-7">11:00 - 01:30</p>
            </div>
            <div className="flex">
              {[avatar4, avatar3, avatar2, avatar1].map((src, i) => (
                <img key={i} src={src} alt="" className="w-[42px] h-[42px] rounded-full border-2 border-white" style={{ marginLeft: i > 0 ? -14 : 0 }} />
              ))}
              <div className="w-[42px] h-[42px] rounded-full bg-[#6e51e0] border-2 border-white flex items-center justify-center -ml-3.5">
                <span className="text-white text-[12px]">+8</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Floating card: 12k Happy Customers (top-left) ── */}
      <div className="absolute" style={{ left: 120, top: 696 }}>
        <div
          className="bg-white border border-[#eae5ff] rounded-[8px] p-6 w-[242px]"
          style={{
            transform: "rotate(2deg)",
            boxShadow: "0 0.4px 0.8px rgba(0,0,0,.04), 0 0 0 2px rgba(255,255,255,.4)",
          }}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[22px] font-medium text-black tracking-[-0.24px] leading-6">12k</p>
              <p className="text-[12px] text-black tracking-[-0.24px] leading-[18px] mt-7">Happy Customers</p>
            </div>
            <img src={heroUserGroup} alt="" className="w-[42px] h-[42px]" />
          </div>
        </div>
      </div>

      {/* ── Floating card: Obliq Highlight (bottom-left) ── */}
      <div className="absolute" style={{ left: 80, top: 862 }}>
        <div
          className="bg-white border border-[#eae5ff] rounded-[13px] p-6 w-[271px]"
          style={{
            transform: "rotate(-2deg)",
            boxShadow: "0 0.4px 0.8px rgba(0,0,0,.04), 0 0 0 2px rgba(255,255,255,.4)",
          }}
        >
          <div className="flex flex-col gap-6">
            <div>
              <p className="text-[19px] font-medium text-black tracking-[-0.24px]">Obliq Highlight</p>
              <img src={heroVectorChart} alt="" className="w-full mt-4" style={{ height: 40 }} />
            </div>
            <div className="flex flex-col gap-3">
              {[
                { label: "Avg. Client Rating",   value: "8.8/10", color: "#6e51e0", up: true  },
                { label: "Avg. Quotes",           value: "748",    color: "#ea9797", up: false },
                { label: "Avg. Agent Earnings",   value: "$4.500", color: "#775be2", up: true  },
                { label: "Avg. Client Stellar",   value: "%92",    color: "#8971e6", up: true  },
              ].map(({ label, value, color, up }) => (
                <div key={label} className="flex items-center justify-between">
                  <span className="text-[13px] text-[#363d4f] tracking-[-0.24px]">{label}</span>
                  <div className="flex items-center gap-1">
                    <img
                      src={up ? heroArrow1 : heroArrow2}
                      alt=""
                      className="w-4 h-4"
                      style={up ? { transform: "rotate(180deg) scaleX(1)" } : {}}
                    />
                    <span className="text-[12px] font-medium tracking-[-0.24px]" style={{ color }}>{value}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── Floating card: Faisal greeting (bottom-right) ── */}
      <div className="absolute" style={{ right: 80, top: 885 }}>
        <div
          className="bg-white border border-[#eae5ff] rounded-[13px] overflow-hidden"
          style={{
            width: 351, height: 164,
            transform: "rotate(2deg)",
            boxShadow: "0 0.4px 0.8px rgba(0,0,0,.04), 0 0 0 2px rgba(255,255,255,.4)",
          }}
        >
          <div className="absolute left-6 top-6 right-6 flex flex-col gap-6">
            <div>
              <p className="text-[18px] font-medium text-black">
                {"Hi "}<span className="text-[16px]">Faisal Ahmed</span>{","}
              </p>
              <p className="text-[13px] text-[#505a71] leading-[18px] mt-2">What would you like to explore today?</p>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img src={avatarFaisal} alt="" className="w-12 h-12 rounded-full" />
                <div>
                  <p className="text-[14px] font-medium text-black tracking-[-0.24px]">Faisal ahmed</p>
                  <div className="flex items-center gap-1 mt-1">
                    <img src={heroLocation} alt="" className="w-3 h-3" />
                    <span className="text-[9px] text-black tracking-[-0.18px]">Sydney, Australia</span>
                  </div>
                </div>
              </div>
              <p className="text-[13px] text-[#505a71] tracking-[-0.24px]">July 27, 2023</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div
        className="absolute bottom-0 left-0 right-0 pointer-events-none"
        style={{ height: 267, background: "linear-gradient(to bottom,transparent,#fbfcfd)" }}
      />
    </section>
  );
}

// ─── Logo Bar ─────────────────────────────────────────────────────────────────
function LogoBar() {
  const logos = ["Lumina", "Vortex", "Velocity", "Synergy", "Enigma", "Spectrum"];
  return (
    <section className="bg-[#fbfcfd] py-12 px-[120px]">
      <p
        className="text-center text-[14px] text-[#555] mb-8"
        style={{ fontFamily: "'Inter Display','Inter',sans-serif" }}
      >
        Trusted by innovative companies worldwide
      </p>
      <div className="flex items-center justify-between">
        {logos.map((name, i) => (
          <div key={i} className="flex items-center gap-2 opacity-50 hover:opacity-80 transition-opacity">
            <div
              className="w-7 h-7 rounded-lg flex items-center justify-center"
              style={{ background: "linear-gradient(135deg,#6e51e0,#9b7fe8)" }}
            >
              <div className="w-4 h-4 bg-white rounded-sm opacity-80" />
            </div>
            <span
              className="font-semibold text-[15px] text-[#060b13]"
              style={{ fontFamily: "'Inter Display','Inter',sans-serif" }}
            >
              {name}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

// ─── Features Split ───────────────────────────────────────────────────────────
function FeaturesSplitSection() {
  return (
    <section className="bg-[#fbfcfd] px-[120px] flex flex-col gap-[120px] py-20">

      {/* ── Row 1: Dashboard cards LEFT + "Deliver" text RIGHT ── */}
      <div className="flex gap-[89px] items-start">

        {/* Left: overlapping cards */}
        <div
          className="relative shrink-0 bg-[#fbfcfd] border border-[#e5ebf1] rounded-[24px] overflow-hidden"
          style={{ width: 531, height: 430 }}
        >
          {/* Stock Details card — behind */}
          <div
            className="absolute bg-white border border-[#eae5ff] rounded-[11px] overflow-hidden"
            style={{
              left: 45, top: 70, width: 342, height: 226,
              boxShadow: "0 0.35px 0.7px rgba(0,0,0,.04), 0 0 0 1.76px #fbfbfc, 7px 7px 14px rgba(110,81,224,.06)",
            }}
          >
            <div className="p-5 flex flex-col h-full">
              <div className="flex items-center justify-between mb-3">
                <p className="text-[17px] font-medium text-black" style={{ fontFamily: "'Inter Display','Inter',sans-serif" }}>
                  Stock Details
                </p>
                <div className="flex gap-3 text-[11px] text-[#505a71]" style={{ fontFamily: "'Inter Display','Inter',sans-serif" }}>
                  <span>10M</span><span>1H</span>
                  <span className="text-[#060b13] font-medium">1D</span>
                </div>
              </div>
              <img src={s2Chart1} alt="" className="w-full" style={{ height: 80 }} />
              <div className="mt-3 flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] text-[#505a71]">ASDX</span>
                  <span className="text-[11px] text-[#6e51e0]">↑ %2.78</span>
                </div>
                <p className="text-[12px] font-medium text-black">$201.56</p>
                <div className="flex items-center justify-between">
                  <span className="text-[11px] text-[#505a71]">TSA</span>
                  <span className="text-[11px] text-[#e57f7f]">↓ %1.34</span>
                </div>
                <p className="text-[12px] font-medium text-black">$64.33</p>
              </div>
            </div>
          </div>

          {/* Revenue card — in front, overlapping */}
          <div
            className="absolute bg-white border border-[#eae5ff] rounded-[11px] overflow-hidden"
            style={{
              left: 239, top: 176, width: 246, height: 183,
              boxShadow: "0 0.35px 0.7px rgba(0,0,0,.04), 0 0 0 3.52px #fbfbfc, -7px -7px 14px rgba(110,81,224,.06)",
            }}
          >
            <div className="p-5">
              <p className="text-[26px] font-medium text-black leading-none" style={{ fontFamily: "'Inter Display','Inter',sans-serif" }}>
                $16,248.50
              </p>
              <p className="text-[11px] text-[#505a71] mt-1" style={{ fontFamily: "'Inter Display','Inter',sans-serif" }}>
                New Customers This Month
              </p>
              <div className="mt-4 flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <div className="h-2 rounded-full bg-[#ea9797]" style={{ width: "60%" }} />
                  <span className="text-[11px] font-medium text-[#ea9797]">44%</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="h-2 rounded-full bg-[#6e51e0]" style={{ width: "88%" }} />
                  <span className="text-[11px] font-medium text-[#6e51e0]">96%</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: "Deliver powerful solutions" */}
        <div
          className="bg-white rounded-[16px] flex-1 relative overflow-hidden"
          style={{ height: 436 }}
        >
          <div className="p-8 flex flex-col gap-6 w-[452px]">
            <div className="flex flex-col gap-6">
              <h2
                className="text-[41px] text-[#060b13] tracking-[-1.23px] leading-normal"
                style={{ fontFamily: "'Inter Display','Inter',sans-serif" }}
              >
                Deliver powerful solutions, every time.
              </h2>
              <p
                className="text-[16px] text-[#363d4f] tracking-[-0.18px] leading-[21.7px]"
                style={{ fontFamily: "'Inter Display','Inter',sans-serif" }}
              >
                Obliq is your all-in-one solution for digital transformation—not just another tech template.
              </p>
            </div>
            <div className="flex flex-col gap-4 w-[273px]">
              {[
                "Add any extra text you'd like as a feature.",
                "Add your feature text here.",
                "Drop in your feature text here.",
              ].map((text, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div
                    className="shrink-0 w-6 h-6 rounded-full overflow-hidden flex items-center justify-center border border-[rgba(112,81,226,.24)]"
                    style={{ background: "rgb(110,81,224)" }}
                  >
                    <img src={s2CheckIcon} alt="" className="w-4 h-4" />
                  </div>
                  <span
                    className="text-[14px] text-[#060b13] tracking-[-0.18px]"
                    style={{ fontFamily: "'Inter Display','Inter',sans-serif" }}
                  >
                    {text}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Get Free Trial button */}
          <div
            className="absolute overflow-hidden flex items-center"
            style={{
              bottom: 32, left: 32,
              background: "#f7f8fa",
              border: "1px solid #e5ebf1",
              borderRadius: 999,
              width: 169, height: 54,
            }}
          >
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[39px] h-[39px]">
              <img src={s2TrialGlow} alt="" className="absolute inset-0 w-full h-full" />
            </div>
            <div
              className="absolute right-[6px] top-1/2 -translate-y-1/2 w-[42px] h-[42px] bg-white rounded-full flex items-center justify-center"
              style={{ boxShadow: "inset 1px 1px 6px rgba(220,227,231,.5)" }}
            >
              <img src={s2ArrowBtn} alt="" className="w-[18px] h-[18px]" style={{ transform: "rotate(135deg)" }} />
            </div>
            <span
              className="ml-6 text-[16px] text-black tracking-[-0.32px]"
              style={{ fontFamily: "'Inter Display','Inter',sans-serif" }}
            >
              Get Free Trial
            </span>
          </div>
        </div>
      </div>

      {/* ── Row 2: "Begin journey" text LEFT + fleet cards RIGHT ── */}
      <div className="flex gap-[89px] items-start">

        {/* Left: text + email */}
        <div
          className="bg-white rounded-[16px] shrink-0 relative overflow-hidden"
          style={{ width: 580, height: 354 }}
        >
          <div className="p-8 flex flex-col gap-6 w-[452px]">
            <div className="flex flex-col gap-6">
              <h2
                className="text-[41px] font-medium text-[#060b13] tracking-[-1.23px] leading-normal"
                style={{ fontFamily: "'Inter Display','Inter',sans-serif" }}
              >
                Begin your Obliq journey today.
              </h2>
              <p
                className="text-[16px] text-[#363d4f] tracking-[-0.18px] leading-[21.7px]"
                style={{ fontFamily: "'Inter Display','Inter',sans-serif" }}
              >
                Harness the power of data analytics to uncover actionable insights and drive smarter business decisions.
              </p>
            </div>
          </div>

          {/* Email input */}
          <div
            className="absolute overflow-hidden flex items-center"
            style={{ bottom: 70, left: 32, width: 418, height: 61, background: "#fcfdfe", border: "0.9px solid #e5ebf1", borderRadius: 1129 }}
          >
            {/* Email glow */}
            <div className="absolute right-[-83px] bottom-5 w-[102px] h-3 opacity-60">
              <img src={s2EmailGlow} alt="" className="w-full h-full" />
            </div>
            {/* Subscribed button */}
            <div
              className="absolute right-[6px] top-1/2 -translate-y-1/2 flex items-center justify-center overflow-hidden"
              style={{ background: "#6e51e0", borderRadius: 1031, width: 119, height: 45, border: "0.8px solid rgba(255,255,255,.16)" }}
            >
              <span className="text-white text-[18px]" style={{ fontFamily: "'Inter Display','Inter',sans-serif" }}>Subscribed</span>
            </div>
            <span className="ml-6 text-[16px] text-[#979fb4] tracking-[-0.32px]" style={{ fontFamily: "'Inter Display','Inter',sans-serif" }}>
              fa0422882@gmail.com
            </span>
          </div>
          {/* Try it free text */}
          <div className="absolute" style={{ bottom: 32, left: 32 }}>
            <p className="text-[16px] text-[#505a71] tracking-[-0.18px]" style={{ fontFamily: "'Inter Display','Inter',sans-serif" }}>
              Try it free for 14 days – no credit card needed.
            </p>
          </div>
        </div>

        {/* Right: overlapping fleet/slack cards */}
        <div
          className="relative shrink-0 bg-[#fbfcfd] border border-[#e5ebf1] rounded-[24px] overflow-hidden"
          style={{ width: 531, height: 430 }}
        >
          {/* Fleet Tonnage card — behind */}
          <div
            className="absolute bg-white border border-[#eae5ff] rounded-[11px] overflow-hidden"
            style={{
              left: 45, top: 70, width: 341, height: 227,
              boxShadow: "0 0.35px 0.7px rgba(0,0,0,.04), 0 0 0 1.77px #fbfbfc, 7px 7px 14px rgba(110,81,224,.06)",
            }}
          >
            <div className="p-5 flex flex-col gap-2 h-full">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[14px] font-medium text-black" style={{ fontFamily: "'Inter','sans-serif'" }}>Our Fleet Tonnage</p>
                  <p className="text-[11px] text-[#505a71] mt-0.5" style={{ fontFamily: "'Inter','sans-serif'" }}>Total 1,247 vehicles</p>
                </div>
                <button
                  className="text-[11px] font-medium text-black px-3 py-1 rounded-[89px]"
                  style={{ boxShadow: "inset 0 0 3.5px rgba(189,189,189,.3)", background: "white" }}
                >
                  Review Fleet
                </button>
              </div>
              <div className="h-px bg-[#f0f0f0] my-1" />
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 bg-[#6e51e0] rounded-full opacity-30" />
                  <span className="text-[11px] text-[#505a71]">Stellar Template — 234 Components</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 bg-[#6e51e0] rounded-full opacity-30" />
                  <span className="text-[11px] text-[#505a71]">UI Kit — 24+ Footer</span>
                </div>
              </div>
              <div className="flex items-center gap-2 mt-2">
                {[avatar4, avatar3, avatar2, avatar1].map((src, i) => (
                  <img key={i} src={src} alt="" className="w-[30px] h-[30px] rounded-full border-2 border-white" style={{ marginLeft: i > 0 ? -10 : 0 }} />
                ))}
                <span className="text-[10px] text-black ml-1">62%</span>
              </div>
            </div>
          </div>

          {/* Slack card — in front, overlapping */}
          <div
            className="absolute bg-white border border-[#eae5ff] rounded-[11px] overflow-hidden"
            style={{
              left: 237, top: 176, width: 248, height: 185,
              boxShadow: "0 0.35px 0.7px rgba(0,0,0,.04), 0 0 0 3.5px #fbfbfc, -7px -7px 14px rgba(110,81,224,.06)",
            }}
          >
            <div className="p-5 flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[12px] font-medium text-black" style={{ fontFamily: "'Inter','sans-serif'" }}>Slack Inc.</p>
                  <p className="text-[11px] text-[#505a71] mt-0.5">12 Hours Ago</p>
                </div>
                <div className="w-8 h-8 rounded-lg bg-[#e8f0fb] flex items-center justify-center text-lg">S</div>
              </div>
              <div className="h-px bg-[#f0f0f0]" />
              <p className="text-[12px] text-black">Stellar Peoples:</p>
              <div className="flex items-center">
                {[avatar4, avatar3, avatar2, avatar1].map((src, i) => (
                  <img key={i} src={src} alt="" className="w-[42px] h-[42px] rounded-full border-2 border-white" style={{ marginLeft: i > 0 ? -14 : 0 }} />
                ))}
                <div className="w-[42px] h-[42px] rounded-full bg-[#6e51e0] border-2 border-white flex items-center justify-center -ml-3.5">
                  <span className="text-white text-[10px]">+8</span>
                </div>
              </div>
              <div className="flex items-center justify-between mt-1">
                <span className="text-[12px] font-medium text-black">Join us</span>
                <div className="w-px h-6 bg-[#6e51e0] opacity-40" />
                <span className="text-[10px] text-black">62%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Create Solution ──────────────────────────────────────────────────────────
function CreateSolutionSection() {
  const features = [
    { icon: s3UserGroup,  title: "Accelerate deployment as a team",  desc: "Outrank the competition with our advanced SEO tools." },
    { icon: s3Colors,     title: "No-Code, All Style",               desc: "Increase your website's visibility and attract the right audience." },
    { icon: s3Agreement,  title: "Seamless Team Collaboration",      desc: "Step into Obliq — where possibilities become reality." },
    { icon: s3Settings,   title: "Built for Flexibility",            desc: "From crafting content to optimizing performance — all in one place" },
  ];

  return (
    <section className="bg-[#fbfcfd] px-[99px] py-[100px]">
      <div className="flex flex-col gap-[60px]">
        {/* Header */}
        <div className="flex items-start justify-between">
          <h2
            className="text-[48px] font-medium text-[#1b0c25] w-[597px] leading-tight"
            style={{ fontFamily: "'Inter Display','Inter',sans-serif" }}
          >
            Create a solution that attracts customers
          </h2>
          <p
            className="text-[18px] text-[#555] text-right w-[400px] leading-[26px]"
            style={{ fontFamily: "'Inter Display','Inter',sans-serif" }}
          >
            Streamline your workflow, boost productivity, and make smarter decisions.
          </p>
        </div>

        {/* Grid + phones */}
        <div className="flex gap-[72px] items-end">
          {/* 2×2 feature grid */}
          <div className="shrink-0 grid grid-cols-2" style={{ border: "1px solid #e5ebf1" }}>
            {features.map(({ icon, title, desc }, i) => (
              <div
                key={i}
                className="w-[320px] h-[200px] p-6 flex flex-col gap-5"
                style={{
                  borderRight:  i % 2 === 0 ? "1px solid #e5ebf1" : "none",
                  borderBottom: i < 2       ? "1px solid #e5ebf1" : "none",
                }}
              >
                <img src={icon} alt="" className="w-8 h-8" />
                <div className="flex flex-col gap-3">
                  <p
                    className="text-[18px] font-medium text-black leading-normal"
                    style={{ fontFamily: "'Inter Display','Inter',sans-serif" }}
                  >
                    {title}
                  </p>
                  <p className="text-[14px] text-[#555] leading-[22px]" style={{ fontFamily: "'Inter Display','Inter',sans-serif" }}>
                    {desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Triple phone mockups */}
          <div
            className="bg-white border border-[#e5ebf1] rounded-[24px] shrink-0 relative overflow-hidden"
            style={{ width: 512, height: 452 }}
          >
            {/* Wave bg */}
            <img
              src={s3GridBg}
              alt=""
              className="absolute pointer-events-none"
              style={{ left: "-344px", top: 120, width: 1023, height: 452, opacity: 0.15, transform: "scaleY(-1) rotate(180deg)" }}
            />
            {/* Left phone (back-left) */}
            <div className="absolute overflow-hidden rounded-[49px]" style={{ left: -104, top: 119, width: 281 }}>
              <img src={s3Phone3} alt="" className="absolute inset-0 w-full h-full object-cover rounded-[49px]" />
              <div className="relative" style={{ height: 380, width: 292 }}>
                <img src={s3PhoneApp} alt="" className="absolute inset-0 w-full h-full object-cover" />
              </div>
            </div>
            {/* Center phone (front) */}
            <div className="absolute overflow-hidden rounded-[49px]" style={{ left: 115, top: 59, width: 281 }}>
              <img src={s3Phone2} alt="" className="absolute inset-0 w-full h-full object-cover rounded-[49px]" />
              <div className="relative" style={{ height: 380, width: 292 }}>
                <img src={s3PhoneApp} alt="" className="absolute inset-0 w-full h-full object-cover" />
              </div>
            </div>
            {/* Right phone (back-right) */}
            <div className="absolute overflow-hidden rounded-[49px]" style={{ left: 327, top: 119, width: 281 }}>
              <img src={s3Phone1} alt="" className="absolute inset-0 w-full h-full object-cover rounded-[49px]" />
              <div className="relative" style={{ height: 380, width: 292 }}>
                <img src={s3PhoneApp} alt="" className="absolute inset-0 w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Product Features Grid ────────────────────────────────────────────────────
function ProductFeaturesSection() {
  const cards = [
    { title: "Instant Connect — CRM Gateway",         desc: "Amplify your reach — generate more leads and turn them into loyal customers." },
    { title: "Seamless with Smart Automation",        desc: "Obliq integrates seamlessly with the tools you already use." },
    { title: "Create Confidently on Native Tech",     desc: "Craft a stunning experience that your users will love to engage with." },
    { title: "Collaborate Seamlessly",                desc: "Accelerate deployment as a team — build and ship faster together." },
    { title: "Faultlessly Customizable",              desc: "Harness the power of data-driven decisions to optimize outcomes." },
    { title: "Insights & Analysis",                   desc: "Deep dive into your metrics and turn data into actionable strategies." },
  ];

  return (
    <section className="px-[120px] py-20 bg-white">
      <h2
        className="text-[48px] font-medium text-[#1b0c25] text-center mb-16 leading-snug"
        style={{ fontFamily: "'Inter Display','Inter',sans-serif" }}
      >
        Our product offers these powerful <span className="font-semibold">Features</span>
      </h2>
      <div
        className="grid grid-cols-3"
        style={{ border: "1px solid #e5ebf1", borderRadius: 16, overflow: "hidden" }}
      >
        {cards.map(({ title, desc }, i) => {
          const col = i % 3;
          const row = Math.floor(i / 3);
          return (
            <div
              key={i}
              className="p-8 flex flex-col gap-4"
              style={{
                borderRight:  col < 2 ? "1px solid #e5ebf1" : "none",
                borderBottom: row < 1 ? "1px solid #e5ebf1" : "none",
              }}
            >
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center"
                style={{ background: "rgba(110,81,224,.12)" }}
              >
                <div className="w-5 h-5 rounded-full" style={{ background: "#6e51e0" }} />
              </div>
              <p
                className="text-[16px] font-medium text-black leading-normal"
                style={{ fontFamily: "'Inter Display','Inter',sans-serif" }}
              >
                {title}
              </p>
              <p className="text-[14px] text-[#555] leading-[22px]" style={{ fontFamily: "'Inter Display','Inter',sans-serif" }}>
                {desc}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

// ─── Integrations ─────────────────────────────────────────────────────────────
function IntegrationsSection() {
  // icon positions relative to the 1200px-wide section (left values from Figma, adjusted by -55px offset)
  const icons: { src: string; topPx: number; leftPx: number }[] = [
    { src: intIcons[0],  topPx: 468, leftPx: 813 },
    { src: intIcons[1],  topPx: 468, leftPx: 236 },
    { src: intIcons[2],  topPx: 569, leftPx: 728 },
    { src: intIcons[3],  topPx: 569, leftPx: 322 },
    { src: intIcons[4],  topPx: 766, leftPx: 867 },
    { src: intIcons[5],  topPx: 765, leftPx: 183 },
    { src: intIcons[6],  topPx: 746, leftPx: 1001 },
    { src: intIcons[7],  topPx: 746, leftPx: 37  },
    { src: intIcons[8],  topPx: 614, leftPx: 914 },
    { src: intIcons[9],  topPx: 614, leftPx: 149 },
    { src: intIcons[10], topPx: 495, leftPx: 1045 },
    { src: intIcons[11], topPx: 495, leftPx: 0   },
    { src: intIcons[12], topPx: 413, leftPx: 936 },
    { src: intIcons[13], topPx: 413, leftPx: 109 },
  ];

  return (
    <section
      className="relative mx-[120px] rounded-[25px] overflow-hidden bg-[#fbfcfd] border border-[#dce3e7]"
      style={{ height: 879 }}
    >
      {/* Integration nodes grid background */}
      <img
        src={integrationsBg}
        alt=""
        className="absolute pointer-events-none"
        style={{ top: 62, left: 0, width: 1200, height: 896 }}
      />

      {/* Icon circles */}
      {icons.map(({ src, topPx, leftPx }, i) => (
        <div
          key={i}
          className="absolute bg-white border border-[#dce3e7] rounded-full flex items-center justify-center"
          style={{
            width: 43, height: 43,
            top: topPx - 21, left: leftPx,
            boxShadow: "inset 1px 1px 4px rgba(220,227,231,.18)",
          }}
        >
          <img src={src} alt="" className="w-[19px] h-[19px] object-contain" />
        </div>
      ))}

      {/* Center content */}
      <div
        className="absolute flex flex-col items-center gap-[43px]"
        style={{ top: 61, left: "50%", transform: "translateX(-50%)", width: 558 }}
      >
        <div className="text-center flex flex-col gap-[19px]">
          <h2
            className="text-[43px] font-medium text-[#1b0c25] leading-[52px]"
            style={{ fontFamily: "'Inter Display','Inter',sans-serif" }}
          >
            {"Boost productivity with "}
            <span className="font-semibold text-[#6e51e0]">50+ </span>
            <span className="font-semibold">P</span>
            {"owerful integrations"}
          </h2>
          <p
            className="text-[17px] text-[#555] leading-[25px] mx-auto"
            style={{ fontFamily: "'Inter Display','Inter',sans-serif", maxWidth: 460 }}
          >
            Boost your website&apos;s ranking, traffic, and leads with our powerful SEO tools.
          </p>
        </div>

        {/* Get Started button */}
        <div
          className="relative flex items-center overflow-hidden"
          style={{
            background: "#f7f8fa", border: "0.83px solid #e5ebf1",
            borderRadius: 1033, height: 56, width: 163,
          }}
        >
          {/* Glow behind arrow */}
          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[42px] h-[40px]">
            <img src={intGlow} alt="" className="w-full h-full" />
          </div>
          {/* Arrow circle */}
          <div
            className="absolute right-[6px] top-1/2 -translate-y-1/2 bg-white rounded-full flex items-center justify-center"
            style={{ width: 43, height: 43, boxShadow: "inset 1px 1px 4px rgba(220,227,231,.5)" }}
          >
            <img src={intArrow} alt="" className="w-[19px] h-[19px]" style={{ transform: "rotate(135deg)" }} />
          </div>
          <span
            className="ml-6 text-[17px] text-[#362c5a] tracking-[-0.33px]"
            style={{ fontFamily: "'Inter Display','Inter',sans-serif" }}
          >
            Get Started
          </span>
        </div>
      </div>
    </section>
  );
}

// ─── CTA ──────────────────────────────────────────────────────────────────────
function CTASection() {
  return (
    <section className="relative bg-[#fbfcfd] overflow-hidden" style={{ height: 615 }}>
      <img
        src={ctaBg}
        alt=""
        className="absolute pointer-events-none"
        style={{ left: -70, top: -277, width: 1580, height: 908, opacity: 0.5 }}
      />

      <div
        className="absolute flex flex-col items-center gap-[42px]"
        style={{ top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: 748 }}
      >
        <div className="text-center flex flex-col gap-[18px]">
          <h2
            className="text-[43px] text-[#1b0c25] leading-[54px]"
            style={{ fontFamily: "'Inter Display','Inter',sans-serif", maxWidth: 581, margin: "0 auto" }}
          >
            {"Unlock Full Access for "}
            <span className="font-semibold text-[#6e51e0]">7 Days</span>
            {" — On Us"}
          </h2>
          <p
            className="text-[17px] leading-[25px]"
            style={{ fontFamily: "'Inter Display','Inter',sans-serif", color: "rgba(0,0,0,.6)" }}
          >
            Discover the Obliq edge and realize your full potential.
          </p>
        </div>

        <div className="flex flex-col items-center gap-4" style={{ width: 418 }}>
          {/* Email input */}
          <div
            className="relative flex items-center overflow-hidden"
            style={{
              background: "rgba(255,255,255,.4)",
              border: "0.9px solid rgba(110,81,224,.18)",
              borderRadius: 1130, height: 61, width: "100%",
            }}
          >
            <span
              className="ml-6 text-[16px] tracking-[-0.32px]"
              style={{ fontFamily: "'Inter Display','Inter',sans-serif", color: "rgba(54,44,90,.6)" }}
            >
              fa0422882@gmail.com
            </span>
            <div
              className="absolute right-[5px] top-1/2 -translate-y-1/2 flex items-center justify-center overflow-hidden"
              style={{ background: "#6e51e0", borderRadius: 1031, height: 49, width: 120, border: "0.6px solid rgba(255,255,255,.12)" }}
            >
              <span className="text-white text-[16px]" style={{ fontFamily: "'Inter Display','Inter',sans-serif" }}>Subscribed</span>
            </div>
          </div>

          {/* Trust badges */}
          <div className="flex items-center gap-12">
            {["Free 7-day trial", "Free — no card"].map((label) => (
              <div key={label} className="flex items-center gap-3">
                <div
                  className="shrink-0 w-6 h-6 rounded-full overflow-hidden flex items-center justify-center border border-[rgba(112,81,226,.24)]"
                  style={{ background: "rgb(110,81,224)" }}
                >
                  <img src={ctaCheck} alt="" className="w-4 h-4" />
                </div>
                <span
                  className="text-[14px] text-[#060b13] tracking-[-0.18px]"
                  style={{ fontFamily: "'Inter Display','Inter',sans-serif" }}
                >
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────
function Footer() {
  const cols = [
    { title: "Page",     links: ["Product", "About", "Pricing", "Blog"] },
    { title: "Rescourse", links: ["Integration", "Integration Detail", "Sign Up", "404"] },
    { title: "Contact",  links: ["Instagram", "Dribbble", "Behance", "Twitter"] },
  ];
  return (
    <footer className="px-[120px] pt-16 pb-10 bg-[#fbfcfd]">
      <div className="flex justify-between mb-12">
        {/* Logo + tagline */}
        <div className="flex flex-col gap-6" style={{ width: 366 }}>
          <img src={footerLogo} alt="Obliq" style={{ height: 60, width: 185, objectFit: "contain" }} />
          <p
            className="text-[18px] leading-normal"
            style={{ fontFamily: "'Inter Display','Inter',sans-serif", color: "rgba(0,0,0,.6)", maxWidth: 310 }}
          >
            Elevate your workflow with the Obliq difference
          </p>
        </div>

        {/* Nav columns */}
        <div className="flex gap-[140px]">
          {cols.map(({ title, links }) => (
            <div key={title} className="flex flex-col gap-6">
              <p
                className="text-[18px] font-medium text-black"
                style={{ fontFamily: "'Inter Display','Inter',sans-serif" }}
              >
                {title}
              </p>
              <div className="flex flex-col gap-[18px]">
                {links.map((link) => (
                  <a
                    key={link} href="#"
                    className="text-[16px] hover:text-black transition-colors"
                    style={{ fontFamily: "'Inter Display','Inter',sans-serif", color: "rgba(85,85,85,.8)" }}
                  >
                    {link}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Divider */}
      <img src={footerDivider} alt="" className="w-full" style={{ height: 1 }} />

      {/* Copyright row */}
      <div className="flex items-center justify-between mt-6">
        <p className="text-[14px] text-[#777]" style={{ fontFamily: "'Inter','sans-serif'" }}>
          Obliq © 2024-2028{" "}
          <span className="underline cursor-pointer">Manage Cookies</span>
        </p>
        <div className="flex gap-8">
          {["Terms & Conditions", "Privacy Policy"].map((t) => (
            <a key={t} href="#" className="text-[14px] text-[#777] hover:text-black transition-colors" style={{ fontFamily: "'Inter Display','Inter',sans-serif" }}>
              {t}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function PruebaPage() {
  return (
    <div className="min-h-screen bg-[#fbfcfd] overflow-x-hidden" style={{ fontFamily: "'Inter Display','Inter',sans-serif" }}>
      <Navbar />
      <HeroSection />
      <LogoBar />
      <FeaturesSplitSection />
      <CreateSolutionSection />
      <ProductFeaturesSection />
      <IntegrationsSection />
      <CTASection />
      <Footer />
    </div>
  );
}
