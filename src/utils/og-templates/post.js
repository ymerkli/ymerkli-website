import satori from "satori";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { SITE } from "@/config";
import loadGoogleFonts from "../loadGoogleFont";

const COLORS = {
  background: "#fdfdfd",
  card: "#ffffff",
  border: "#ece9e9",
  accent: "#006cac",
  accentBorder: "rgba(0, 108, 172, 0.35)",
  foreground: "#282728",
  description: "#4a4a4a",
  meta: "#767676",
};

const OUTER_PADDING = 44;
const THUMB_WIDTH = 460;
const CARD_HEIGHT = 630 - OUTER_PADDING * 2;

function readThumbnailAsDataUri(thumbnail) {
  if (!thumbnail) return null;
  try {
    const data = readFileSync(join(process.cwd(), "public", thumbnail));
    return `data:image/png;base64,${data.toString("base64")}`;
  } catch {
    return null;
  }
}

function truncate(text, max) {
  if (!text || text.length <= max) return text;
  return `${text.slice(0, max).trimEnd()}…`;
}

function formatDate(date) {
  return new Date(date).toLocaleDateString("en-US", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default async post => {
  const { title, description, topic, thumbnail, pubDatetime } = post.data;
  const thumbnailDataUri = readThumbnailAsDataUri(thumbnail);
  const topicLabel = topic?.toUpperCase();

  // Longer titles need a smaller size (and less competing content) to fit
  // the fixed 630px-tall card without overflowing past its rounded corners.
  const titleFontSize =
    title.length > 70 ? 36 : title.length > 45 ? 44 : thumbnailDataUri ? 52 : 60;
  const showDescription = Boolean(description) && title.length <= 70;

  const metaRow = {
    type: "div",
    props: {
      style: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        fontSize: 22,
        color: COLORS.meta,
      },
      children: [
        { type: "span", props: { children: formatDate(pubDatetime) } },
        {
          type: "span",
          props: { style: { fontWeight: 700 }, children: SITE.title },
        },
      ],
    },
  };

  const textChildren = [
    topicLabel && {
      type: "div",
      props: {
        style: {
          display: "flex",
          alignSelf: "flex-start",
          border: `2px solid ${COLORS.accentBorder}`,
          color: COLORS.accent,
          borderRadius: 999,
          padding: "8px 20px",
          fontSize: 20,
          fontWeight: 700,
          letterSpacing: 2,
          marginBottom: 24,
        },
        children: topicLabel,
      },
    },
    {
      type: "div",
      props: {
        style: {
          display: "flex",
          fontSize: titleFontSize,
          fontWeight: 700,
          color: COLORS.accent,
          lineHeight: 1.2,
          letterSpacing: -1,
        },
        children: title,
      },
    },
    showDescription && {
      type: "div",
      props: {
        style: {
          display: "flex",
          marginTop: 20,
          fontSize: 24,
          lineHeight: 1.5,
          color: COLORS.description,
        },
        children: truncate(description, thumbnailDataUri ? 120 : 170),
      },
    },
  ].filter(Boolean);

  const textColumn = {
    type: "div",
    props: {
      style: {
        display: "flex",
        flexDirection: "column",
        flex: 1,
        justifyContent: "space-between",
        minWidth: 0,
        padding: 48,
      },
      children: [
        { type: "div", props: { style: { display: "flex", flexDirection: "column" }, children: textChildren } },
        metaRow,
      ],
    },
  };

  const cardChildren = [
    thumbnailDataUri && {
      type: "img",
      props: {
        src: thumbnailDataUri,
        width: THUMB_WIDTH,
        height: CARD_HEIGHT,
        style: {
          width: THUMB_WIDTH,
          height: CARD_HEIGHT,
          objectFit: "cover",
        },
      },
    },
    textColumn,
  ].filter(Boolean);

  const card = {
    type: "div",
    props: {
      style: {
        display: "flex",
        flex: 1,
        border: `2px solid ${COLORS.border}`,
        borderRadius: 28,
        background: COLORS.card,
        overflow: "hidden",
      },
      children: cardChildren,
    },
  };

  return satori(
    {
      type: "div",
      props: {
        style: {
          width: "100%",
          height: "100%",
          display: "flex",
          padding: OUTER_PADDING,
          background: COLORS.background,
          fontFamily: "IBM Plex Mono",
        },
        children: card,
      },
    },
    {
      width: 1200,
      height: 630,
      embedFont: true,
      fonts: await loadGoogleFonts(
        `${title}${description ?? ""}${topicLabel ?? ""}${SITE.title}${formatDate(pubDatetime)}…`
      ),
    }
  );
};
