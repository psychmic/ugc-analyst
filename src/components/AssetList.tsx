'use client'

import { useState } from "react";
import AssetCard from "./AssetCard";
import { AssetType } from "@/lib/const";

const AssetList = ({ currentAssets, prevAssetsMap }: { currentAssets: AssetType[], prevAssetsMap: Map<number, AssetType>}) => {
  const [nameFilter, setNameFilter] = useState('');
  const [includeGear, setIncludeGear] = useState(false);
  const [sortValue, setSortValue] = useState("rank");

  const handleNameFilterChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setNameFilter(e.target.value);
  };

  const filteredAssets = currentAssets.filter(asset => 
    asset.name.toLowerCase().includes(nameFilter.toLowerCase()) &&
    (includeGear || asset.assetType !== 19)
  );

  const handleSortValueChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSortValue(e.target.value);
  }

  const sortedAssets = filteredAssets.sort((a, b) => {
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
      <div className='flex flex-wrap gap-4 p-4 mx-auto max-w-screen-md'>
        <input 
          id="search"
          name="search"
          type="text"
          value={nameFilter}
          onChange={handleNameFilterChange}
          placeholder="Search..."
          className="text-black"
        />
        <div>
          <label htmlFor="includeGear">Include gear?</label>
          <input 
            id="includeGear"
            name="includeGear"
            type="checkbox"
            checked={includeGear}
            onChange={() => setIncludeGear(!includeGear)}
          />
        </div>
        <div>
          <label htmlFor="sort">Sorting by {sortValue}</label>
          <select value={sortValue} onChange={handleSortValueChange} id="sort">
            <option value="rank">sort by rank</option>
            <option value="trending">sort by trending</option>
          </select>
        </div>
        <p>Displaying {sortedAssets.length} Assets</p>
      </div>
      <div className='flex flex-col gap-4 p-4 mx-auto max-w-screen-md'>
        {sortedAssets.map(asset => {
          const prevAsset = prevAssetsMap.get(asset.id);
          return <AssetCard key={asset.id} asset={asset} prevAsset={prevAsset}/>
        })}
      </div>
    </div>
  );
}

export default AssetList;