import { getEntry } from "astro:content";
import { flatten } from "flat";
import { createInstance } from "i18next";
import invariant from "tiny-invariant";
import type { LanguageCode } from "~/schema";

export async function useCommonTranslations(language: LanguageCode) {
  const english = await loadCommonMessages("en");
  const messages =
    language === "en" ? english : await loadCommonMessages(language);
  const i18n = createInstance();
  await i18n.init({
    lng: language,
    fallbackLng: "en",
    resources: {
      [language]: { translation: messages },
      en: { translation: english },
    },
  });
  return i18n.t;
}

export async function useTranslations(language: string, year: number) {
  const messages = await loadAllMessages(language, year);

  const options = {
    lng: language,
    debug: false,
    resources: {
      [language]: { translation: messages },
    },
  };
  // @ts-expect-error TODsO
  const instance = createInstance(options);

  // @ts-expect-error TODO
  await instance.init(options);

  return {
    t: instance.t,
    i18n: instance,
  };
}

async function loadAllMessages(language: string, year: number) {
  const specificMessages = await getEntry("messages", year + "/" + language);
  invariant(
    specificMessages,
    `No messages found for year ${year} and language ${language}`,
  );
  const messages = flatten({
    common: await loadCommonMessages(language),
    ...specificMessages.data,
  });

  return messages;
}

async function loadCommonMessages(language: string) {
  const entry = await getEntry("messages", "common/" + language);
  invariant(entry, `No common messages found for language ${language}`);
  return entry.data;
}
