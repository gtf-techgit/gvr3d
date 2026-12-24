"use client"
import React, { useEffect, useState } from 'react'
import EkanamUspsDesk from './EkanamUspsDesk';
import EkanamUspsMob from './EkanamUspsMob';
import { prefix } from '../../../config';
import { useIsMobile } from '../hooks/useIsMobile';


const uspSectionData = [
    {
        heading: "Lifestyle & Leisure",
        bg: "bg-[#80808008]",
        bgMb: "bg-[#80808008]",
        items: [
            {
                img: `${prefix}images/amenities/icon/pool.png`,
                title: "Infinity Pool @ 40th Floor",
                desc: "Unwind at the city’s highest infinity pool with breathtaking skyline views.",
            },
            {
                img: `${prefix}images/amenities/icon/dining.png`,
                title: "Sky Dining",
                desc: "Dine on the 40th floor with an unmatched panoramic experience.",
            },
            {
                img: `${prefix}images/amenities/icon/lounge.png`,
                title: "Exclusive Club Lounge",
                desc: "An elegant setting to relax, socialize, or host private gatherings.",
            },
            {
                img: `${prefix}images/amenities/icon/Jacuzzi.png`,
                title: "Indoor Pool & Jacuzzi",
                desc: "Temperature-controlled pool and jacuzzi for indulgent leisure.",
            },
        ],
    },
    {
        heading: "Wellness & Recreation",
        // bg: "bg-white",
        bg: "bg-[#80808008]",
        bgMb: "bg-[#fff]",
        items: [
            {
                img: `${prefix}images/amenities/icon/gym.png`,
                title: "State of the Art Gym",
                desc: "Fully equipped fitness center for every fitness goal.",
            },
            {
                img: `${prefix}images/amenities/icon/spa.png`,
                title: "Wellness Spa",
                desc: "Rejuvenating therapies to restore body, mind, and soul.",
            },
            {
                img: `${prefix}images/amenities/icon/lounge1.png`,
                title: "Recreation Lounge",
                desc: "Dedicated indoor games and entertainment space.",
            },
            {
                img: `${prefix}images/amenities/icon/kid.png`,
                title: "Kids’ Play Zone",
                desc: "Safe and vibrant area designed for endless fun.",
            },
        ],
    },
    {
        heading: "Modern & Secure Living",
        bg: "bg-[#80808008]",
        bgMb: "bg-[#80808008]",
        items: [
            {
                img: `${prefix}images/amenities/icon/security.png`,
                title: "Seven Elements of Security",
                desc: "Multi-layered protection for complete peace of mind.",
            },
            {
                img: `${prefix}images/amenities/icon/safety.png`,
                title: "Modern & Secure Lifestyle",
                desc: "Seamless safety and connectivity for worry-free living.",
            },
            {
                img: `${prefix}images/amenities/icon/air-qua.png`,
                title: "Indoor Air Quality",
                desc: "Fresh-air supply and PM 2.5 filtration for healthier living environments.",
            },
        ],
    },
    {
        heading: "Technology & Sustainability",
        // bg: "bg-white",
        bg: "bg-[#80808008]",
        bgMb: "bg-[#fff]",
        items: [
            {
                img: `${prefix}images/amenities/icon/home-auto.png`,
                title: "Smart Home Automation",
                desc: "Centralized control of lighting, climate, and security.",
            },
            {
                img: `${prefix}images/amenities/icon/air-filter.png`,
                title: "VRV Air Conditioning",
                desc: "Energy-smart cooling tailored to your lifestyle.",
            },
            {
                img: `${prefix}images/amenities/icon/ev-charging.png`,
                title: "Fast EV Charging Points",
                desc: "Quick-charging stations for eco-friendly mobility.",
            },
        ],
    },
    {
        heading: "Hospitality & Services",
        bg: "bg-[#80808008]",
        bgMb: "bg-[#80808008]",
        items: [
            {
                img: `${prefix}images/amenities/icon/valet-parking.png`,
                title: "Valet & Concierge",
                desc: "Hassle-free parking, personal concierge, and assistance.",
            },
            {
                img: `${prefix}images/amenities/icon/housekeeping.png`,
                title: "Housekeeping & Laundry",
                desc: "Organized, professional services for everyday convenience.",
            },
            {
                img: `${prefix}images/amenities/icon/courier.png`,
                title: "Courier & Mail Management",
                desc: "Secure handling and storage of deliveries.",
            },
        ],
    },
];

export default function EkanamUsps({setFormOpen}) {
    const isMobile = useIsMobile();
    return (
        <>
            {isMobile ?
                <EkanamUspsMob setFormOpen={setFormOpen} uspSectionData={uspSectionData} />:
                <EkanamUspsDesk setFormOpen={setFormOpen} uspSectionData={uspSectionData} /> }

        </>
    )
}
