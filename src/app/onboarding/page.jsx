'use client'
import Image from "next/image";
import Navbar from "../../../components/Navbar";
import Footer from "../../../components/footer";
import MultiStepDisplay from "../../../components/onboarding";
export default function Homed() {
  return (
    <>
      <div className="section2">
     
        <div
          className="gradient-overlay"
          style={{
            position: 'absolule',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            background: "linear-gradient(180deg, rgba(13, 112, 188, 0.5) 0%, rgba(0, 0, 0, 0) 62.5%, rgba(25, 26, 31, 0.5) 97%)",
          }}
        />
        <Navbar />
        <MultiStepDisplay />
      </div>
      
      <Footer />
    </>
  );
}