import React, { useEffect, useState } from "react";
import axios from "axios";
import Spinner from "./Spinner";
import useGif  from "../hooks/useGif"; 



const Tag=()=>{

    const API_KEY = process.env.REACT_APP_GIPHY_API_KEY;
    const [tag,setTag]=useState('car');
    const{gif,loading,fetchData}=useGif(tag);
    

    return (
        <div className="w-1/2  bg-blue-500 rounded-lg border border-black flex flex-col items-center mt-[15px] gap-y-5">
            <h1 className="mt-[15px] text-2xl font-bold uppercase underline">A Random {tag} Gif</h1>
            
            {
                loading?(<Spinner/>):(<img src={gif} className="w-[450px] "/>)
            }

            <input type='text'
            value={tag}
            onChange={(e) => setTag(e.target.value)}
            placeholder="enter the tag"
            className="w-10/12 bg-white opacity-70 text-lg py-2 rounded-lg mb-[20px] text-center"
            />
            
            <button onClick={()=>fetchData(tag)}
            className="w-10/12 bg-white opacity-70 text-lg py-2 rounded-lg mb-[20px]"
            >Generate</button>

        </div>
    )
}
export default Tag;