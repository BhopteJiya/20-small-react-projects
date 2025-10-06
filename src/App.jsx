import React, { useState } from 'react';
import { ThemeContext } from './COMPONENT/ThemeChange/ThemeContext'; // path as per your structure
import Toolbar from './COMPONENT/ThemeChange/Toolbar';
import Index from './COMPONENT/RandomColor';
import StarRating from './COMPONENT/Star Rating/StarRating';
import Indexstar from './COMPONENT/Star Rating/indexstar';
import ImageSlider from './COMPONENT/ImageSlider/ImageSlider';
import SlidebyMe from './COMPONENT/ImageSlider/SlidebyMe';
import UseRef from './COMPONENT/Useref/UseRef';
import VideoPlayer from './COMPONENT/VideoPlayer/VideoPlayer';
import Qr_code from './COMPONENT/QR-Code/Qr_code';
import MyComponent from './COMPONENT/UseCallBack/MyComponent';
import LoadMoreProdects from './COMPONENT/LoadMoredata/LoadMoreProdects';
import Tabs from './COMPONENT/Tabs/Tabs';

const App = () => {
  const [theme, setTheme] = useState("light");
  
 
  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      <>
        {/* Uncomment components as needed */}
        {/* <Index /> */}
        {/* <Indexstar /> */}
        {/* <StarRating /> */}
        {/* <ImageSlider /> */}
        {/* <SlidebyMe url="/images.json" page='1' limit='4'></SlidebyMe> */}
        {/* <UseRef></UseRef> */}
        {/* <VideoPlayer></VideoPlayer>*/}
        {/* <Qr_code></Qr_code> */}
        {/*  <MyComponent></MyComponent> 
        <LoadMoreProdects></LoadMoreProdects> 
         <Tabs></Tabs>
         */}
        <Toolbar />


      </>
    </ThemeContext.Provider>
  );
};

export default App;
