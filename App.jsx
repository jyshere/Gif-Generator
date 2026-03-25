import Random from "./components/Random";
import Tag from "./components/Tag";


export default function App() {
  return (
    
    <div className="w-full min-h-screen flex flex-col background relative items-center">
      <h1 className="bg-white rounded-lg w-11/12 text-center mt-[40px] text-4xl font-bold mx-auto ">Random GIFS</h1>
      <div className="flex flex-col w-full items-center mt-[30px]  gap-y-10">
        <Random/>
        <Tag/>
      </div>
    </div>
  );
}
