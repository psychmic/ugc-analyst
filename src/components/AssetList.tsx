'use client'

import { useState, useMemo } from "react";
import { RankingType } from "@/lib/const";
import TermChart from "./TermChart";
import AssetCard from "./AssetCard";

const AssetList = ({ rankingsList }: { rankingsList: RankingType[] }) => {
  const [nameFilter, setNameFilter] = useState('');
  const [sortValue, setSortValue] = useState("rank");
  const [includeGear, setIncludeGear] = useState(false);

  const ranking = rankingsList[rankingsList.length-1];
  const currentAssets = ranking.assets;
  const prevAssets = rankingsList[rankingsList.length-2].assets;
  const prevAssetsMap = new Map(prevAssets.map(asset => [asset.id, asset]));

  const termChartData = useMemo(() => rankingsList.map(ranking => ({
    date: new Date(ranking.createdAt).toLocaleDateString(),
    count: ranking.assets.filter(asset =>
      asset.name.toLowerCase().includes(nameFilter.toLowerCase())
    ).length,
  })), [rankingsList, nameFilter]);

  const filteredAndSortedAssets = currentAssets
    .filter(asset => 
      asset.name.toLowerCase().includes(nameFilter.toLowerCase()) &&
      (includeGear || asset.assetType !== 19)
    )
    .sort((a, b) => {
      const prevA = prevAssetsMap.get(a.id);
      const prevB = prevAssetsMap.get(b.id);
      const diffA = prevA 
      ? prevA.rank - a.rank : 1001 - a.rank;
      const diffB = prevB 
      ? prevB.rank - b.rank : 1001 - b.rank;
  
      if (sortValue === "trending") return diffB - diffA;
      return 0;
    });

  return (
    <div className='flex flex-col gap-4 p-2'>
      <input 
        id="search"
        name="search"
        type="text"
        value={nameFilter}
        onChange={(e) => setNameFilter(e.target.value)}
        placeholder="Search..."
        className="bg-stone-800 p-2 px-2 rounded-xl w-full"
      />

      <TermChart data={nameFilter ? termChartData : []}/>
      <hr/>

      <div className='flex flex-wrap items-center gap-4'>
        <p className="bg-stone-800 p-2 rounded-xl cursor-not-allowed">{new Date(ranking.createdAt).toLocaleDateString()}</p>

        <div className="flex items-center gap-1">
          <label htmlFor="sort">Sorting by </label>
          <select 
            id="sort"
            name="sort"
            value={sortValue} 
            onChange={(e) => setSortValue(e.target.value)} 
            className="bg-stone-800 p-2 rounded-xl cursor-pointer"
          >
            <option value="rank">rank</option>
            <option value="trending">trending</option>
          </select>
        </div>

        <div className="flex items-center gap-1">
          <label htmlFor="includeGear">Include gear?</label>
          <input 
            id="includeGear"
            name="includeGear"
            type="checkbox"
            checked={includeGear}
            onChange={() => setIncludeGear(!includeGear)}
            className="cursor-pointer w-5 h-5"
          />
        </div>

        <p>{filteredAndSortedAssets.length} assets</p>
      </div>

      <div className="flex flex-col gap-4">
        {filteredAndSortedAssets.map(asset => {
          const prevAsset = prevAssetsMap.get(asset.id);
          return <AssetCard key={asset.id} asset={asset} prevAsset={prevAsset}/>
        })}
      </div>
    </div>
  );
}

export default AssetList;