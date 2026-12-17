import type { Metadata } from "next";

import NotFoundContent from "./NotFoundContent";

export const metadata: Metadata = {
  title: "Page Not Found (404) | Aligoo Digital Agency",
  description: "The page you are looking for could not be found.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return <NotFoundContent />;
}
