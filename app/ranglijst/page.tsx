import { tr } from "../../lib/i18n";
import AppShell from '../../components/shell/AppShell';
import RankingView from '../../components/ranking/RankingView';
import { XP_VALUES } from '../../lib/gamification';

export default function RanglijstPage() {
  return (
    <AppShell title={tr("app.ranglijst.page.ranglijst")}>
      <RankingView lessonXp={XP_VALUES.study_lesson} />
    </AppShell>
  );
}
