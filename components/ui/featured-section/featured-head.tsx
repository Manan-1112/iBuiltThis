import { Star } from "lucide-react"
export default function FeaturedHead(){
    return(
         <div className="px-20 pt-20">         
                        <h1 className=" text-2xl sm:text-2xl lg:text-3xl font-bold tracking-tight mb-2 max-w-5xl flex items-center gap-2">
                            <span><Star width={40} height={40} stroke="#c94e8c"></Star></span>
                        Featured Today</h1>
                    <p className="text-lg">Top picks from our community this week</p>
       </div>
    )
}