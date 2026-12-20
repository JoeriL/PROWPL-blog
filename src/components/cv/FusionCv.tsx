"use client";

import React from "react";
import { Lock, Unlock } from "lucide-react";
import { CvPrivateFields } from "@/lib/cv-private";
import { RedactedValue } from "./RedactedValue";

interface FusionCvProps {
  privateFields: CvPrivateFields;
}

const INTERNSHIP_HIGHLIGHTS = [
  {
    label: "Monitoring Uitbreidingen",
    text: "Nieuwe features en verbeteringen ontwikkeld op basis van de Azure DevOps backlog.",
  },
  {
    label: "Azure Resources Automatisatie",
    text: "Integratie gebouwd voor het automatisch ophalen van Azure-resources in de Monitoring app.",
  },
  {
    label: "draw.io Schema-generatie",
    text: "Automatisatie ontwikkeld om architectuurschema's van systemen en applicaties automatisch te vernieuwen.",
  },
  {
    label: "BlueDolphin Integratie",
    text: "Proxy API en data mapping opgezet om automatisaties van en naar BlueDolphin te faciliteren.",
  },
  {
    label: ".NET 8 → .NET 10 Migratie",
    text: "4 projecten (Monitoring, AzurePortal, BlueDolphin, Microservices) gemigreerd, inclusief NuGet-conflicten en CI/CD pipelines.",
  },
];

const BACKEND_CLOUD_VR_SKILLS = [
  "C#",
  ".NET 8 / 10",
  "Entity Framework Core",
  "Azure Functions",
  "Azure Logic Apps",
  "Azure Portal",
  "REST APIs",
  "OData",
  "Microservices",
  "BlueDolphin",
  "Java / Spring Boot",
  "Kotlin",
  "Unity",
  "VR / Digital Twin",
];

const FRONTEND_DATA_DEVOPS_SKILLS = [
  "Next.js",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "Angular",
  "Flutter",
  ".NET MAUI",
  "HTML / CSS",
  "SQL & SQLite",
  "Drizzle ORM",
  "Data Mapping & Validation",
  "draw.io Diagramming",
  "Git",
  "Azure DevOps",
  "CI/CD (Azure Pipelines)",
  "NuGet",
  "Unit / Integration / BDD Testing",
  "Agile / Scrum",
  "Clean Code & Refactoring",
  "Microsoft Office",
];

const AI_WORKFLOW_SKILLS = [
  "Gemini App",
  "Antigravity CLI",
  "Custom Agents",
  "Rules",
  "Skills",
  "Workflows",
  "MCP-servers",
  "Plugins",
  "Prompt Engineering",
];

const SOFT_SKILLS = [
  "Samenwerken",
  "Probleemoplossend denken",
  "Discipline",
  "Communicatie",
  "Hulpvaardig",
];

export function FusionCv({ privateFields }: FusionCvProps) {
  return (
    <div className="space-y-3">
      {/* Subtle privacy mode notice (hidden when printing) */}
      <div className="flex justify-end print:hidden">
        {privateFields.showPrivate ? (
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-sky-500/10 text-sky-600 dark:text-sky-400 border border-sky-500/20">
            <Unlock className="w-3 h-3" />
            Volledige weergave geladen vanuit .env
          </span>
        ) : (
          <span className="inline-flex items-center gap-1.5 text-[11px] font-medium px-2.5 py-1 rounded-full bg-muted text-muted-foreground border border-border/70">
            <Lock className="w-3 h-3" />
            Geanonimiseerd
          </span>
        )}
      </div>

      {/* Main Two-Column Fusion CV (Option A — Steel Navy & Cyan) */}
      <article className="bg-white dark:bg-[#0d1624] rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-lg print:shadow-none print:border-none print:rounded-none print:bg-white">
        {/* Curved top accent ribbon echoing the original PDF */}
        <div
          className="cv-print-exact h-[18px] print:h-[10px] w-full"
          style={{
            background: "linear-gradient(90deg, #0f2942 0%, #0284c7 65%, #38bdf8 100%)",
          }}
        />

        <div className="grid grid-cols-1 md:grid-cols-[260px_1fr] print:grid-cols-[212px_1fr]">
          {/* LEFT SIDEBAR */}
          <aside className="cv-print-exact relative bg-[#eef3f9] dark:bg-[#132238] print:bg-[#eef3f9] px-6 py-7 space-y-5 print:px-4 print:py-3 print:space-y-3 border-b md:border-b-0 md:border-r border-[#d5e2f0] dark:border-slate-700/80 print:border-[#d5e2f0] md:rounded-br-[42px] print:rounded-br-[28px]">
            {/* Curved inner corner notch matching original PDF silhouette */}
            <div
              aria-hidden="true"
              className="hidden md:block print:block pointer-events-none absolute top-0 -right-[26px] print:-right-[20px] w-[26px] h-[26px] print:w-[20px] print:h-[20px]"
              style={{
                background:
                  "radial-gradient(circle at bottom right, transparent 25px, var(--cv-notch-color, #eef3f9) 26px)",
              }}
            />

            {/* PROFIEL */}
            <section className="space-y-2 print:space-y-1">
              <h3 className="text-[11px] print:text-[10px] font-extrabold tracking-[0.1em] uppercase text-[#0284c7] dark:text-sky-400 print:text-[#0284c7] pb-1 print:pb-0.5 border-b-[1.5px] border-[#cbd9e8] dark:border-slate-700 print:border-[#cbd9e8]">
                Profiel
              </h3>
              <p className="text-[11.5px] print:text-[9.75px] leading-relaxed print:leading-[1.38] text-[#1e3a5f] dark:text-slate-200 print:text-[#1e3a5f]">
                Mijn naam is Joeri Lommers. Ik ben 25 jaar en woon in Kalmthout. Momenteel werk ik
                aan een graduaat programmeren aan de AP Hogeschool in Antwerpen. Programmeren,
                cloudarchitectuur, computer hardware en besturingssystemen interesseren mij het
                meest. Ik ben vooral rustig, respectvol, hulpvaardig en goed met cijfers.
              </p>
            </section>

            {/* CONTACT */}
            <section className="space-y-2.5 print:space-y-1">
              <h3 className="text-[11px] print:text-[10px] font-extrabold tracking-[0.1em] uppercase text-[#0284c7] dark:text-sky-400 print:text-[#0284c7] pb-1 print:pb-0.5 border-b-[1.5px] border-[#cbd9e8] dark:border-slate-700 print:border-[#cbd9e8]">
                Contact
              </h3>

              <div className="space-y-2 print:space-y-1.5 text-[11.5px] print:text-[9.75px] print:leading-[1.35] text-[#1e3a5f] dark:text-slate-200 print:text-[#1e3a5f]">
                <div>
                  <span className="block text-[9.5px] print:text-[8.5px] font-bold tracking-[0.06em] uppercase text-slate-500 dark:text-slate-400 print:text-slate-500">
                    Telefoon
                  </span>
                  <RedactedValue
                    value={privateFields.phone}
                    widthClass="w-32 mt-1 print:mt-0.5"
                    hrefPrefix="tel:"
                  />
                </div>

                <div>
                  <span className="block text-[9.5px] print:text-[8.5px] font-bold tracking-[0.06em] uppercase text-slate-500 dark:text-slate-400 print:text-slate-500">
                    Adres
                  </span>
                  <div className="space-y-0.5">
                    <div>
                      <RedactedValue value={privateFields.address} widthClass="w-40 mt-1 print:mt-0.5" />
                    </div>
                    <div>
                      <RedactedValue value={privateFields.city} widthClass="w-28 mt-0.5" />
                    </div>
                  </div>
                </div>

                <div>
                  <span className="block text-[9.5px] print:text-[8.5px] font-bold tracking-[0.06em] uppercase text-slate-500 dark:text-slate-400 print:text-slate-500">
                    E-mail
                  </span>
                  <RedactedValue
                    value={privateFields.email}
                    widthClass="w-44 mt-1 print:mt-0.5"
                    hrefPrefix="mailto:"
                    className="break-all"
                  />
                </div>

                <div>
                  <span className="block text-[9.5px] print:text-[8.5px] font-bold tracking-[0.06em] uppercase text-slate-500 dark:text-slate-400 print:text-slate-500">
                    Geboortedatum / Plaats
                  </span>
                  <div className="space-y-0.5">
                    <div>
                      <RedactedValue value={privateFields.birthdate} widthClass="w-24 mt-1 print:mt-0.5" />
                    </div>
                    <div>
                      <RedactedValue value={privateFields.birthplace} widthClass="w-32 mt-0.5" />
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* TALEN */}
            <section className="space-y-2 print:space-y-1">
              <h3 className="text-[11px] print:text-[10px] font-extrabold tracking-[0.1em] uppercase text-[#0284c7] dark:text-sky-400 print:text-[#0284c7] pb-1 print:pb-0.5 border-b-[1.5px] border-[#cbd9e8] dark:border-slate-700 print:border-[#cbd9e8]">
                Talen
              </h3>
              <ul className="space-y-1 print:space-y-0.5 text-[11.5px] print:text-[9.75px] print:leading-[1.35] text-[#1e3a5f] dark:text-slate-200 print:text-[#1e3a5f]">
                <li>
                  <strong className="text-[#0f2942] dark:text-white print:text-[#0f2942]">
                    Nederlands:
                  </strong>{" "}
                  moedertaal
                </li>
                <li>
                  <strong className="text-[#0f2942] dark:text-white print:text-[#0f2942]">
                    Engels:
                  </strong>{" "}
                  zeer goede kennis
                </li>
                <li>
                  <strong className="text-[#0f2942] dark:text-white print:text-[#0f2942]">
                    Frans:
                  </strong>{" "}
                  basiskennis
                </li>
              </ul>
            </section>

            {/* CURSUSSEN & CERTIFICATEN */}
            <section className="space-y-1.5 print:space-y-1">
              <h3 className="text-[11px] print:text-[10px] font-extrabold tracking-[0.1em] uppercase text-[#0284c7] dark:text-sky-400 print:text-[#0284c7] pb-1 print:pb-0.5 border-b-[1.5px] border-[#cbd9e8] dark:border-slate-700 print:border-[#cbd9e8]">
                Cursussen &amp; Certificaten
              </h3>
              <div className="text-[11.5px] print:text-[9.75px] print:leading-[1.35] text-[#1e3a5f] dark:text-slate-200 print:text-[#1e3a5f] space-y-0.5">
                <p className="font-bold text-[#0f2942] dark:text-white print:text-[#0f2942]">
                  Basisveiligheid VCA
                </p>
                <p className="text-[11px] print:text-[9.5px]">Constructiv • Jun 2018</p>
                <div className="pt-0.5">
                  <span className="block text-[9.5px] print:text-[8.5px] font-bold tracking-[0.06em] uppercase text-slate-500 dark:text-slate-400 print:text-slate-500">
                    Diploma
                  </span>
                  <RedactedValue value={privateFields.vcaNumber} widthClass="w-36 mt-1 print:mt-0.5" />
                </div>
              </div>
            </section>

            {/* HOBBY'S */}
            <section className="space-y-2 print:space-y-1">
              <h3 className="text-[11px] print:text-[10px] font-extrabold tracking-[0.1em] uppercase text-[#0284c7] dark:text-sky-400 print:text-[#0284c7] pb-1 print:pb-0.5 border-b-[1.5px] border-[#cbd9e8] dark:border-slate-700 print:border-[#cbd9e8]">
                Hobby&apos;s
              </h3>
              <ul className="space-y-1 print:space-y-0.5 text-[11.5px] print:text-[9.75px] print:leading-[1.35] text-[#1e3a5f] dark:text-slate-200 print:text-[#1e3a5f]">
                <li>Gamen</li>
                <li>Brouwen</li>
                <li>Knutselen</li>
                <li>Programmeren</li>
                <li>DJ-team</li>
              </ul>
            </section>

            {/* EIGEN PROGRAMMEERPROJECTEN */}
            <section className="space-y-2 print:space-y-1">
              <h3 className="text-[11px] print:text-[10px] font-extrabold tracking-[0.1em] uppercase text-[#0284c7] dark:text-sky-400 print:text-[#0284c7] pb-1 print:pb-0.5 border-b-[1.5px] border-[#cbd9e8] dark:border-slate-700 print:border-[#cbd9e8]">
                Eigen Programmeerprojecten
              </h3>
              <ul className="space-y-1 print:space-y-0.5 text-[11.5px] print:text-[9.75px] print:leading-[1.35] text-[#1e3a5f] dark:text-slate-200 print:text-[#1e3a5f]">
                <li>AI-assistent</li>
                <li>Dashboard app</li>
                <li>Multiplayer web kaart spel</li>
                <li>Locatiegebaseerde AR game</li>
                <li>Boot restaureren</li>
                <li>Een medisch exoskelet</li>
              </ul>
            </section>
          </aside>

          {/* RIGHT MAIN COLUMN */}
          <main className="px-6 sm:px-9 py-7 sm:py-8 space-y-6 print:px-5 print:py-3 print:space-y-2.5">
            {/* Stacked Bold Name Header */}
            <header className="pl-3.5 border-l-4 border-[#0284c7]">
              <h1 className="text-3xl sm:text-[40px] print:text-[32px] font-black uppercase tracking-[0.03em] leading-[0.98] print:leading-[0.94] text-[#0f2942] dark:text-white print:text-[#0f2942]">
                Joeri
                <br />
                Lommers
              </h1>
              <p className="mt-2 print:mt-1 text-xs sm:text-[13px] print:text-[11px] font-semibold text-[#0284c7] dark:text-sky-400 print:text-[#0284c7]">
                Full-Stack &amp; .NET Software Developer • Graduaat Programmeren
              </p>
            </header>

            {/* WERKERVARING */}
            <section className="space-y-3 print:space-y-1.5">
              <h2 className="text-xs print:text-[10.5px] font-extrabold uppercase tracking-[0.09em] text-[#0f2942] dark:text-white print:text-[#0f2942] pb-1 print:pb-0.5 border-b-2 border-[#0284c7]">
                Werkervaring
              </h2>

              <div className="space-y-3 print:space-y-2">
                {/* Active Internship */}
                <div className="space-y-1 print:space-y-0.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-2">
                    <h3 className="text-[12.5px] print:text-[11px] font-bold text-[#0f2942] dark:text-white print:text-[#0f2942]">
                      Aertssen NV — Software Engineering Stagiair (WPL)
                    </h3>
                    <span className="text-[10.5px] print:text-[9.5px] font-semibold text-[#0284c7] dark:text-sky-400 print:text-[#0284c7] whitespace-nowrap">
                      Sept 2026 – Heden
                    </span>
                  </div>
                  <p className="text-[11px] print:text-[9.5px] font-medium text-slate-500 dark:text-slate-400 print:text-slate-600">
                    Monitoring, Cloud Automation &amp; BlueDolphin Integratie
                  </p>
                  <ul className="list-disc pl-4 space-y-1 print:space-y-0.5 text-[11px] print:text-[9.5px] leading-relaxed print:leading-[1.35] text-slate-800 dark:text-slate-200 print:text-slate-800">
                    {INTERNSHIP_HIGHLIGHTS.map((item) => (
                      <li key={item.label}>
                        <strong className="text-[#0f2942] dark:text-white print:text-[#0f2942]">
                          {item.label}:
                        </strong>{" "}
                        {item.text}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* HVTegels */}
                <div className="space-y-1 print:space-y-0.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-2">
                    <h3 className="text-[12.5px] print:text-[11px] font-bold text-[#0f2942] dark:text-white print:text-[#0f2942]">
                      HVTegels — Studentenjob App Developer
                    </h3>
                    <span className="text-[10.5px] print:text-[9.5px] font-semibold text-[#0284c7] dark:text-sky-400 print:text-[#0284c7] whitespace-nowrap">
                      Juli 2024
                    </span>
                  </div>
                  <ul className="list-disc pl-4 space-y-0.5 text-[11px] print:text-[9.5px] leading-relaxed print:leading-[1.35] text-slate-800 dark:text-slate-200 print:text-slate-800">
                    <li>
                      Applicatie ontwikkeld met{" "}
                      <strong className="text-[#0f2942] dark:text-white print:text-[#0f2942]">
                        .NET MAUI
                      </strong>
                      .
                    </li>
                  </ul>
                </div>

                {/* Helpdesk Aertssen */}
                <div className="space-y-1 print:space-y-0.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-2">
                    <h3 className="text-[12.5px] print:text-[11px] font-bold text-[#0f2942] dark:text-white print:text-[#0f2942]">
                      Helpdesk Aertssen — Stage
                    </h3>
                    <span className="text-[10.5px] print:text-[9.5px] font-semibold text-[#0284c7] dark:text-sky-400 print:text-[#0284c7] whitespace-nowrap">
                      April 2020
                    </span>
                  </div>
                  <ul className="list-disc pl-4 space-y-0.5 text-[11px] print:text-[9.5px] leading-relaxed print:leading-[1.35] text-slate-800 dark:text-slate-200 print:text-slate-800">
                    <li>Netwerkinfrastructuur opstellen</li>
                    <li>Werking van gsm-app uitleggen</li>
                  </ul>
                </div>

                {/* Strijboshof */}
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-2">
                    <h3 className="text-[12.5px] print:text-[11px] font-bold text-[#0f2942] dark:text-white print:text-[#0f2942]">
                      Strijboshof — Ober (Studentenjob)
                    </h3>
                    <span className="text-[10.5px] print:text-[9.5px] font-semibold text-[#0284c7] dark:text-sky-400 print:text-[#0284c7] whitespace-nowrap">
                      Maart 2019 – 2021
                    </span>
                  </div>
                </div>
              </div>
            </section>

            {/* SCHOOLPROJECTEN */}
            <section className="space-y-3 print:space-y-1.5">
              <h2 className="text-xs print:text-[10.5px] font-extrabold uppercase tracking-[0.09em] text-[#0f2942] dark:text-white print:text-[#0f2942] pb-1 print:pb-0.5 border-b-2 border-[#0284c7]">
                Schoolprojecten
              </h2>

              <div className="space-y-3 print:space-y-2">
                <div className="space-y-1 print:space-y-0.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-2">
                    <h3 className="text-[12.5px] print:text-[11px] font-bold text-[#0f2942] dark:text-white print:text-[#0f2942]">
                      Digital Twin Oosterweelverbinding — Equans (Antwerpen)
                    </h3>
                    <span className="text-[10.5px] print:text-[9.5px] font-semibold text-[#0284c7] dark:text-sky-400 print:text-[#0284c7] whitespace-nowrap">
                      Unity • Digital Twin
                    </span>
                  </div>
                  <ul className="list-disc pl-4 space-y-0.5 text-[11px] print:text-[9.5px] leading-relaxed print:leading-[1.35] text-slate-800 dark:text-slate-200 print:text-slate-800">
                    <li>
                      3D-mirror en digital twin van de Oosterweelverbinding-tunnel ontwikkeld in
                      samenwerking met Equans.
                    </li>
                    <li>
                      Doel: PLC-sturingen die de tunnel aansturen kunnen testen en valideren nog
                      vóór de constructie voltooid is.
                    </li>
                  </ul>
                </div>

                <div className="space-y-1 print:space-y-0.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-2">
                    <h3 className="text-[12.5px] print:text-[11px] font-bold text-[#0f2942] dark:text-white print:text-[#0f2942]">
                      VR-Simulatie Autisme Triggers — Internationaal Project
                    </h3>
                    <span className="text-[10.5px] print:text-[9.5px] font-semibold text-[#0284c7] dark:text-sky-400 print:text-[#0284c7] whitespace-nowrap">
                      Unity • VR
                    </span>
                  </div>
                  <ul className="list-disc pl-4 space-y-0.5 text-[11px] print:text-[9.5px] leading-relaxed print:leading-[1.35] text-slate-800 dark:text-slate-200 print:text-slate-800">
                    <li>
                      Internationaal groepsproject met 4 studenten van verschillende nationaliteiten.
                    </li>
                    <li>
                      Configureerbare VR-omgeving voor prikkels bij autisme: visuele beperking met
                      regen, luide en zachte geluiden, en kleine tot grote mensenmassa&apos;s.
                    </li>
                  </ul>
                </div>
              </div>
            </section>

            {/* OPLEIDING */}
            <section className="space-y-3 print:space-y-1.5">
              <h2 className="text-xs print:text-[10.5px] font-extrabold uppercase tracking-[0.09em] text-[#0f2942] dark:text-white print:text-[#0f2942] pb-1 print:pb-0.5 border-b-2 border-[#0284c7]">
                Opleiding
              </h2>

              <div className="space-y-2.5 print:space-y-1.5">
                <div className="space-y-0.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-2">
                    <h3 className="text-[12.5px] print:text-[11px] font-bold text-[#0f2942] dark:text-white print:text-[#0f2942]">
                      AP Hogeschool — Graduaat Programmeren
                    </h3>
                    <span className="text-[10.5px] print:text-[9.5px] font-semibold text-[#0284c7] dark:text-sky-400 print:text-[#0284c7] whitespace-nowrap">
                      2024 – 2026
                    </span>
                  </div>
                  <ul className="list-disc pl-4 space-y-0.5 text-[11px] print:text-[9.5px] leading-relaxed print:leading-[1.35] text-slate-800 dark:text-slate-200 print:text-slate-800">
                    <li>
                      Programmeren: OOP, Java, SQL, .NET, Flutter, Spring Boot, Kotlin en Angular
                    </li>
                    <li>Besturingssystemen (Linux) &amp; Software Security</li>
                  </ul>
                </div>

                <div className="space-y-0.5">
                  <h3 className="text-[12.5px] print:text-[11px] font-bold text-[#0f2942] dark:text-white print:text-[#0f2942]">
                    Gitok — ICT
                  </h3>
                  <ul className="list-disc pl-4 space-y-0.5 text-[11px] print:text-[9.5px] leading-relaxed print:leading-[1.35] text-slate-800 dark:text-slate-200 print:text-slate-800">
                    <li>Programmeren: C#, HTML, CSS, PLC en Arduino</li>
                    <li>Computer hardware &amp; Besturingssystemen (Windows)</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-[12.5px] print:text-[11px] font-bold text-[#0f2942] dark:text-white print:text-[#0f2942]">
                    Gitok — Industriële wetenschappen
                  </h3>
                </div>
              </div>
            </section>

            {/* VAARDIGHEDEN */}
            <section className="space-y-2.5 print:space-y-1">
              <h2 className="text-xs print:text-[10.5px] font-extrabold uppercase tracking-[0.09em] text-[#0f2942] dark:text-white print:text-[#0f2942] pb-1 print:pb-0.5 border-b-2 border-[#0284c7]">
                Vaardigheden
              </h2>

              <div className="space-y-2.5 print:space-y-1">
                <div>
                  <h3 className="text-[10.5px] print:text-[9.5px] font-bold text-[#0f2942] dark:text-slate-200 print:text-[#0f2942] mb-1.5 print:mb-0.5">
                    Backend, Cloud &amp; 3D/VR
                  </h3>
                  <div className="flex flex-wrap gap-1.5 print:gap-[3px]">
                    {BACKEND_CLOUD_VR_SKILLS.map((skill) => (
                      <span
                        key={skill}
                        className="cv-print-exact text-[10px] print:text-[8.5px] font-semibold text-[#0369a1] dark:text-sky-300 print:text-[#0369a1] bg-[#e0f2fe] dark:bg-sky-500/15 print:bg-[#e0f2fe] border border-[#bae6fd] dark:border-sky-500/30 print:border-[#bae6fd] px-2 py-0.5 print:px-[5px] print:py-[1px] rounded-[5px]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-[10.5px] print:text-[9.5px] font-bold text-[#0f2942] dark:text-slate-200 print:text-[#0f2942] mb-1.5 print:mb-0.5">
                    Frontend, Data &amp; DevOps
                  </h3>
                  <div className="flex flex-wrap gap-1.5 print:gap-[3px]">
                    {FRONTEND_DATA_DEVOPS_SKILLS.map((skill) => (
                      <span
                        key={skill}
                        className="cv-print-exact text-[10px] print:text-[8.5px] font-semibold text-[#0369a1] dark:text-sky-300 print:text-[#0369a1] bg-[#e0f2fe] dark:bg-sky-500/15 print:bg-[#e0f2fe] border border-[#bae6fd] dark:border-sky-500/30 print:border-[#bae6fd] px-2 py-0.5 print:px-[5px] print:py-[1px] rounded-[5px]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-[10.5px] print:text-[9.5px] font-bold text-[#0f2942] dark:text-slate-200 print:text-[#0f2942] mb-1.5 print:mb-0.5">
                    AI-tools &amp; Agentic Workflows
                  </h3>
                  <div className="flex flex-wrap gap-1.5 print:gap-[3px]">
                    {AI_WORKFLOW_SKILLS.map((skill) => (
                      <span
                        key={skill}
                        className="cv-print-exact text-[10px] print:text-[8.5px] font-semibold text-[#0369a1] dark:text-sky-300 print:text-[#0369a1] bg-[#e0f2fe] dark:bg-sky-500/15 print:bg-[#e0f2fe] border border-[#bae6fd] dark:border-sky-500/30 print:border-[#bae6fd] px-2 py-0.5 print:px-[5px] print:py-[1px] rounded-[5px]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-[10.5px] print:text-[9.5px] font-bold text-[#0f2942] dark:text-slate-200 print:text-[#0f2942] mb-1.5 print:mb-0.5">
                    Persoonlijke Vaardigheden &amp; Soft Skills
                  </h3>
                  <div className="flex flex-wrap gap-1.5 print:gap-[3px]">
                    {SOFT_SKILLS.map((skill) => (
                      <span
                        key={skill}
                        className="cv-print-exact text-[10px] print:text-[8.5px] font-semibold text-slate-700 dark:text-slate-200 print:text-slate-700 bg-slate-100 dark:bg-slate-800/80 print:bg-slate-100 border border-slate-300/80 dark:border-slate-700 print:border-slate-300 px-2 py-0.5 print:px-[5px] print:py-[1px] rounded-[5px]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          </main>
        </div>
      </article>
    </div>
  );
}
