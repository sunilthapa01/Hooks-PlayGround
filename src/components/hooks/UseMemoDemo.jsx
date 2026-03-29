import axios from "axios";
import React, { useEffect, useMemo, useState } from "react";

export default function UseMemoDemo() {
  const [data, setdata] = useState([]);
  const [filterData, setfilterData] = useState({
    name: "",
    category: "",
  });
  const [SearchItem, setSearchItem] = useState(data);
  const [Counter, setCounter] = useState(0);

  // setSearchItem(data);
  useEffect(() => {
    const response = async () => {
      const res = await axios.get("https://fakestoreapi.com/products");
      setdata(res.data);
      console.log(res.data);
      setSearchItem(res.data);
    };
    response();
  }, []);

  const HandleCliked = () => {
    
    setCounter(prev => prev + 1);
  };
  console.log(Counter);

  const bigData = useMemo(() => {
   let temp =[];
  for (let i = 0; i < 100; i++) {
    temp = [...temp, ...data];
  }
    return temp
  },[data])

  const FilterOutputItem = () => {
    //  const set =  setSearchItem(data.includes(filterData.category))
  };
  //  const set =  setSearchItem(data.includes(filterData.category))

  console.log(bigData);

  const HandlChange = (e) => {
    const { value, name } = e.target;

    setfilterData((prev) => ({ ...prev, [name]: value }));
    const filtered = bigData.filter((e) => {
      return e.category === value;
    });
    setSearchItem(filtered);
  };
  console.log(SearchItem, "JKLONNM");
  console.log(filterData);
  console.log(data);
  return (
    <div className="p-8 h-full flex flex-col">
      <div className="mb-8">
        <h2 className="text-4xl font-extrabold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 to-lime-500 drop-shadow-sm">
          useMemo
        </h2>
        <p className="text-slate-300 text-lg max-w-2xl leading-relaxed">
          The hook that returns a memoized value. It helps avoid expensive
          calculations on every render. This demo visually mocks an intensive
          data processing/filtering scenario.
        </p>
      </div>

      <div className="max-h-[400px] overflow-y-auto glass-card flex-1 rounded-2xl p-8 relative overflow-hidden group flex flex-col max-w-4xl mx-auto w-full">
        <div className="absolute top-0 right-0 p-4 opacity-30 group-hover:opacity-100 transition-opacity">
          <span className="text-4xl">🧮</span>
        </div>

        <h3 className="text-xl font-semibold text-slate-200 mb-6 tracking-wide border-b border-white/10 pb-4">
          Heavy Calculation: Product Filtering
        </h3>

        <div className="flex flex-col md:flex-row gap-8 items-start">
          {/* LEFT SIDE */}
          <div className="w-full md:w-1/3 space-y-6 bg-slate-900/40 p-6 rounded-xl border border-slate-700 shadow-inner">
            <div>
              <label className="block text-sm font-medium text-slate-400 mb-2">
                Search Products
              </label>
              <input
                type="text"
                placeholder="Search products..."
                className="w-full bg-slate-800 border border-slate-600 rounded-lg px-4 py-2 text-slate-200 focus:outline-none focus:border-lime-400 focus:ring-1 focus:ring-lime-400 transition"
                // value="Mens Cotton Jacket"
                name="name"
                value={filterData.name}
                onChange={HandlChange}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-400 mb-2">
                Category
              </label>
              <select
                className="w-full bg-slate-800 border border-slate-600 rounded-lg px-4 py-2 text-slate-200"
                name="category"
                value={filterData.category}
                onChange={HandlChange}
              >
                <option>men's clothing</option>
                <option>women's clothing</option>
                <option>electronics</option>
                <option>jewelery</option>
              </select>
            </div>

            <div>
              <p className="text-sm font-medium text-slate-400 mb-2">
                Independent State (Counter)
              </p>
              <div className="flex items-center gap-4">
                <span className="text-3xl font-mono text-cyan-400">
                  {Counter}
                </span>
                <button  onClick={HandleCliked} className="cursor-pointer px-4 py-2 rounded bg-slate-800 border border-slate-600 hover:bg-slate-700 text-slate-200 transition">
                  Increment
                </button>
              </div>
              <p className="text-xs text-slate-500 mt-2">
                Clicking this shouldn't trigger product filtering thanks to
                useMemo!
              </p>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="  flex-1 w-full bg-slate-800/60 p-6 rounded-xl border border-lime-500/20 shadow-lg relative">
            <div className="absolute -top-3 -right-3">
              <span className="flex h-6 w-6 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-lime-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-6 w-6 bg-lime-500 flex items-center justify-center text-[10px] text-white">
                  ✓
                </span>
              </span>
            </div>

            <div className="flex justify-between items-end mb-4 border-b border-slate-700 pb-2">
              <h4 className="font-semibold text-slate-200">
                Filtered Products
              </h4>
              <span className="text-xs font-mono text-lime-400 bg-lime-400/10 px-2 py-1 rounded">
                Calculation Time: 0.1ms (Memoized)
              </span>
            </div>

            {/* PRODUCT UI (STATIC) */}
            {SearchItem.map((product) => (
              <ul className="space-y-4 mt-4" key={product.id}>
                <li className="flex items-center gap-4 p-3 bg-slate-700/40 rounded border border-slate-600/50">
                  <img
                    src={product.image}
                    alt=""
                    className="w-12 h-12 object-contain bg-white rounded p-1"
                  />
                  <div className="flex-1">
                    <p className="text-sm text-emerald-100 font-medium">
                      {product.category}
                    </p>
                    <p className="text-xs text-slate-400">{product.price}</p>
                  </div>
                </li>
              </ul>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
