import LocalTime from "@/components/LocalTime";
import { getRankings } from "@/lib/data";
import AssetCard from '@/components/AssetCard';

export const dynamic = 'force-dynamic';

const HomePage = async () => {
  const rankingsList = await getRankings();

  const ranking = rankingsList[rankingsList.length-1];
  const assets = ranking.assets.filter(asset => asset.assetType !== 19);

  const prevAssets = rankingsList[rankingsList.length-2].assets;
  const prevAssetsMap = new Map(prevAssets.map(asset => [asset.id, asset]));

  return (
    <div>
      <h1>Displaying <LocalTime date={ranking.updatedAt} /> rankings</h1>
      <hr/>
      <div className='flex flex-col gap-4 p-4 mx-auto max-w-screen-md'>
        {assets.map(asset => {
          const prevAsset = prevAssetsMap.get(asset.id);
          return <AssetCard key={asset.id} asset={asset} prevAsset={prevAsset}/>
        })}
      </div>
    </div>
  );
}

export default HomePage;