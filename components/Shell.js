import Chrome from "./Chrome";
import { getBlockMembers } from "../lib/block-members";

export default async function Shell({ children }) {
  const members = await getBlockMembers();
  return <Chrome members={members}>{children}</Chrome>;
}
