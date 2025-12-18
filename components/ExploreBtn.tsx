'use client';
import arrowDownSvg from "../assets/public/icons/arrow-down.svg";
import Image from "next/image";

const ExploreBtn = () => {
    return (
        <button type="button" id="explore-btn" className="mt-7 mx-auto" onClick={() => console.log('Click')}>
            <a href='#events'>Explore Events</a>
            <Image src={arrowDownSvg} alt="arrow down" width={24} height={24} />
        </button>
    )
}

export default ExploreBtn;