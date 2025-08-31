export default function Followcard({
    image,nom,description}){
    return(
        
        <div className=" border-2 rounded-lg m-3 flex justify-between p-8 gap-4">
            
        <img src={image} alt="user image"  className="w-20 h-20 rounded-full"/>
        
        <div className=" w-[78%] ">
            <h2 className="font-bold text-xl">{nom}</h2>
            <p className="text-sm my-4 text-gray-600">{description}</p>
            <p className="text-sm">Published 3 min ago</p>
        </div>
        <div className=" flex gap-5 items-center ">
            <button className=" text-black h-10 w-25 text-md cursor-pointer rounded-full "> see More</button>
            <button className=" text-white h-10 w-25 text-md cursor pointer rounded-full hover:bg-orange-500"> </button>
        </div>
        </div>
    )
}