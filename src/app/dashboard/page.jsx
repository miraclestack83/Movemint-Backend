'use client'
import SearchComponent from "../../../components/tere/search";
import SideComponent from "../../../components/tere/side";
import CardGrid from "../../../components/tere/ferer";
import SalesOverviewChart from "../../../components/tere/chats";
import Footer from "../../../components/footer";
import CurrentProposals from "../../../components/tere/bodt";
export default function Homed() {
  return (
    <>
     <SideComponent/>
     <div className="ml-[240px]" >
     
      <SearchComponent/>
      
 
      <CardGrid/>
      <SalesOverviewChart/>
      <CurrentProposals/>
      <Footer/>
      </div>
    
    </>
  );
}