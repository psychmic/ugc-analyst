import { getRankings } from "@/lib/data";
import AssetList from "@/components/AssetList";

export const dynamic = 'force-dynamic';

const HomePage = async () => {
  const rankingsList = await getRankings();

  return (
    <div>
      <AssetList rankingsList={rankingsList} />
    </div>
  );
}

export default HomePage;