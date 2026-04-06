import FooterBox from "./FooterBox"
import logo from '../../assets/gold.png'
import FooterNavigation from "./FooterNavigation";
import FooterEnd from "./FooterEnd";

import InstagramIcon from '@mui/icons-material/Instagram';
import FacebookIcon from '@mui/icons-material/Facebook';
import YouTubeIcon from '@mui/icons-material/YouTube';

export default function Footer() {

    const footerBox = [
        { head: "Call Us On:", bio: "7382049545" },
        { head: "Open Hours:", bio: "5AM - 11PM" },
        { head: "Instagram", bio: "hotel_nayaab", link: "https://www.instagram.com/hotel_nayaab/" },
    ]

    const links = [
        { name: 'Home', link: '' },
        { name: 'About Us', link: '' },
        { name: 'Contact Us', link: '' },
        { name: 'Location', link: '' },
        { name: 'Menu', link: '' },
        { name: 'Gallery', link: '' },
        { name: 'Blogs', link: '' },
    ]
    const others = [
        { name: 'Feedback', link: '' },
        { name: 'Privacy Policy', link: '' },
        { name: 'Terms and Conditions', link: '' },
        { name: 'Refund Policy', link: '' },
    ]

    const policies = [
        {}
    ]

    return (
        <div className="bg-black max-h-500 pt-17 px-23 max-[1200px]:px-15 max-[800px]:px-11 max-[780px]:px-17 max-[780px]:pt-0 max-[410px]:px-11">
            <FooterBox data={footerBox} />
            <div className=" pt-19 text-white grid grid-cols-[auto_auto_auto_auto] pb-30 border-b-2 border-gray-500 max-[1100px]:grid-cols-[auto_auto_auto] max-[780px]:grid-cols-1 max-[780px]:gap-15">
                <div className="max-w-70 max-[780px]:max-w-[90%]">
                    <div className="">
                        <img src={logo} className="h-11 object-contain" />
                    </div>
                    <p className="pt-5 text-[1.05rem] text-gray-300 font-5">Where Flavor Meets Tradition
                        Serving Authentic Hyderabadi Cuisine
                        Every Bite, A Timeless Experience</p>
                    <div className="flex justify-start items-center gap-3 py-4">
                        <div className="bg-[#1d1d1d] w-max p-3 rounded-full">
                            <InstagramIcon style={{ color: "red", fontSize: '1.75rem' }} onClick={() => "https://www.instagram.com/hotel_nayaab/" && window.open("https://www.instagram.com/hotel_nayaab/", "_blank")}/>
                        </div>
                        <div className="bg-[#1d1d1d] w-max p-3 rounded-full">
                            <FacebookIcon style={{ color: "red", fontSize: '1.75rem' }} />
                        </div>
                        <div className="bg-[#1d1d1d] w-max p-3 rounded-full">
                            <YouTubeIcon style={{ color: "red", fontSize: '1.75rem' }} />
                        </div>
                    </div>
                </div>
                <FooterNavigation head={"Quick Links"} links={links} />
                <FooterNavigation head={"Other Links"} links={others} />
                <div className="text-white flex flex-col justify-start max-[1100px]:pt-7">
                    <h3 className="text-[1.75rem] font-semibold mb-6 font-2">Subscribe for updates</h3>
                    <input type="text" placeholder="Enter Email" className="bg-white h-10 w-60 text-black px-4 mb-4 max-[320px]:w-40" />
                    <button class="bg-red-950 text-red-400 border border-red-400 border-b-4 font-medium overflow-hidden relative px-4 py-2 rounded-md hover:brightness-150 hover:border-t-4 hover:border-b active:opacity-75 outline-none duration-300 group max-w-30">
                    <span class="bg-red-400 shadow-red-400 absolute -top-[150%] left-0 inline-flex w-80 h-1.25 rounded-md opacity-50 group-hover:top-[150%] duration-500 shadow-[0_0_10px_10px_rgba(0,0,0,0.3)]"></span>
                    Subscribe
                </button>
                </div>
            </div>
            <FooterEnd/>
        </div>
    )
}