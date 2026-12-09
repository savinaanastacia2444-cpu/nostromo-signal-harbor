import { createFileRoute } from "@tanstack/react-router";
import { useRef, useState, type FormEvent } from "react";
import { ArrowUpRight, CheckCircle2, LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/components/site/language";
import { PageHeading } from "@/components/site/shell";
import { text, solutions, localized } from "@/lib/site-data";
import { sendContact } from "@/lib/contact.functions";
import { pageHead } from "@/lib/page-head";
export const Route = createFileRoute("/contacts")({
  component: Contacts,
  head: () =>
    pageHead(
      "Контакты",
      "Обсудите IT-проект с NOSTROMO. Ташкент, ул. Хусейна Байкары, 87-а. +998 90 370-65-95, info@nostromo.uz.",
    ),
});
function Contacts() {
  const { lang } = useLanguage();
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const key = useRef("");
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy) return;
    const f = new FormData(e.currentTarget);
    setError("");
    setBusy(true);
    if (!key.current) key.current = crypto.randomUUID();
    try {
      await sendContact({
        data: {
          name: String(f.get("name") ?? ""),
          company: String(f.get("company") ?? ""),
          position: String(f.get("position") ?? ""),
          phone: String(f.get("phone") ?? ""),
          email: String(f.get("email") ?? ""),
          interest: String(f.get("interest") ?? ""),
          message: String(f.get("message") ?? ""),
          website: String(f.get("website") ?? ""),
          request_key: key.current,
        },
      });
      setSent(true);
    } catch {
      setError(
        text(
          lang,
          "Не удалось отправить запрос. Проверьте поля и попробуйте ещё раз.",
          "Unable to send your request. Check the fields and try again.",
          "Soʻrov yuborilmadi. Maydonlarni tekshirib, qayta urinib koʻring.",
        ),
      );
    } finally {
      setBusy(false);
    }
  }
  const fields = [
    ["name", "Имя", "Name", "Ism", "text", true],
    ["company", "Компания", "Company", "Kompaniya", "text", true],
    ["position", "Должность", "Position", "Lavozim", "text", false],
    ["phone", "Телефон", "Phone", "Telefon", "tel", true],
    ["email", "Электронная почта", "Email", "Elektron pochta", "email", true],
  ] as const;
  return (
    <>
      <PageHeading
        eyebrow="LET’S TALK TECHNOLOGY"
        title={text(
          lang,
          "Обсудим ваш следующий проект.",
          "Let’s discuss your next project.",
          "Keyingi loyihangizni muhokama qilamiz.",
        )}
        description={text(
          lang,
          "Расскажите о задачах вашего бизнеса. Мы поможем подобрать оптимальное технологическое решение.",
          "Tell us about your business challenges. We will help you find the right technology solution.",
          "Biznesingiz vazifalari haqida ayting. Eng maqbul texnologik yechimni tanlashga yordam beramiz.",
        )}
      />
      <div className="container page-content contact-layout">
        <div className="contact-info">
          <span className="eyebrow mb-6">NOSTROMO / TASHKENT</span>
          <a href="tel:+998903706595">+998 90 370-65-95</a>
          <a href="mailto:info@nostromo.uz">info@nostromo.uz</a>
          <div className="address">
            <h3 className="text-foreground">
              {text(lang, "Наш адрес", "Our address", "Manzilimiz")}
            </h3>
            {text(
              lang,
              "Республика Узбекистан, г. Ташкент, Бектемирский район, ул. Хусейна Байкары, 87-а.",
              "87-a Hussein Bayqara Street, Bektemir District, Tashkent, Republic of Uzbekistan.",
              "Oʻzbekiston Respublikasi, Toshkent shahri, Bektemir tumani, Husayn Boyqaro koʻchasi, 87-a.",
            )}
            <Button asChild variant="link" className="px-0 mt-4">
              <a
                href="https://www.google.com/maps/search/?api=1&query=Tashkent+Hussein+Bayqara+87"
                target="_blank"
                rel="noreferrer"
              >
                {text(lang, "Открыть на карте", "View on map", "Xaritada koʻrish")}
                <ArrowUpRight />
              </a>
            </Button>
          </div>
          <div className="company-facts">
            {text(lang, "Юридическое наименование", "Legal company name", "Yuridik nomi")}: ООО
            «NOSTROMO»
            <br />
            {text(lang, "ИНН", "Tax ID", "STIR")}: 313 449 588
          </div>
        </div>
        {sent ? (
          <div className="success-message" role="status">
            <CheckCircle2 size={45} />
            <h2>
              {text(
                lang,
                "Ваш запрос принят.",
                "Your request has been received.",
                "Soʻrovingiz qabul qilindi.",
              )}
            </h2>
            <p>
              {text(
                lang,
                "Спасибо за обращение в NOSTROMO. Ваше сообщение сохранено для рассмотрения нашей командой.",
                "Thank you for contacting NOSTROMO. Your message has been saved for our team to review.",
                "NOSTROMO bilan bogʻlanganingiz uchun rahmat. Xabaringiz jamoamiz tomonidan koʻrib chiqish uchun saqlandi.",
              )}
            </p>
            <Button
              variant="outline"
              className="mt-7"
              onClick={() => {
                setSent(false);
                key.current = "";
              }}
            >
              {text(
                lang,
                "Отправить ещё один запрос",
                "Send another request",
                "Yana soʻrov yuborish",
              )}
            </Button>
          </div>
        ) : (
          <form className="contact-form" onSubmit={submit}>
            {fields.map(([name, ru, en, uz, type, required]) => (
              <label key={name} className={"form-field " + (name === "email" ? "form-wide" : "")}>
                {text(lang, ru, en, uz)}
                {required ? " *" : ""}
                <input
                  name={name}
                  type={type}
                  required={required}
                  minLength={
                    required ? (name === "phone" ? 7 : name === "email" ? undefined : 2) : undefined
                  }
                  maxLength={name === "phone" ? 40 : name === "email" ? 254 : 120}
                  autoComplete={
                    name === "name"
                      ? "name"
                      : name === "phone"
                        ? "tel"
                        : name === "email"
                          ? "email"
                          : name === "company"
                            ? "organization"
                            : "organization-title"
                  }
                  placeholder={name === "phone" ? "+998" : undefined}
                />
              </label>
            ))}
            <label className="form-field form-wide">
              {text(lang, "Направление интереса", "Area of interest", "Qiziqish yoʻnalishi")} *
              <select name="interest" required defaultValue="">
                <option value="" disabled>
                  {text(lang, "Выберите направление", "Select a solution", "Yoʻnalishni tanlang")}
                </option>
                {solutions.map((s) => (
                  <option key={s.slug} value={s.slug}>
                    {localized(s.title, lang)}
                  </option>
                ))}
                <option value="other">
                  {text(
                    lang,
                    "Другое / комплексный проект",
                    "Other / integrated project",
                    "Boshqa / kompleks loyiha",
                  )}
                </option>
              </select>
            </label>
            <label className="form-field form-wide">
              {text(lang, "Сообщение", "Message", "Xabar")} *
              <textarea
                name="message"
                required
                minLength={10}
                maxLength={5000}
                placeholder={text(
                  lang,
                  "Расскажите о вашем проекте",
                  "Tell us about your project",
                  "Loyihangiz haqida ayting",
                )}
              />
            </label>
            <div hidden aria-hidden="true">
              <input name="website" tabIndex={-1} autoComplete="off" />
            </div>
            {error && (
              <p role="alert" className="form-wide form-error">
                {error}
              </p>
            )}
            <Button type="submit" disabled={busy} className="form-submit form-wide">
              {busy ? <LoaderCircle className="animate-spin" /> : <ArrowUpRight />}
              {busy
                ? text(lang, "Отправляем…", "Sending…", "Yuborilmoqda…")
                : text(lang, "Отправить запрос", "Send request", "Soʻrov yuborish")}
            </Button>
            <p className="form-note form-wide">
              {text(
                lang,
                "Указанные данные будут использованы для обработки вашего обращения.",
                "Your details will be used to process your inquiry.",
                "Maʼlumotlaringiz murojaatingizni koʻrib chiqish uchun ishlatiladi.",
              )}
            </p>
          </form>
        )}
      </div>
    </>
  );
}
