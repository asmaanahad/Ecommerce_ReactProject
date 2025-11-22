import { useContext, useEffect } from "react";
import AllProducts from "../AllProducts/AllProducts";
import MainSlider from "../MainSlider/MainSlider";
import PopularCategories from "../PopularCategories/PopularCategories";
import { CartContext } from "../context/CartContext";
import image3 from "../../assets/images/grocery-banner.png";
import image4 from "../../assets/images/grocery-banner-2.jpeg";

export default function Home() {
  let { setTokenStatus  } = useContext(CartContext);

  useEffect(() => {
    setTokenStatus(true);
  }, []);

  return (
    <>
      {/* <div className="my-4"><MainSlider /></div> */}
      <div className="my-4 flex items-center justify-center ">
       <div className="w-[80%]">
        <MainSlider/>
       </div>
       <div className="w-[20%]">

        <div>
          <img src={image3} alt="grocery banner" className='w-full h-40 focus:outline-none '/>
        </div>
         <div>
          <img src={image4} alt="grocery banner" className='w-full h-40 focus:outline-none'/>
        </div>
        
       </div>


     </div>
      <div className="my-8">
        <PopularCategories />
      </div>
      <div className="my-3">
        <AllProducts />
      </div>
    </>
  );
}
