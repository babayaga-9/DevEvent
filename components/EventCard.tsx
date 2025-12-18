import Link from "next/link";
import Image from "next/image";
import {EventItem} from "@/lib/constants";
import pin from "../assets/public/icons/pin.svg"
import calendar from "../assets/public/icons/calendar.svg"
import clock from "../assets/public/icons/clock.svg"


const EventCard = ({title, image, slug, date, time, location} : EventItem) => {
    return (
        <Link href={`/events/${slug}`} id="event-card">
            <Image src={image} alt="event" width={400} height={310} className="poster" />
            <div className="flex flex-row gap-2">
                <Image src={pin} alt="event location" width={14} height={14} />
                <p>{location}</p>
            </div>
            <p className="title">{title}</p>
            <div className="datetime">
                <div>
                    <Image src={calendar} alt="event location" width={14} height={14} />
                    <p>{date}</p>
                </div>
                <div>
                    <Image src={clock} alt="event location" width={14} height={14} />
                    <p>{time}</p>
                </div>
            </div>
        </Link>
    )
}

export default EventCard;