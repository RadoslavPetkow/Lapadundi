"use client";

import Link from "next/link";
import { useState } from "react";
import {
  BadgeEuro,
  Bell,
  CheckCircle2,
  Clock3,
  Edit3,
  Eye,
  Flame,
  ListChecks,
  Phone,
  Pizza,
  Settings2,
  ToggleLeft,
  ToggleRight,
  Users,
} from "lucide-react";

const orders = [
  {
    name: "Иван",
    phone: "088 111 2222",
    items: "Burger Combo, напитка",
    status: "За обаждане",
    time: "02:14",
  },
  {
    name: "Мира",
    phone: "087 333 4444",
    items: "Пица Капричоза, гофрета",
    status: "За обаждане",
    time: "02:21",
  },
  {
    name: "Група 5 души",
    phone: "089 555 6666",
    items: "3 Hotdog, 2 тоста, напитки",
    status: "Обадено",
    time: "02:32",
  },
];

const menuItems = [
  ["Пица Капричоза", "Пици", "7.90 лв.", true],
  ["Burger & Fries", "Бургери", "9.90 лв.", true],
  ["Hotdog", "Хотдог", "5.50 лв.", true],
  ["Гофрета с шоколад", "Гофрети", "6.20 лв.", true],
  ["Тост с кашкавал и шунка", "Тостове", "5.90 лв.", true],
];

const promotions = [
  "Night Combo: Burger + fries + напитка",
  "Студентско Combo меню",
  "Sweet break: гофрета + кафе",
];

export default function AdminPage() {
  const [toggles, setToggles] = useState({
    quickOrders: true,
    openStatus: true,
    promotions: true,
    googleReviews: true,
  });

  const toggleItems = [
    ["quickOrders", "Приемай бързи заявки"],
    ["openStatus", "Show 24/7 status"],
    ["promotions", "Show promotions"],
    ["googleReviews", "Show Google reviews"],
  ] as const;

  return (
    <main className="min-h-screen bg-[#120d0a] px-4 py-6 text-[#fff8ea] sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <header className="flex flex-col gap-4 border-b border-white/10 pb-6 md:flex-row md:items-center md:justify-between">
          <div>
            <Link
              href="/"
              className="text-sm font-black uppercase tracking-[0.2em] text-[#ffcf33]"
            >
              ЛАПАДУНДИ demo
            </Link>
            <h1 className="mt-2 text-3xl font-black sm:text-5xl">
              Admin preview
            </h1>
            <p className="mt-3 max-w-2xl text-[#f8dfb0]/76">
              Бърз изглед за заявки, меню, промоции и обаждания за
              потвърждение.
            </p>
          </div>
          <a
            href="tel:+359887654952"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-[#e32618] px-5 font-black text-white"
          >
            <Phone className="size-5" />
            Обади се
          </a>
        </header>

        <section className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {[
            ["Днешни заявки", "18", Bell],
            ["Pending requests", "2", Clock3],
            ["Active menu items", "42", ListChecks],
            ["Active promotion", "Night Combo", Flame],
          ].map(([label, value, Icon]) => (
            <article
              key={label as string}
              className="rounded-md border border-white/10 bg-[#20100b] p-5"
            >
              <Icon className="size-7 text-[#ffcf33]" />
              <p className="mt-5 text-sm font-bold text-[#f8dfb0]/70">
                {label as string}
              </p>
              <p className="mt-2 text-3xl font-black">{value as string}</p>
            </article>
          ))}
        </section>

        <section className="mt-6 grid gap-6 lg:grid-cols-[0.72fr_1.28fr]">
          <div className="rounded-md border border-white/10 bg-[#20100b] p-5">
            <div className="flex items-center gap-3">
              <Settings2 className="size-7 text-[#ffcf33]" />
              <h2 className="text-2xl font-black">Feature toggles</h2>
            </div>
            <div className="mt-5 space-y-3">
              {toggleItems.map(([key, label]) => {
                const active = toggles[key];
                return (
                  <button
                    key={key}
                    onClick={() =>
                      setToggles((current) => ({
                        ...current,
                        [key]: !current[key],
                      }))
                    }
                    className="flex min-h-14 w-full items-center justify-between gap-4 rounded-md border border-white/10 bg-[#120d0a] px-4 text-left font-black"
                  >
                    <span>{label}</span>
                    {active ? (
                      <ToggleRight className="size-7 text-[#ffcf33]" />
                    ) : (
                      <ToggleLeft className="size-7 text-[#f8dfb0]/45" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="overflow-hidden rounded-md border border-white/10 bg-[#20100b]">
            <div className="flex items-center justify-between gap-4 border-b border-white/10 p-5">
              <div className="flex items-center gap-3">
                <Users className="size-7 text-[#ffcf33]" />
                <h2 className="text-2xl font-black">Демо заявки</h2>
              </div>
              <span className="rounded-md bg-[#ffcf33] px-3 py-2 text-sm font-black text-[#22100a]">
                Callback preview
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-left">
                <thead className="bg-[#120d0a] text-sm text-[#f8dfb0]/70">
                  <tr>
                    <th className="p-4">Клиент</th>
                    <th className="p-4">Заявка</th>
                    <th className="p-4">Час</th>
                    <th className="p-4">Статус</th>
                    <th className="p-4">Действие</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((order) => (
                    <tr key={order.phone} className="border-t border-white/10">
                      <td className="p-4">
                        <p className="font-black">{order.name}</p>
                        <p className="text-sm text-[#f8dfb0]/68">
                          {order.phone}
                        </p>
                      </td>
                      <td className="p-4 font-bold">{order.items}</td>
                      <td className="p-4 font-mono text-[#ffcf33]">
                        {order.time}
                      </td>
                      <td className="p-4">
                        <span
                          className={`rounded-md px-3 py-2 text-xs font-black ${
                            order.status === "За обаждане"
                              ? "bg-[#ffcf33] text-[#22100a]"
                              : "bg-green-600 text-white"
                          }`}
                        >
                          {order.status}
                        </span>
                      </td>
                      <td className="p-4">
                        <a
                          href={`tel:${order.phone.replaceAll(" ", "")}`}
                          className="inline-flex min-h-10 items-center gap-2 rounded-md bg-[#e32618] px-4 text-sm font-black text-white"
                        >
                          <Phone className="size-4" />
                          Call
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className="mt-6 grid gap-6 lg:grid-cols-2">
          <div className="rounded-md border border-white/10 bg-[#20100b] p-5">
            <div className="flex items-center gap-3">
              <Pizza className="size-7 text-[#ffcf33]" />
              <h2 className="text-2xl font-black">
                Demo menu management preview
              </h2>
            </div>
            <div className="mt-5 space-y-3">
              {menuItems.map(([name, category, price, active]) => (
                <div
                  key={name as string}
                  className="flex items-center justify-between gap-4 rounded-md border border-white/10 bg-[#120d0a] p-4"
                >
                  <div>
                    <p className="font-black">{name as string}</p>
                    <p className="text-sm text-[#f8dfb0]/68">
                      {category as string} · {price as string}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    {active ? (
                      <CheckCircle2 className="size-5 text-green-400" />
                    ) : null}
                    <Edit3 className="size-5 text-[#ffcf33]" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-md border border-white/10 bg-[#20100b] p-5">
            <div className="flex items-center gap-3">
              <BadgeEuro className="size-7 text-[#ffcf33]" />
              <h2 className="text-2xl font-black">
                Promotions management preview
              </h2>
            </div>
            <div className="mt-5 space-y-3">
              {promotions.map((promo, index) => (
                <div
                  key={promo}
                  className="rounded-md border border-white/10 bg-[#120d0a] p-4"
                >
                  <div className="flex items-center justify-between gap-4">
                    <p className="font-black">{promo}</p>
                    <Eye className="size-5 shrink-0 text-[#ffcf33]" />
                  </div>
                  <p className="mt-2 text-sm text-[#f8dfb0]/68">
                    {index === 0 ? "Active promotion" : "Draft preview"}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <p className="mt-6 rounded-md border border-[#ffcf33]/20 bg-[#ffcf33]/10 p-4 text-sm leading-6 text-[#ffe8a4]">
          Admin panel demo — финалната версия може да бъде свързана с база
          данни, login и реално управление на меню, промоции, заявки и
          съдържание.
        </p>
      </div>
    </main>
  );
}
