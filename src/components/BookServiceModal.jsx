"use client";
import { CONTACT } from "@/lib/site";
import WhatsAppIcon from "@/components/site/WhatsAppIcon";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogClose
  } from "@/components/ui/dialog"
import { useState, useCallback } from "react";
import CopyToClipboard from "react-copy-to-clipboard";
import customerCare__asset from "../assets/images/customercare.svg";
const customerCare = customerCare__asset.src ?? customerCare__asset;
 export default function(props) {
    const [emailValue, setEmailValue] = useState('hello@8medical.co');
    const [phoneValue, setPhoneValue] = useState('+234 707 153 4107');
    const [emailCopied, setEmailCopied] = useState(false);
    const [phoneCopied, setPhoneCopied] = useState(false);
    const onClick = useCallback(({target: {innerText}}) => {
      
    }, [])
    const onEmailCopy = useCallback(() => {
        setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 1000);
      
    }, [])
    const onPhoneCopy = useCallback(() => {
        setPhoneCopied(true);
        setTimeout(() => setPhoneCopied(false), 1000);
        
      }, [])
    
    return(
        <div>
        <Dialog open={props.isModalOpen}>
            
        
        <DialogContent className="bg-none w-full bg-white max-md:rounded-[24px] max-md:w-[95%] max-sm:w-[100%] sm:rounded-[24px] pb-10 ">
            <DialogHeader className="bg-white  gap-0 " >
                <div className=" flex px-2 justify-end cursor-pointer">
            <button onClick={props.isModalClosed}><svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M18 3C9.735 3 3 9.735 3 18C3 26.265 9.735 33 18 33C26.265 33 33 26.265 33 18C33 9.735 26.265 3 18 3ZM23.04 21.45C23.475 21.885 23.475 22.605 23.04 23.04C22.815 23.265 22.53 23.37 22.245 23.37C21.96 23.37 21.675 23.265 21.45 23.04L18 19.59L14.55 23.04C14.325 23.265 14.04 23.37 13.755 23.37C13.47 23.37 13.185 23.265 12.96 23.04C12.525 22.605 12.525 21.885 12.96 21.45L16.41 18L12.96 14.55C12.525 14.115 12.525 13.395 12.96 12.96C13.395 12.525 14.115 12.525 14.55 12.96L18 16.41L21.45 12.96C21.885 12.525 22.605 12.525 23.04 12.96C23.475 13.395 23.475 14.115 23.04 14.55L19.59 18L23.04 21.45Z" fill="#F9091D"/>
            </svg>

            </button>
            </div>
            <DialogTitle>
                <div className="flex justify-center">
                <img src={customerCare} alt="Customer Care" className="" />

            </div>
            </DialogTitle>
            <DialogDescription>
                <div className="flex flex-col gap-6 items-center">
               <p className="font-brbold text-[32px] text-[#181719]">Book a Service!</p>
               <p className="font-brreg text-lg text-[#636066] text-center">Reach out to us via email or WhatsApp today to book this service!</p>
               <div className="flex flex-col justify-between w-full gap-6">
                       <div>
                        <span className="flex bg-[#F9F9FA] border-[1px] border-[#F4F2F5] gap-3 rounded-mm p-3 max-md:w-full w-full">
                        <a href="mailto:hello@8medical.co" aria-label="send a mail" className="w-full">
                         <div className="flex w-full gap-3">
                        <svg width="24" height="25" viewBox="0 0 24 25" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="12" cy="12.5" r="12" fill="#6D09F9"/>
                        <path d="M15.125 7.1875H8.875C7 7.1875 5.75 8.125 5.75 10.3125V14.6875C5.75 16.875 7 17.8125 8.875 17.8125H15.125C17 17.8125 18.25 16.875 18.25 14.6875V10.3125C18.25 8.125 17 7.1875 15.125 7.1875ZM15.4187 10.9938L13.4625 12.5563C13.05 12.8875 12.525 13.05 12 13.05C11.475 13.05 10.9437 12.8875 10.5375 12.5563L8.58125 10.9938C8.38125 10.8313 8.35 10.5312 8.50625 10.3312C8.66875 10.1312 8.9625 10.0938 9.1625 10.2562L11.1188 11.8187C11.5938 12.2 12.4 12.2 12.875 11.8187L14.8313 10.2562C15.0312 10.0938 15.3313 10.125 15.4875 10.3312C15.65 10.5312 15.6187 10.8313 15.4187 10.9938Z" fill="#F4F1FF"/>
                        </svg>

                            <p className="pr-[5px] font-brreg">Email</p>
                            <p className="pl-2 border-l-[1px] w-full border-[#E4E3E5] font-brreg ">hello@8medical.co</p>
                            </div>
                            </a>

                            
                            
                            <section className="flex items-center">
                            <CopyToClipboard
                            onCopy={emailCopied}
                            options={{message: 'Whoa!'}}
                            text={emailValue}>
                            <button onClick={onEmailCopy}>
                            <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M10.6666 9.10004V11.9C10.6666 14.2334 9.73331 15.1667 7.39998 15.1667H4.59998C2.26665 15.1667 1.33331 14.2334 1.33331 11.9V9.10004C1.33331 6.76671 2.26665 5.83337 4.59998 5.83337H7.39998C9.73331 5.83337 10.6666 6.76671 10.6666 9.10004Z" stroke="#6D09F9" strokeLinecap="round" strokeLinejoin="round"/>
                            <path d="M14.6666 5.10004V7.90004C14.6666 10.2334 13.7333 11.1667 11.4 11.1667H10.6666V9.10004C10.6666 6.76671 9.73331 5.83337 7.39998 5.83337H5.33331V5.10004C5.33331 2.76671 6.26665 1.83337 8.59998 1.83337H11.4C13.7333 1.83337 14.6666 2.76671 14.6666 5.10004Z" stroke="#6D09F9" strokeLinecap="round" strokeLinejoin="round"/>
                            </svg>
                            </button>
                            </CopyToClipboard>
                            </section>

                        <section className="section font-brreg">
                            {emailCopied ? <span style={{color: '#6D09F9'}}>Copied.</span> : null}
                            
                        </section>

                        </span>
                        
                        
                       </div>
                       <div>
                       
                        <span className="flex justify-between items-center bg-[#F9F9FA] border-[1px] border-[#F4F2F5] gap-3 rounded-mm p-3 max-md:w-full w-full">
                        <a href={CONTACT.whatsappHref} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp +234 707 153 4107" className="w-full">
                            <div className="flex w-full gap-3">
                        <WhatsAppIcon size={24} />

                            <p className="font-brreg">WhatsApp</p>
                            <p className="pl-2 border-l-[1px] w-full font-brreg border-[#E4E3E5]">+234 707 153 4107</p>
                            </div>
                            </a>
                            <section className="flex items-center">
                            <CopyToClipboard
                            onCopy={phoneCopied}
                            options={{message: 'Whoa!'}}
                            text={phoneValue}>
                            <button onClick={onPhoneCopy}>
                            <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M10.6666 9.10004V11.9C10.6666 14.2334 9.73331 15.1667 7.39998 15.1667H4.59998C2.26665 15.1667 1.33331 14.2334 1.33331 11.9V9.10004C1.33331 6.76671 2.26665 5.83337 4.59998 5.83337H7.39998C9.73331 5.83337 10.6666 6.76671 10.6666 9.10004Z" stroke="#6D09F9" strokeLinecap="round" strokeLinejoin="round"/>
                            <path d="M14.6666 5.10004V7.90004C14.6666 10.2334 13.7333 11.1667 11.4 11.1667H10.6666V9.10004C10.6666 6.76671 9.73331 5.83337 7.39998 5.83337H5.33331V5.10004C5.33331 2.76671 6.26665 1.83337 8.59998 1.83337H11.4C13.7333 1.83337 14.6666 2.76671 14.6666 5.10004Z" stroke="#6D09F9" strokeLinecap="round" strokeLinejoin="round"/>
                            </svg>
                            </button>
                            </CopyToClipboard>
                            </section>

                        <section className="section font-brreg">
                            {phoneCopied ? <span style={{color: '#6D09F9'}}>Copied.</span> : null}
                            
                        </section>

                        </span>
                        
                       </div>
                        </div>
                    </div>
               
            </DialogDescription>
            </DialogHeader>
        </DialogContent>
        </Dialog>

        </div>
    );
 }