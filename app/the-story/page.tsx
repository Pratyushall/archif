import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { PeopleStory } from "@/components/people-story";

export const metadata = {
  title: "Our Story - ARCHIDIUS",
  description:
    "Meet the people behind ARCHIDIUS and discover the ideas shaping the studio.",
};

export default function StoryPage() {
  return (
    <main className="w-full overflow-x-hidden bg-white">
      <Header />
      <PeopleStory />
      <Footer />
    </main>
  );
}
