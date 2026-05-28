"use client";

import Image from "next/image";
import { FormEvent, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BadgeEuro,
  Beef,
  Clock3,
  Coffee,
  Flame,
  MapPin,
  Menu as MenuIcon,
  Phone,
  Pizza,
  Sandwich,
  Send,
  Star,
  Utensils,
} from "lucide-react";

const phone = "088 765 4952";
const phoneHref = "tel:+359887654952";
const mapsHref =
  "https://www.google.com/maps/search/?api=1&query=ulitsa%20Akademik%20Boris%20Stefanov%2021%201700%20Sofia%20Lapadundi";

const navItems = [
  ["Начало", "#home"],
  ["24/7", "#always-open"],
  ["Меню", "#menu"],
  ["Заявка", "#order"],
  ["Отзиви", "#reviews"],
  ["Локация", "#location"],
];

const images = {
  hero:
    "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=1400&auto=format&fit=crop",
  pizza:
    "https://images.unsplash.com/photo-1604382355076-af4b0eb60143?q=80&w=900&auto=format&fit=crop",
  burger:
    "https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=900&auto=format&fit=crop",
  hotdog:
    "https://images.unsplash.com/photo-1619740455993-9e612b1af08a?q=80&w=900&auto=format&fit=crop",
  waffles:
    "https://images.unsplash.com/photo-1562376552-0d160a2f238d?q=80&w=900&auto=format&fit=crop",
  toast:
    "https://images.unsplash.com/photo-1528736235302-52922df5c122?q=80&w=900&auto=format&fit=crop",
  counter:
    "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=1000&auto=format&fit=crop",
  friends:
    "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=1000&auto=format&fit=crop",
};

const positioning = [
  {
    icon: Clock3,
    title: "Отворено 24/7",
    text: "Менюто е на разположение по всяко време.",
  },
  {
    icon: Flame,
    title: "След лекции или парти",
    text: "Бърза спирка за пица, burger, hotdog или тост.",
  },
  {
    icon: Utensils,
    title: "За компании",
    text: "Лесен избор, когато всеки иска нещо различно.",
  },
  {
    icon: MapPin,
    title: "В сърцето на Студентски град",
    text: "Локация, която клиентите вече познават.",
  },
];

const bestSellers = [
  {
    name: "Пица Капричоза",
    badge: "Popular",
    price: "от 7.90 лв.",
    image: images.pizza,
  },
  {
    name: "Burger & Fries",
    badge: "Combo",
    price: "от 9.90 лв.",
    image: images.burger,
  },
  {
    name: "Hotdog",
    badge: "24/7",
    price: "от 5.50 лв.",
    image: images.hotdog,
  },
  {
    name: "Гофрета с шоколад",
    badge: "Sweet",
    price: "от 6.20 лв.",
    image: images.waffles,
  },
  {
    name: "Тост с кашкавал и шунка",
    badge: "Popular",
    price: "от 5.90 лв.",
    image: images.toast,
  },
  {
    name: "Студена напитка",
    badge: "24/7",
    price: "от 2.50 лв.",
    image: images.counter,
  },
];

const quickOptions = [
  "Пица",
  "Burger",
  "Hotdog",
  "Гофрета",
  "Тост",
  "Напитка",
  "Combo menu",
];

const menuCategories = [
  {
    name: "Пици",
    icon: Pizza,
    items: ["Капричоза", "Маргарита", "Пеперони"],
  },
  {
    name: "Бургери",
    icon: Beef,
    items: ["Classic Burger", "Chicken Burger", "Burger & Fries"],
  },
  {
    name: "Хотдог",
    icon: Sandwich,
    items: ["Classic Hotdog", "Cheese Hotdog", "Spicy Hotdog"],
  },
  {
    name: "Гофрети",
    icon: Coffee,
    items: ["Шоколад", "Банан", "Ягода"],
  },
  {
    name: "Тостове",
    icon: Sandwich,
    items: ["Кашкавал", "Шунка", "Комбо тост"],
  },
  {
    name: "Напитки",
    icon: Coffee,
    items: ["Кола", "Студен чай", "Минерална вода"],
  },
  {
    name: "Комбо менюта",
    icon: Flame,
    items: ["Pizza Combo", "Burger Combo", "Late Night Combo"],
  },
];

const trustChips = [
  "fast food",
  "pizza",
  "burger",
  "hotdog",
  "waffles",
  "toast",
  "24/7",
  "Studentski Grad",
  "takeaway",
  "dine-in",
];

const ownerBenefits = [
  {
    title: "Собствено онлайн меню",
    text: "Клиентите виждат пици, бургери, хотдог, гофрети и тостове без да търсят снимки в Google.",
  },
  {
    title: "24/7 позициониране",
    text: "Сайтът подчертава най-силното предимство: Lapadundi работи, когато другите са затворени.",
  },
  {
    title: "Директни действия от телефон",
    text: "Обаждане, локация, меню и промоции с един клик.",
  },
  {
    title: "Заявки с потвърждение по телефон",
    text: "Клиентът избира какво иска, оставя номер и екипът може да върне обаждане.",
  },
  {
    title: "Готово за промоции и QR",
    text: "Подходящо за Google Maps, Facebook, Instagram bio, QR код и кампании.",
  },
];

function scrollToId(id: string) {
  document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
}

function SectionTitle({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      {eyebrow ? (
        <p className="text-sm font-black uppercase tracking-[0.22em] text-[#ffcf33]">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="mt-3 text-3xl font-black text-[#fff8ea] sm:text-5xl">
        {title}
      </h2>
      {subtitle ? (
        <p className="mt-4 text-base leading-7 text-[#f8dfb0]/80 sm:text-lg">
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}

export default function Home() {
  const [selected, setSelected] = useState("Пица");
  const [submitted, setSubmitted] = useState(false);
  const demoPrices = useMemo(
    () => ["5.90 лв.", "6.90 лв.", "7.90 лв."],
    [],
  );

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <main
      id="home"
      className="min-h-screen overflow-x-hidden bg-[#120d0a] text-[#fff8ea]"
    >
      <nav className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#120d0a]/86 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <a href="#home" className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-md bg-[#e32618] text-lg font-black text-white shadow-[0_0_24px_rgba(255,207,51,0.35)]">
              Л
            </span>
            <span>
              <span className="block text-base font-black uppercase leading-none">
                ЛАПАДУНДИ
              </span>
              <span className="text-xs font-bold text-[#ffcf33]">
                24/7 Fast Food
              </span>
            </span>
          </a>
          <div className="hidden items-center gap-1 lg:flex">
            {navItems.map(([label, href]) => (
              <a
                key={label}
                href={href}
                className="rounded-md px-3 py-2 text-sm font-bold text-[#f8dfb0]/80 transition hover:bg-white/10 hover:text-white"
              >
                {label}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => scrollToId("#menu")}
              className="hidden rounded-md bg-[#ffcf33] px-4 py-2 text-sm font-black text-[#22100a] transition hover:bg-[#ffe27a] sm:inline-flex"
            >
              Виж менюто
            </button>
            <a
              href={phoneHref}
              className="inline-flex items-center gap-2 rounded-md bg-[#e32618] px-4 py-2 text-sm font-black text-white transition hover:bg-[#ff392b]"
            >
              <Phone className="size-4" />
              Обади се
            </a>
          </div>
        </div>
      </nav>

      <section className="relative pt-24 sm:pt-28">
        <div className="absolute inset-0 -z-0 bg-[radial-gradient(circle_at_20%_20%,rgba(227,38,24,0.36),transparent_34%),radial-gradient(circle_at_80%_12%,rgba(255,207,51,0.22),transparent_28%),linear-gradient(180deg,#120d0a_0%,#24110b_48%,#120d0a_100%)]" />
        <div className="relative z-10 mx-auto grid max-w-7xl gap-8 px-4 pb-16 sm:px-6 lg:grid-cols-[1.02fr_0.98fr] lg:px-8 lg:pb-24">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="flex flex-col justify-center"
          >
            <div className="mb-5 flex flex-wrap gap-2">
              {["4.0 рейтинг", "1,056 ревюта", "Отворено 24/7", "€5–10"].map(
                (item) => (
                  <span
                    key={item}
                    className="rounded-md border border-[#ffcf33]/35 bg-[#ffcf33]/10 px-3 py-2 text-xs font-black uppercase text-[#ffdf6e]"
                  >
                    {item}
                  </span>
                ),
              )}
            </div>
            <h1 className="max-w-4xl text-[2.75rem] font-black uppercase leading-[0.92] text-white sm:text-7xl lg:text-8xl">
              ЛАПАДУНДИ
            </h1>
            <p className="mt-5 text-2xl font-black text-[#ffcf33] sm:text-4xl">
              24/7 fast food легенда в Студентски град
            </p>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-[#f8dfb0]/86">
              Пици, бургери, хотдог, гофрети и тостове по всяко време —
              когато си гладен, Lapadundi работи.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <button
                onClick={() => scrollToId("#menu")}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-[#ffcf33] px-6 font-black text-[#22100a] transition hover:bg-[#ffe27a]"
              >
                Виж менюто <MenuIcon className="size-5" />
              </button>
              <button
                onClick={() => scrollToId("#order")}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-white px-6 font-black text-[#22100a] transition hover:bg-[#fff1c7]"
              >
                Бърза заявка <Send className="size-5" />
              </button>
              <a
                href={phoneHref}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-white/20 bg-white/10 px-6 font-black text-white transition hover:bg-white/16"
              >
                Обади се <Phone className="size-5" />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.12 }}
            className="relative min-h-[520px] overflow-hidden rounded-md border border-white/10 bg-[#2a130c] shadow-2xl shadow-black/40"
          >
            <Image
              src={images.hero}
              alt="Илюстративна пица за 24/7 fast food демо сайт"
              fill
              priority
              loading="eager"
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#120d0a] via-[#120d0a]/25 to-transparent" />
            <div className="absolute inset-x-4 bottom-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {["24/7", "1,056 reviews", "Pizza · Burger · Hotdog", "Studentski Grad"].map(
                (item) => (
                  <div
                    key={item}
                    className="rounded-md border border-white/12 bg-[#120d0a]/78 p-3 text-center text-sm font-black text-white backdrop-blur"
                  >
                    {item}
                  </div>
                ),
              )}
            </div>
          </motion.div>
        </div>
      </section>

      <section id="always-open" className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionTitle
            eyebrow="Денонощно"
            title="Гладен в 3 през нощта? Лападунди работи."
            subtitle="Бърза храна за студенти, компании и нощни заявки с потвърждение по телефон в Студентски град."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {positioning.map(({ icon: Icon, title, text }) => (
              <motion.article
                key={title}
                whileHover={{ y: -4 }}
                className="rounded-md border border-white/10 bg-[#20100b] p-5"
              >
                <Icon className="size-8 text-[#ffcf33]" />
                <h3 className="mt-5 text-xl font-black">{title}</h3>
                <p className="mt-3 leading-7 text-[#f8dfb0]/76">{text}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionTitle eyebrow="Best sellers" title="Най-търсеното от менюто" />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {bestSellers.map((item) => (
              <article
                key={item.name}
                className="group overflow-hidden rounded-md border border-white/10 bg-[#20100b]"
              >
                <div className="relative h-56">
                  <Image
                    src={item.image}
                    alt={`Илюстративна снимка: ${item.name}`}
                    fill
                    sizes="(min-width: 1024px) 33vw, 100vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute left-3 top-3 rounded-md bg-[#e32618] px-3 py-1 text-xs font-black uppercase text-white">
                    {item.badge}
                  </div>
                </div>
                <div className="flex items-center justify-between gap-4 p-5">
                  <div>
                    <h3 className="text-xl font-black">{item.name}</h3>
                    <p className="mt-1 text-sm text-[#f8dfb0]/70">Демо цена</p>
                  </div>
                  <span className="shrink-0 rounded-md bg-[#ffcf33] px-3 py-2 text-sm font-black text-[#22100a]">
                    {item.price}
                  </span>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-5 rounded-md border border-[#ffcf33]/20 bg-[#ffcf33]/10 p-4 text-sm leading-6 text-[#ffe8a4]">
            Демо меню — финалните продукти и цени се потвърждават от
            заведението преди публикуване.
          </p>
        </div>
      </section>

      <section id="order" className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="relative overflow-hidden rounded-md border border-white/10 bg-[#20100b] p-6 sm:p-8">
            <p className="text-sm font-black uppercase tracking-[0.22em] text-[#ffcf33]">
              Quick request
            </p>
            <h2 className="mt-3 text-3xl font-black sm:text-5xl">
              Бърза заявка от телефона
            </h2>
            <p className="mt-4 text-lg leading-8 text-[#f8dfb0]/78">
              Избери какво ти се хапва и остави телефон — заведението може да
              ти се обади за потвърждение.
            </p>
            <Image
              src={images.friends}
              alt="Илюстративна снимка на приятели с fast food"
              width={900}
              height={640}
              className="mt-8 aspect-[4/3] w-full rounded-md object-cover"
            />
          </div>
          <form
            onSubmit={onSubmit}
            className="rounded-md border border-white/10 bg-[#fff8ea] p-4 text-[#22100a] sm:p-6"
          >
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {quickOptions.map((option) => (
                <button
                  type="button"
                  key={option}
                  onClick={() => setSelected(option)}
                  className={`min-h-12 rounded-md border px-3 text-sm font-black transition ${
                    selected === option
                      ? "border-[#e32618] bg-[#e32618] text-white"
                      : "border-[#22100a]/15 bg-white text-[#22100a] hover:border-[#e32618]"
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <label className="text-sm font-black">
                Име
                <input
                  required
                  name="name"
                  className="mt-2 min-h-12 w-full rounded-md border border-[#22100a]/15 bg-white px-4 outline-none focus:border-[#e32618]"
                  placeholder="Напр. Иван"
                />
              </label>
              <label className="text-sm font-black">
                Телефон
                <input
                  required
                  name="phone"
                  inputMode="tel"
                  className="mt-2 min-h-12 w-full rounded-md border border-[#22100a]/15 bg-white px-4 outline-none focus:border-[#e32618]"
                  placeholder="08..."
                />
              </label>
            </div>
            <label className="mt-4 block text-sm font-black">
              Бележка
              <textarea
                name="note"
                rows={4}
                className="mt-2 w-full rounded-md border border-[#22100a]/15 bg-white px-4 py-3 outline-none focus:border-[#e32618]"
                placeholder={`Искам ${selected.toLowerCase()}...`}
              />
            </label>
            <button className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-md bg-[#22100a] px-6 font-black text-white transition hover:bg-[#e32618]">
              Изпрати заявка за обаждане <ArrowRight className="size-5" />
            </button>
            {submitted ? (
              <div className="mt-4 rounded-md border border-green-700/20 bg-green-100 p-4 text-sm font-bold text-green-900">
                <p className="font-black">Демо заявка изпратена</p>
                <p className="mt-1">
                  В реална версия заявката може да пристига в админ панел,
                  WhatsApp или имейл, а екипът да се обади за потвърждение.
                </p>
              </div>
            ) : null}
          </form>
        </div>
      </section>

      <section id="menu" className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionTitle
            eyebrow="Menu preview"
            title="Меню, удобно от телефон"
            subtitle="Демо layout с примерни артикули и цени. Реалните продукти се потвърждават преди публикуване."
          />
          <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {menuCategories.map(({ name, icon: Icon, items }) => (
              <article
                key={name}
                className="rounded-md border border-white/10 bg-[#20100b] p-5"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-2xl font-black">{name}</h3>
                  <Icon className="size-7 text-[#ffcf33]" />
                </div>
                <div className="mt-5 space-y-3">
                  {items.map((item, index) => (
                    <div
                      key={item}
                      className="flex items-center justify-between gap-4 border-b border-white/10 pb-3"
                    >
                      <span className="font-bold text-[#fff8ea]">{item}</span>
                      <span className="shrink-0 font-mono text-sm font-black text-[#ffcf33]">
                        {demoPrices[index]}
                      </span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="mt-8 text-center">
            <a
              href={phoneHref}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-[#ffcf33] px-6 font-black text-[#22100a] transition hover:bg-[#ffe27a]"
            >
              Обади се за заявка <Phone className="size-5" />
            </a>
          </div>
        </div>
      </section>

      <section id="reviews" className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl rounded-md border border-white/10 bg-[#20100b] p-6 sm:p-8">
          <SectionTitle eyebrow="Google trust" title="Над 1000 ревюта в Google" />
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {[
              ["4.0 / 5", "рейтинг", Star],
              ["1,056", "Google ревюта", Flame],
              ["€5–10", "price range", BadgeEuro],
            ].map(([value, label, Icon]) => (
              <div
                key={String(value)}
                className="rounded-md border border-white/10 bg-[#120d0a] p-6 text-center"
              >
                <Icon className="mx-auto size-8 text-[#ffcf33]" />
                <p className="mt-4 text-4xl font-black">{value as string}</p>
                <p className="mt-1 font-bold text-[#f8dfb0]/70">
                  {label as string}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-2">
            {trustChips.map((chip) => (
              <span
                key={chip}
                className="rounded-md border border-[#ffcf33]/20 bg-[#ffcf33]/10 px-3 py-2 text-sm font-black text-[#ffdf6e]"
              >
                {chip}
              </span>
            ))}
          </div>
          <p className="mt-6 text-center text-sm text-[#f8dfb0]/66">
            Review картите могат да бъдат добавени в реална версия само с
            коректно обозначение и източник. Тук не са измислени фалшиви
            отзиви.
          </p>
        </div>
      </section>

      <section id="location" className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[1fr_1fr]">
          <div className="rounded-md border border-white/10 bg-[#20100b] p-6 sm:p-8">
            <p className="text-sm font-black uppercase tracking-[0.22em] text-[#ffcf33]">
              Локация
            </p>
            <h2 className="mt-3 text-3xl font-black sm:text-5xl">
              Лесно за намиране в Студентски град
            </h2>
            <div className="mt-7 space-y-4 text-lg text-[#f8dfb0]/82">
              <p>
                <strong className="text-white">Адрес:</strong> Комплекс, ул.
                “Акад. Борис Стефанов” 21, 1700 Sofia
              </p>
              <p>
                <strong className="text-white">Телефон:</strong> {phone}
              </p>
              <p>
                <strong className="text-white">Работно време:</strong> Отворено
                24 часа
              </p>
              <p>
                <strong className="text-white">Price range:</strong> €5–10
              </p>
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href={mapsHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-[#ffcf33] px-5 font-black text-[#22100a]"
              >
                Отвори в Google Maps <MapPin className="size-5" />
              </a>
              <a
                href={phoneHref}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-[#e32618] px-5 font-black text-white"
              >
                Обади се <Phone className="size-5" />
              </a>
              <button
                onClick={() => scrollToId("#menu")}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-white/20 px-5 font-black text-white"
              >
                Виж менюто <MenuIcon className="size-5" />
              </button>
            </div>
          </div>
          <div className="relative min-h-[420px] overflow-hidden rounded-md border border-white/10">
            <Image
              src={images.counter}
              alt="Илюстративна снимка на fast food counter"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#120d0a] via-transparent to-transparent" />
            <p className="absolute bottom-4 left-4 right-4 rounded-md bg-[#120d0a]/78 p-4 text-sm text-[#f8dfb0] backdrop-blur">
              Снимките са илюстративни за демо концепцията и не представят
              официална фотография на заведението.
            </p>
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionTitle
            eyebrow="Owner value"
            title="Сайт, който превръща популярността в повече обаждания и заявки"
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {ownerBenefits.map((benefit) => (
              <article
                key={benefit.title}
                className="rounded-md border border-white/10 bg-[#20100b] p-5"
              >
                <h3 className="text-xl font-black text-[#ffcf33]">
                  {benefit.title}
                </h3>
                <p className="mt-3 leading-7 text-[#f8dfb0]/76">
                  {benefit.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 pb-28 pt-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl rounded-md border border-[#ffcf33]/25 bg-[#ffcf33] p-8 text-center text-[#22100a] sm:p-12">
          <h2 className="text-4xl font-black sm:text-6xl">Гладен сега?</h2>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <button
              onClick={() => scrollToId("#menu")}
              className="min-h-12 rounded-md bg-[#22100a] px-6 font-black text-white"
            >
              Виж менюто
            </button>
            <button
              onClick={() => scrollToId("#order")}
              className="min-h-12 rounded-md bg-[#e32618] px-6 font-black text-white"
            >
              Бърза заявка
            </button>
            <a
              href={phoneHref}
              className="inline-flex min-h-12 items-center justify-center rounded-md bg-white px-6 font-black text-[#22100a]"
            >
              Обади се
            </a>
          </div>
        </div>
      </section>

      <div className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-4 border-t border-white/10 bg-[#120d0a]/95 p-2 backdrop-blur lg:hidden">
        {[
          ["Меню", "#menu", MenuIcon],
          ["Заявка", "#order", Send],
          ["Обади се", phoneHref, Phone],
          ["Локация", mapsHref, MapPin],
        ].map(([label, href, Icon]) => {
          const IconComponent = Icon as typeof MenuIcon;
          return (
            <a
              key={label as string}
              href={href as string}
              target={href === mapsHref ? "_blank" : undefined}
              rel={href === mapsHref ? "noreferrer" : undefined}
              className="flex min-h-14 flex-col items-center justify-center gap-1 rounded-md text-xs font-black text-[#fff8ea] hover:bg-white/10"
            >
              <IconComponent className="size-5 text-[#ffcf33]" />
              {label as string}
            </a>
          );
        })}
      </div>
    </main>
  );
}
