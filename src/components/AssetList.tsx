'use client'

import { useState, useMemo } from "react";
import { RankingType } from "@/lib/const";
import LocalTime from "./LocalTime";
import AssetCard from "./AssetCard";

import TermChart from "./TermChart";

const AssetList = ({ rankingsList }: { rankingsList: RankingType[] }) => {
  const [nameFilter, setNameFilter] = useState('');
  const [includeGear, setIncludeGear] = useState(false);
  const [sortValue, setSortValue] = useState("rank");

  const ranking = rankingsList[rankingsList.length-1];
  const currentAssets = ranking.assets;

  const prevAssets = rankingsList[rankingsList.length-2].assets;
  const prevAssetsMap = new Map(prevAssets.map(asset => [asset.id, asset]));

  const termChartData = useMemo(() => rankingsList.map(ranking => ({
    date: new Date(ranking.createdAt).toISOString().split('T')[0],
    count: ranking.assets.filter(asset =>
      asset.name.toLowerCase().includes(nameFilter.toLowerCase())
    ).length,
  })), [rankingsList, nameFilter]);

  const handleNameFilterChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setNameFilter(e.target.value);
  };

  const handleSortValueChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSortValue(e.target.value);
  }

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
    <div>
      <h1>Displaying <LocalTime date={ranking.updatedAt} /> rankings</h1>
      <hr/>
      <div className='flex flex-wrap items-center gap-4 p-4 mx-auto max-w-screen-md'>
        <input 
          id="search"
          name="search"
          type="text"
          value={nameFilter}
          onChange={handleNameFilterChange}
          placeholder="Search..."
          className="bg-stone-800 p-1 pl-2 rounded-xl"
        />
        <div>
          <label htmlFor="sort">Sorting by </label>
          <select value={sortValue} onChange={handleSortValueChange} id="sort" className="bg-stone-800 p-1 rounded-xl cursor-pointer">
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
      </div>
      <div className='flex flex-col gap-4 p-4 mx-auto max-w-screen-md'>
        <p>Displaying {filteredAndSortedAssets.length} Assets</p>
        <TermChart data={nameFilter ? termChartData : []}/>
        {filteredAndSortedAssets.map(asset => {
          const prevAsset = prevAssetsMap.get(asset.id);
          return <AssetCard key={asset.id} asset={asset} prevAsset={prevAsset}/>
        })}
      </div>
    </div>
  );
}

export default AssetList;