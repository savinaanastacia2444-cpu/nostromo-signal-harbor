import { useState } from "react";
import { Server, Database, Network, ShieldCheck, Cloud, Cpu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "./language";
import { text } from "@/lib/site-data";
const nodes = [
  {
    name: "Compute",
    Icon: Server,
    ru: "Вычислительные ресурсы для корпоративных задач.",
    en: "Computing resources for enterprise workloads.",
    uz: "Korporativ vazifalar uchun hisoblash resurslari.",
  },
  {
    name: "Storage",
    Icon: Database,
    ru: "Надёжное хранение и доступность данных.",
    en: "Reliable storage and data availability.",
    uz: "Ishonchli saqlash va maʼlumot mavjudligi.",
  },
  {
    name: "Networking",
    Icon: Network,
    ru: "Единая сеть для всех компонентов инфраструктуры.",
    en: "One network connecting your infrastructure.",
    uz: "Infratuzilmani birlashtiruvchi yagona tarmoq.",
  },
  {
    name: "Security",
    Icon: ShieldCheck,
    ru: "Защита на каждом уровне цифровой среды.",
    en: "Protection at every level of your digital environment.",
    uz: "Raqamli muhitning har darajasida himoya.",
  },
  {
    name: "Cloud",
    Icon: Cloud,
    ru: "Гибкая и масштабируемая облачная среда.",
    en: "Flexible and scalable cloud environments.",
    uz: "Moslashuvchan va kengayadigan bulutli muhit.",
  },
  {
    name: "Artificial Intelligence",
    Icon: Cpu,
    ru: "AI-платформы, встроенные в бизнес-процессы.",
    en: "AI platforms integrated into business processes.",
    uz: "Biznes jarayonlariga integratsiyalangan AI.",
  },
];
export function Ecosystem() {
  const [selected, setSelected] = useState(0);
  const { lang } = useLanguage();
  const active = nodes[selected];
  return (
    <div className="ecosystem">
      <div className="ecosystem-diagram">
        <svg viewBox="0 0 600 340" aria-hidden="true">
          <path d="M110 65L300 170L490 65M110 170H490M110 275L300 170L490 275" />
        </svg>
        <div className="ecosystem-center">
          <span className="system-dot" />
          NOSTROMO<small>SYSTEM INTEGRATOR</small>
        </div>
        <div className="ecosystem-nodes">
          {nodes.map(({ name, Icon }, i) => (
            <Button
              key={name}
              variant="outline"
              className={`ecosystem-node node-${i} ${selected === i ? "selected" : ""}`}
              onClick={() => setSelected(i)}
            >
              <Icon size={20} />
              <span>{name}</span>
            </Button>
          ))}
        </div>
      </div>
      <div className="ecosystem-caption">
        <span className="eyebrow">CONNECTED BY NOSTROMO</span>
        <h3>{active?.name}</h3>
        <p>{active && text(lang, active.ru, active.en, active.uz)}</p>
      </div>
    </div>
  );
}
