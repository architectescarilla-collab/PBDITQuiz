import { readFileSync } from "node:fs";
import path from "node:path";
import { GuideView } from "@/components/guide/GuideView";
import { expandIncludes } from "@/lib/guide/include";
import { parseGuide } from "@/lib/guide/parse";
import "./guide.css";

export const metadata = { title: "Feedback Desk guide" };

// Built once at deploy time from content/feedback-guide.md, with the code
// filled in from the finished project in content/feedback-desk/.
export default function FeedbackGuidePage() {
  const content = path.join(process.cwd(), "content");
  const markdown = expandIncludes(readFileSync(path.join(content, "feedback-guide.md"), "utf8"), path.join(content, "feedback-desk"));
  return <GuideView guide={parseGuide(markdown)} />;
}
