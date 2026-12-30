import { getTeamPage } from "@/data/team";
import TeamView, { teamMetadata } from "@/components/TeamView";

const p = getTeamPage("/team");
export const metadata = teamMetadata(p);

export default function Page() {
  return <TeamView p={p} />;
}
