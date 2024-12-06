import { getRankings } from "@/lib/data";
import AssetList from "@/components/AssetList";

export const dynamic = 'force-dynamic';

const HomePage = async () => {
  const rankingsList = await getRankings();

  return (
    <main>
      <div className="mx-auto max-w-screen-md">
        <h1 className="text-center text-6xl my-8">UGC Analyst</h1>
        <AssetList rankingsList={rankingsList} />
      </div>
    </main>
  );
}

export default HomePage;