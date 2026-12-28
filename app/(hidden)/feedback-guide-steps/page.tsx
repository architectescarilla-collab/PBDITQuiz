import { readFileSync } from "node:fs";
import path from "node:path";
import { GuideView } from "@/components/guide/GuideView";
import { parseGuide } from "@/lib/guide/parse";
import "./guide.css";

export const metadata = { title: "Feedback Desk guide" };

// Built once at deploy time from content/feedback-guide.md.
export default function FeedbackGuidePage() {
  const markdown = readFileSync(path.join(process.cwd(), "content", "feedback-guide.md"), "utf8");
  return <GuideView guide={parseGuide(markdown)} />;
}
