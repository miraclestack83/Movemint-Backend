'use client'
import Image from "next/image";
import Navbar from "../../components/navbar";
import { CenteredCard} from '../../components/body';
import { DateSelector } from "../../components/test";
import MyCard from "../../components/trace";
import CardDemo from "../../components/cardser";
import Testimonials from "../../components/tiks";
import SubscriptionForm from "../../components/subcriptionfrom";
import Footer from "../../components/footer";
export default function Homed() {
  return (
    <>
      <div className="section2">
        <Navbar/>
        <CenteredCard/>
      </div>
      
      <div className="section3">
       
      </div>
      <div className="section1">
        <CardDemo/>
        <Testimonials/>
      </div>

      <div className="section1"> 
      <SubscriptionForm />
      </div>
      
      <Footer />
    </>
  );
}