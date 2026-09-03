import satori from "satori";
import { SITE } from "@/config";
import loadGoogleFonts from "../loadGoogleFont";

const COLORS = {
  background: "#fdfdfd",
  card: "#ffffff",
  border: "#ece9e9",
  accent: "#006cac",
  description: "#4a4a4a",
  meta: "#767676",
};

const OUTER_PADDING = 44;

export default async () => {
  const hostname = new URL(SITE.website).hostname;

  const card = {
    type: "div",
    props: {
      style: {
        display: "flex",
        flexDirection: "column",
        flex: 1,
        justifyContent: "space-between",
        border: `2px solid ${COLORS.border}`,
        borderRadius: 28,
        background: COLORS.card,
        padding: 56,
      },
      children: [
        {
          type: "div",
          props: {
            style: { display: "flex", flexDirection: "column" },
            children: [
              {
                type: "div",
                props: {
                  style: {
                    display: "flex",
                    fontSize: 64,
                    fontWeight: 700,
                    color: COLORS.accent,
                    letterSpacing: -1,
                  },
                  children: SITE.title,
                },
              },
              {
                type: "div",
                props: {
                  style: {
                    display: "flex",
                    marginTop: 20,
                    fontSize: 26,
                    lineHeight: 1.5,
                    color: COLORS.description,
                  },
                  children: SITE.desc,
                },
              },
            ],
          },
        },
        {
          type: "div",
          props: {
            style: {
              display: "flex",
              justifyContent: "flex-end",
              fontSize: 22,
              fontWeight: 700,
              color: COLORS.meta,
            },
            children: hostname,
          },
        },
      ],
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
      fonts: await loadGoogleFonts(SITE.title + SITE.desc + hostname),
    }
  );
};
