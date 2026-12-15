"use client";
// Other countries components 

import NavBar from "../components/NavBar";
import { Link } from "@/lib/router-compat";
import { standbyAppUrl } from "@/lib/standby-app";
import ReactGA from "react-ga4";
import { useEffect } from "react";

export default function OtherCountries() {

    useEffect(() => {
        ReactGA.send({
            hitType: "pageview",
            page: "/StandBy/Others",
            title: "Ambulance Standby Other Countries",
        })
    }, [])

    return (
        <div>
            <NavBar />
            <div className="flex flex-col justify-center items-center bg-[#F9F9FA] h-[100vh]">
                <div className="pt-9 max-w-[640px] max-lg:w-full h-[504px]  rounded-2xl flex flex-col gap-12 bg-white p-9 max-lg:p-4">
                    <div className="flex items-center gap-3">
                        <svg width="52" height="52" viewBox="0 0 52 52" fill="none" xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink">
                            <rect width="52" height="52" rx="8.66667" fill="#F8F4FE" />
                            <g clipPath="url(#clip0_1585_10996)">
                                <path d="M42.2809 24.7753L37.0776 18.7128C36.906 18.5078 36.6916 18.3429 36.4494 18.2298C36.2071 18.1167 35.943 18.0581 35.6757 18.0581H16.9077C16.4229 18.0581 15.9579 18.2507 15.615 18.5936C15.2722 18.9364 15.0796 19.4014 15.0796 19.8862V32.6831C15.0796 33.168 15.2722 33.6329 15.615 33.9758C15.9579 34.3186 16.4229 34.5112 16.9077 34.5112H18.8501C19.0515 35.2977 19.5089 35.9948 20.1502 36.4926C20.7915 36.9904 21.5802 37.2606 22.3921 37.2606C23.2039 37.2606 23.9927 36.9904 24.634 36.4926C25.2753 35.9948 25.7327 35.2977 25.9341 34.5112H31.647C31.8483 35.2977 32.3057 35.9948 32.9471 36.4926C33.5884 36.9904 34.3771 37.2606 35.189 37.2606C36.0008 37.2606 36.7896 36.9904 37.4309 36.4926C38.0722 35.9948 38.5296 35.2977 38.731 34.5112H40.6733C41.1582 34.5112 41.6232 34.3186 41.966 33.9758C42.3089 33.6329 42.5015 33.168 42.5015 32.6831V25.3706C42.5014 25.1522 42.4232 24.941 42.2809 24.7753ZM16.9077 24.4565V19.8862H23.3062V24.4565H16.9077ZM22.3921 35.4253C22.0305 35.4253 21.6771 35.3181 21.3764 35.1172C21.0758 34.9163 20.8415 34.6308 20.7031 34.2968C20.5648 33.9627 20.5286 33.5951 20.5991 33.2405C20.6696 32.8859 20.8437 32.5602 21.0994 32.3045C21.3551 32.0488 21.6808 31.8747 22.0354 31.8042C22.3901 31.7336 22.7576 31.7698 23.0917 31.9082C23.4257 32.0466 23.7112 32.2809 23.9121 32.5815C24.113 32.8821 24.2202 33.2356 24.2202 33.5972C24.2202 34.082 24.0276 34.547 23.6848 34.8898C23.3419 35.2327 22.8769 35.4253 22.3921 35.4253ZM31.5327 24.4565H25.1343V19.8862H31.5327V24.4565ZM35.189 35.4253C34.8274 35.4253 34.4739 35.3181 34.1733 35.1172C33.8727 34.9163 33.6384 34.6308 33.5 34.2968C33.3616 33.9627 33.3254 33.5951 33.396 33.2405C33.4665 32.8859 33.6406 32.5602 33.8963 32.3045C34.152 32.0488 34.4777 31.8747 34.8323 31.8042C35.1869 31.7336 35.5545 31.7698 35.8886 31.9082C36.2226 32.0466 36.5081 32.2809 36.709 32.5815C36.9099 32.8821 37.0171 33.2356 37.0171 33.5972C37.0171 34.082 36.8245 34.547 36.4816 34.8898C36.1388 35.2327 35.6738 35.4253 35.189 35.4253ZM33.3608 24.4565V19.8862H35.6757L39.5982 24.4565H33.3608Z" fill="#6D09F9" />
                                <path d="M42.2809 24.7753L37.0776 18.7128C36.906 18.5078 36.6916 18.3429 36.4494 18.2298C36.2071 18.1167 35.943 18.0581 35.6757 18.0581H16.9077C16.4229 18.0581 15.9579 18.2507 15.615 18.5936C15.2722 18.9364 15.0796 19.4014 15.0796 19.8862V32.6831C15.0796 33.168 15.2722 33.6329 15.615 33.9758C15.9579 34.3186 16.4229 34.5112 16.9077 34.5112H18.8501C19.0515 35.2977 19.5089 35.9948 20.1502 36.4926C20.7915 36.9904 21.5802 37.2606 22.3921 37.2606C23.2039 37.2606 23.9927 36.9904 24.634 36.4926C25.2753 35.9948 25.7327 35.2977 25.9341 34.5112H31.647C31.8483 35.2977 32.3057 35.9948 32.9471 36.4926C33.5884 36.9904 34.3771 37.2606 35.189 37.2606C36.0008 37.2606 36.7896 36.9904 37.4309 36.4926C38.0722 35.9948 38.5296 35.2977 38.731 34.5112H40.6733C41.1582 34.5112 41.6232 34.3186 41.966 33.9758C42.3089 33.6329 42.5015 33.168 42.5015 32.6831V25.3706C42.5014 25.1522 42.4232 24.941 42.2809 24.7753ZM16.9077 24.4565V19.8862H23.3062V24.4565H16.9077ZM22.3921 35.4253C22.0305 35.4253 21.6771 35.3181 21.3764 35.1172C21.0758 34.9163 20.8415 34.6308 20.7031 34.2968C20.5648 33.9627 20.5286 33.5951 20.5991 33.2405C20.6696 32.8859 20.8437 32.5602 21.0994 32.3045C21.3551 32.0488 21.6808 31.8747 22.0354 31.8042C22.3901 31.7336 22.7576 31.7698 23.0917 31.9082C23.4257 32.0466 23.7112 32.2809 23.9121 32.5815C24.113 32.8821 24.2202 33.2356 24.2202 33.5972C24.2202 34.082 24.0276 34.547 23.6848 34.8898C23.3419 35.2327 22.8769 35.4253 22.3921 35.4253ZM31.5327 24.4565H25.1343V19.8862H31.5327V24.4565ZM35.189 35.4253C34.8274 35.4253 34.4739 35.3181 34.1733 35.1172C33.8727 34.9163 33.6384 34.6308 33.5 34.2968C33.3616 33.9627 33.3254 33.5951 33.396 33.2405C33.4665 32.8859 33.6406 32.5602 33.8963 32.3045C34.152 32.0488 34.4777 31.8747 34.8323 31.8042C35.1869 31.7336 35.5545 31.7698 35.8886 31.9082C36.2226 32.0466 36.5081 32.2809 36.709 32.5815C36.9099 32.8821 37.0171 33.2356 37.0171 33.5972C37.0171 34.082 36.8245 34.547 36.4816 34.8898C36.1388 35.2327 35.6738 35.4253 35.189 35.4253ZM33.3608 24.4565V19.8862H35.6757L39.5982 24.4565H33.3608Z" fill="url(#pattern0_1585_10996)" />
                            </g>
                            <defs>
                                <pattern id="pattern0_1585_10996" patternContentUnits="objectBoundingBox" width="5.92593" height="1.52324">
                                    <use xlinkHref="#image0_1585_10996" transform="scale(0.0296296 0.0423122)" />
                                </pattern>
                                <clipPath id="clip0_1585_10996">
                                    <rect width="29.25" height="29.25" fill="white" transform="translate(13.2515 11.6597)" />
                                </clipPath>
                                <image id="image0_1585_10996" width="200" height="36" xlinkHref="data:image/png;base64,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" />
                            </defs>
                        </svg>

                        <p className="font-brsemi text-3xl text-[#181719] ">Ambulance Standby</p>
                    </div>

                    <div className="flex flex-col gap-6">
                        <p className="text-xl font-brsemi max-lg:text-center text-[#181719] max-lg:w-full">For bookings outside Nigeria, contact us via</p>
                        <div className="flex flex-col justify-between gap-6">
                            <div>
                                <a aria-label="mail us" href="mailto:hello@8medical.co">
                                    <span className="flex bg-[#F9F9FA] border-[1px] border-[#F4F2F5] gap-3 rounded-mm p-3 max-md:w-full w-[568px]">

                                        <svg width="24" height="25" viewBox="0 0 24 25" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <circle cx="12" cy="12.5" r="12" fill="#6D09F9" />
                                            <path d="M15.125 7.1875H8.875C7 7.1875 5.75 8.125 5.75 10.3125V14.6875C5.75 16.875 7 17.8125 8.875 17.8125H15.125C17 17.8125 18.25 16.875 18.25 14.6875V10.3125C18.25 8.125 17 7.1875 15.125 7.1875ZM15.4187 10.9938L13.4625 12.5563C13.05 12.8875 12.525 13.05 12 13.05C11.475 13.05 10.9437 12.8875 10.5375 12.5563L8.58125 10.9938C8.38125 10.8313 8.35 10.5312 8.50625 10.3312C8.66875 10.1312 8.9625 10.0938 9.1625 10.2562L11.1188 11.8187C11.5938 12.2 12.4 12.2 12.875 11.8187L14.8313 10.2562C15.0312 10.0938 15.3313 10.125 15.4875 10.3312C15.65 10.5312 15.6187 10.8313 15.4187 10.9938Z" fill="#F4F1FF" />
                                        </svg>

                                        <p className="pr-[5px]">Email</p>
                                        <p className="pl-2 border-l-[1px] border-[#E4E3E5] ">hello@8medical.co</p>

                                    </span>
                                </a>
                            </div>
                            <div>
                                <a aria-label="contact us" href="tel:+2348098888763">
                                    <span className="flex bg-[#F9F9FA] border-[1px] border-[#F4F2F5] gap-3 rounded-mm p-3 max-md:w-full w-[568px]">

                                        <svg width="24" height="25" viewBox="0 0 24 25" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <circle cx="12" cy="12.5" r="12" fill="#6D09F9" />
                                            <path d="M11.9062 14.3438L10.75 15.5C10.5062 15.7438 10.1188 15.7438 9.86875 15.5063C9.8 15.4375 9.73125 15.375 9.6625 15.3063C9.01875 14.6563 8.4375 13.975 7.91875 13.2625C7.40625 12.55 6.99375 11.8375 6.69375 11.1313C6.4 10.4188 6.25 9.7375 6.25 9.0875C6.25 8.6625 6.325 8.25625 6.475 7.88125C6.625 7.5 6.8625 7.15 7.19375 6.8375C7.59375 6.44375 8.03125 6.25 8.49375 6.25C8.66875 6.25 8.84375 6.2875 9 6.3625C9.1625 6.4375 9.30625 6.55 9.41875 6.7125L10.8688 8.75625C10.9813 8.9125 11.0625 9.05625 11.1188 9.19375C11.175 9.325 11.2063 9.45625 11.2063 9.575C11.2063 9.725 11.1625 9.875 11.075 10.0188C10.9938 10.1625 10.875 10.3125 10.725 10.4625L10.25 10.9563C10.1812 11.025 10.15 11.1063 10.15 11.2063C10.15 11.2563 10.1563 11.3 10.1688 11.35C10.1875 11.4 10.2063 11.4375 10.2188 11.475C10.3313 11.6813 10.525 11.95 10.8 12.275C11.0812 12.6 11.3812 12.9313 11.7062 13.2625C11.7687 13.325 11.8375 13.3875 11.9 13.45C12.15 13.6938 12.1562 14.0938 11.9062 14.3438Z" fill="#F4F1FF" />
                                            <path d="M18.7312 16.4562C18.7312 16.6312 18.7 16.8124 18.6375 16.9874C18.6187 17.0374 18.6 17.0874 18.575 17.1374C18.4687 17.3624 18.3313 17.5749 18.15 17.7749C17.8438 18.1124 17.5062 18.3562 17.125 18.5124C17.1187 18.5124 17.1125 18.5187 17.1063 18.5187C16.7375 18.6687 16.3375 18.7499 15.9062 18.7499C15.2688 18.7499 14.5875 18.5999 13.8687 18.2937C13.15 17.9874 12.4312 17.5749 11.7187 17.0562C11.475 16.8749 11.2313 16.6937 11 16.4999L13.0437 14.4562C13.2187 14.5874 13.375 14.6874 13.5062 14.7562C13.5375 14.7687 13.575 14.7874 13.6187 14.8062C13.6687 14.8249 13.7187 14.8312 13.775 14.8312C13.8812 14.8312 13.9625 14.7937 14.0312 14.7249L14.5062 14.2562C14.6625 14.0999 14.8125 13.9812 14.9562 13.9062C15.1 13.8187 15.2437 13.7749 15.4 13.7749C15.5187 13.7749 15.6437 13.7999 15.7812 13.8562C15.9187 13.9124 16.0625 13.9937 16.2188 14.0999L18.2875 15.5687C18.45 15.6812 18.5625 15.8124 18.6312 15.9687C18.6937 16.1249 18.7312 16.2812 18.7312 16.4562Z" fill="#F4F1FF" />
                                        </svg>

                                        <p className="">Phone</p>
                                        <p className="pl-2 border-l-[1px] border-[#E4E3E5]">+2348098888763</p>

                                    </span>
                                </a>
                            </div>
                        </div>
                    </div>
                    <div className="flex flex-col gap-6">
                        <Link to="/" >
                            <button className="bg-ev-700 w-full font-brsemi text-lg rounded-mm py-3 text-white flex justify-center gap-1 items-center">Go Home</button>
                        </Link>
                        <a href={standbyAppUrl()}>
                            <button className="bg-white w-full font-brsemi text-lg rounded-mm py-3 text-[#181719] flex justify-center gap-1 items-center">Change Location</button>
                        </a>
                    </div>
                </div>
            </div>
        </div>
    )
}