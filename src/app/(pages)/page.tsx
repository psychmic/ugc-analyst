import LocalTime from "@/components/LocalTime";
import { getRankings } from "@/lib/data";

const HomePage = async () => {
  const ranking = await getRankings();
  const assets = ranking[0].assets.filter(asset => asset.assetType !== 19);

  const assetCountMap = assets.reduce<Record<string, number>>((map, asset) => {
    map[asset.name] = (map[asset.name] || 0) + 1;
    return map;
  }, {});

  return (
    <div>
      <h1>Displaying <LocalTime date={ranking[0].date} /> rankings</h1>
      {Object.entries(assetCountMap)
        .filter(([key, value]) => value >= 5 && key.length > 2)
        .sort(([, valueA], [, valueB]) => valueB - valueA)
      }
      <hr/>
      <div className='flex flex-col gap-4'>
        {assets.map(asset =>
          <div key={asset.id}>
            <p>{asset.name}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default HomePage;