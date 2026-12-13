import Shell from "../../components/Shell";
import AboutPage from "../../components/AboutPage";

export const metadata = { title: "About" };

export default function Page() {
  return (
    <Shell>
      <AboutPage />
    </Shell>
  );
}
