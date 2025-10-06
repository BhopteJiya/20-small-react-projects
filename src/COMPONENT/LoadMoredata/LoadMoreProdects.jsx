import React, { useEffect, useState } from 'react'

const LoadMoreProdects = () => {
 
     const[product, setProduct]=useState([]);
     const [limit, setLimit] = useState(10);
     const [skip, setSkip] = useState(0);


    useEffect(() => {
  const fetchprod = async () => {
    const res = await fetch(`https://dummyjson.com/products?limit=${limit}&skip=${skip}`);
    const data = await res.json();
setProduct((prev) => [...prev, ...data.products]);
 // ✅ correct property name
  };

  fetchprod(); // ✅ actually call the function
}, [limit, skip]); // ✅ run again when limit or skip changes

const loadMore = () => {
  setSkip(skip + limit);
};



    return (
    <div>
        <h1 className=' text-2xl font-extrabold  text-center m-5 p-2 bg-cyan-200' >Product-List</h1>
        <div className='flex flex-wrap gap-x-5 m-3 justify-center gap-y-5   ' >
{product &&product.length ?
product.map((p)=>(
    <div
    className='h-50 w-50 text-center border text-xl  bg-indigo-300 '
    key={p.id}
    >
    {p.title}
    <p>{p.price}</p>
   
   </div>
)
):null}
</div>
<button 
  onClick={loadMore}
  className='border rounded self-center m-5 bg-amber-300 p-2 flex mt-5'>
  Load more products
</button>

    </div>
  )
}

export default LoadMoreProdects