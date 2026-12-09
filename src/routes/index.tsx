import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowUpRight,
  ArrowDown,
  Layers,
  ShieldCheck,
  Network,
  Headset,
  ChevronRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/components/site/language";
import { text, industries, localized } from "@/lib/site-data";
import { media } from "@/lib/media";
import { ProjectCTA, SectionLink } from "@/components/site/shell";
import { SolutionGrid } from "@/components/site/solutions";
import { Ecosystem } from "@/components/site/ecosystem";
export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "NOSTROMO — Technology Integration & Digital Infrastructure" },
      {
        name: "description",
        content:
          "Комплексные IT-решения NOSTROMO: инфраструктура, искусственный интеллект, кибербезопасность и дата-центры в Узбекистане.",
      },
      { property: "og:title", content: "NOSTROMO — Технологическая основа бизнеса" },
      {
        property: "og:description",
        content: "Системная интеграция, AI, корпоративная инфраструктура и кибербезопасность.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});
function Index() {
  const { lang } = useLanguage();
  return (
    <>
      <section className="hero">
        <video
          className="hero-video"
          autoPlay
          muted
          loop
          playsInline
          poster={media.poster}
          aria-hidden="true"
        >
          <source src={media.webm} type="video/webm" />
          <source src={media.video} type="video/mp4" />
        </video>
        <div className="hero-shade" />
        <div className="hero-content container">
          <div className="hero-eyebrow">
            <span className="status-dot" />
            TECHNOLOGY INTEGRATION & DIGITAL INFRASTRUCTURE
          </div>
          <h1>
            {text(
              lang,
              "Создаём технологическую основу бизнеса будущего.",
              "Building the technology foundation of tomorrow’s business.",
              "Kelajak biznesining texnologik poydevorini yaratamiz.",
            )}
          </h1>
          <p>
            {text(
              lang,
              "Комплексные IT-решения. Инфраструктура.",
              "Integrated IT solutions. Infrastructure.",
              "Kompleks IT yechimlar. Infratuzilma.",
            )}
            <br />
            {text(
              lang,
              "Искусственный интеллект. Кибербезопасность.",
              "Artificial intelligence. Cybersecurity.",
              "Sunʼiy intellekt. Kiberxavfsizlik.",
            )}
          </p>
          <div className="hero-actions">
            <Button asChild className="hero-primary">
              <Link to="/solutions">
                {text(lang, "Наши решения", "Our solutions", "Yechimlarimiz")}
                <ArrowUpRight />
              </Link>
            </Button>
            <Button asChild variant="outline" className="hero-secondary">
              <Link to="/contacts">
                {text(lang, "Обсудить проект", "Discuss a project", "Loyihani muhokama qilish")}
                <ArrowUpRight />
              </Link>
            </Button>
          </div>
        </div>
        <div className="hero-bottom container">
          <a href="#expertise" className="scroll-link">
            <span className="scroll-circle">
              <ArrowDown size={15} />
            </span>
            {text(
              lang,
              "Откройте возможности",
              "Explore the possibilities",
              "Imkoniyatlarni kashf eting",
            )}
          </a>
          <span className="hero-location">
            TASHKENT, UZBEKISTAN <span>41°18′N 69°16′E</span>
          </span>
        </div>
        <div className="hero-side-label">ENGINEERING YOUR DIGITAL FUTURE</div>
      </section>
      <section className="technology-band">
        <div className="container technology-band-inner">
          <span>
            {text(
              lang,
              "Технологии, с которыми работаем",
              "Technology we work with",
              "Biz ishlaydigan texnologiyalar",
            )}
          </span>
          <div className="manufacturer-preview">
            <strong className="nvidia">NVIDIA</strong>
            <strong className="hpe">HPE</strong>
            <strong className="dell">
              Dell <small>Technologies</small>
            </strong>
            <strong className="cisco">cisco</strong>
            <strong className="lenovo">Lenovo</strong>
            <strong className="microsoft">
              <i />
              Microsoft
            </strong>
          </div>
          <Link to="/partners" aria-label="Все производители">
            <ArrowUpRight size={20} />
          </Link>
        </div>
      </section>
      <section id="expertise" className="section container">
        <div className="section-heading">
          <div>
            <span className="eyebrow">
              <span className="tiny-square" />
              {text(
                lang,
                "ИНТЕГРАЦИЯ БЕЗ ГРАНИЦ",
                "INTEGRATION WITHOUT LIMITS",
                "CHEGARASIZ INTEGRATSIYA",
              )}
            </span>
            <h2>
              {text(
                lang,
                "Технологии, объединяющие инфраструктуру и бизнес.",
                "Technology connecting infrastructure and business.",
                "Infratuzilma va biznesni birlashtiruvchi texnologiyalar.",
              )}
            </h2>
          </div>
          <div className="section-heading-aside">
            <p>
              {text(
                lang,
                "NOSTROMO — системный интегратор полного цикла. Объединяем технологии, экспертизу и понимание бизнеса в решения, которые работают.",
                "NOSTROMO is a full-cycle system integrator. We bring together technology, expertise and business insight to deliver solutions that work.",
                "NOSTROMO — toʻliq siklli tizim integratori. Texnologiya, tajriba va biznesni anglashni samarali yechimlarga birlashtiramiz.",
              )}
            </p>
            <SectionLink
              to="/about"
              label={text(lang, "О компании", "About NOSTROMO", "Kompaniya haqida")}
            />
          </div>
        </div>
        <div className="expertise-strip">
          {[
            [
              Layers,
              "Полный цикл интеграции",
              "End-to-end integration",
              "Toʻliq siklli integratsiya",
            ],
            [Network, "Корпоративная экспертиза", "Enterprise expertise", "Korporativ tajriba"],
            [
              ShieldCheck,
              "Технологическая надёжность",
              "Technology reliability",
              "Texnologik ishonchlilik",
            ],
            [Headset, "Долгосрочная поддержка", "Long-term support", "Uzoq muddatli yordam"],
          ].map(([Icon, ru, en, uz], i) => {
            const Component = Icon as typeof Layers;
            return (
              <div key={i}>
                <Component size={25} />
                <span>{text(lang, ru as string, en as string, uz as string)}</span>
                <small>0{i + 1}</small>
              </div>
            );
          })}
        </div>
      </section>
      <section className="section solutions-section">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">
                <span className="tiny-square" />
                {text(lang, "НАШИ КОМПЕТЕНЦИИ", "OUR EXPERTISE", "BIZNING KOMPETENSIYALAR")}
              </span>
              <h2>
                {text(
                  lang,
                  "Архитектура ваших возможностей.",
                  "The architecture of your possibilities.",
                  "Imkoniyatlaringiz arxitekturasi.",
                )}
              </h2>
            </div>
            <SectionLink
              to="/solutions"
              label={text(lang, "Все решения", "All solutions", "Barcha yechimlar")}
            />
          </div>
          <SolutionGrid compact />
        </div>
      </section>
      <section className="section container">
        <div className="section-heading">
          <div>
            <span className="eyebrow">
              <span className="tiny-square" />
              ONE CONNECTED ECOSYSTEM
            </span>
            <h2>
              {text(
                lang,
                "От отдельных технологий — к единой цифровой экосистеме.",
                "From individual technologies to one digital ecosystem.",
                "Alohida texnologiyalardan yagona raqamli ekotizimga.",
              )}
            </h2>
          </div>
        </div>
        <Ecosystem />
      </section>
      <section className="section industries-section">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">
                <span className="tiny-square" />
                {text(lang, "ОТРАСЛЕВЫЕ РЕШЕНИЯ", "INDUSTRY SOLUTIONS", "SOHAVIY YECHIMLAR")}
              </span>
              <h2>
                {text(
                  lang,
                  "Понимаем технологии. Знаем ваш бизнес.",
                  "We understand technology. We know your business.",
                  "Texnologiyani tushunamiz. Biznesingizni bilamiz.",
                )}
              </h2>
            </div>
            <SectionLink
              to="/industries"
              label={text(lang, "Все отрасли", "All industries", "Barcha sohalar")}
            />
          </div>
          <div className="industry-grid">
            {industries.slice(0, 4).map((ind, i) => (
              <Link to="/industries" key={i} className="industry-item">
                <span>0{i + 1}</span>
                <h3>{localized(ind.slice(0, 3), lang)}</h3>
                <ChevronRight size={20} />
              </Link>
            ))}
          </div>
        </div>
      </section>
      <ProjectCTA />
    </>
  );
}
