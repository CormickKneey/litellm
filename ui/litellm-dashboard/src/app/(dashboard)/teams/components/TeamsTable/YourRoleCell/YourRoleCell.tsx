import { TableCell } from "@tremor/react";
import { Team } from "@/components/key_team_helpers/key_list";
import TeamRoleBadge from "@/app/(dashboard)/teams/components/TeamsTable/YourRoleCell/TeamRoleBadge";
import { useI18n } from "@/i18n/I18nContext";

interface YourRoleCellProps {
  team: Team;
  userId: string | null;
}

const getUserRole = (team: Team, userId: string | null): string | null => {
  if (!userId) return null;
  const member = team.members_with_roles?.find((m) => m.user_id === userId);
  return member?.role ?? null;
};

const YourRoleCell = ({ team, userId }: YourRoleCellProps) => {
  const { t } = useI18n();
  const roleBadge = TeamRoleBadge(getUserRole(team, userId), t);

  return <TableCell>{roleBadge}</TableCell>;
};

export default YourRoleCell;
