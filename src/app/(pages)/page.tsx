import LocalTime from "@/components/LocalTime";
import { getRankings } from "@/lib/data";
import AssetList from "@/components/AssetList";

export const dynamic = 'force-dynamic';

const HomePage = async () => {
  const rankingsList = await getRankings();

  const ranking = rankingsList[rankingsList.length-1];
  const currentAssets = ranking.assets.filter(asset => asset.assetType !== 19);

  const prevAssets = rankingsList[rankingsList.length-2].assets;
  const prevAssetsMap = new Map(prevAssets.map(asset => [asset.id, asset]));

  return (
    <div>
      <h1>Displaying <LocalTime date={ranking.updatedAt} /> rankings</h1>
      <hr/>
      <AssetList currentAssets={currentAssets} prevAssetsMap={prevAssetsMap}/>
    </div>
  );
}

export default HomePage;