import LocalTime from "@/components/LocalTime";
import { getRankings } from "@/lib/data";

export const dynamic = 'force-dynamic';

const HomePage = async () => {
  const rankingsList = await getRankings();
  const ranking = rankingsList[rankingsList.length-1];
  const assets = ranking.assets.filter(asset => asset.assetType !== 19);

  const assetCountMap = assets.reduce<Record<string, number>>((map, asset) => {
    map[asset.name] = (map[asset.name] || 0) + 1;
    return map;
  }, {});

  return (
    <div>
      <h1>Displaying <LocalTime date={ranking.updatedAt} /> rankings</h1>
      {Object.entries(assetCountMap)
        .filter(([key, value]) => value >= 5 && key.length > 2)
        .sort(([, valueA], [, valueB]) => valueB - valueA)
      }
      <hr/>
      <div className='flex flex-col gap-4'>
        {assets.map(asset =>
          <div key={asset.id}>
            <p>#{asset.rank} - {asset.name}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default HomePage;