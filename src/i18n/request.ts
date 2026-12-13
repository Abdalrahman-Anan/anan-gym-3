import { locale as getRouteLocale } from "next/root-params";
import { hasLocale } from "next-intl";
import { getRequestConfig } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "./routing";

const messages = {
  en: () => import("./messages/en.json").then((module) => module.default),
  ar: () => import("./messages/ar.json").then((module) => module.default),
};

export default getRequestConfig(async ({ locale }) => {
  const requested = locale ?? (await getRouteLocale());
  if (!hasLocale(routing.locales, requested)) notFound();

  return { locale: requested, messages: await messages[requested]() };
});
