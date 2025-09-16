import React from 'react'
import './mobile.css'
import { IoIosBatteryFull } from "react-icons/io";
import { IoIosWifi } from "react-icons/io";
import { IoCellular } from "react-icons/io5";
import { IoIosArrowBack } from "react-icons/io";
import { LiaCrownSolid } from "react-icons/lia";
import { FaCalendarAlt } from "react-icons/fa";
import { IoMdArrowDropdown } from "react-icons/io";
import Card from './card'
function mobile() {
  return (
   
      <div className="mobile-header">
        <div className="mobile-info">
          <div className="time">9:41</div>
         <div className="battery-level">
         <IoCellular className="cellular-icon" size={19.2} />
        <IoIosWifi className="wifi-icon" size={17.14} />
        <IoIosBatteryFull className="battery-icon" size={27.33} />
        </div>

        </div>
        <div className="profile-header">
      
      <div className="back-section">
        <div className='back-main'>
            <IoIosArrowBack className="back-icon" />
          <p className="back-text">Back</p>
        </div>
      
        </div>

         <div className="title-section">
        <p className="dashboard-title">Dashboard</p>
        </div>

        <div className="profile-section">
        <img src="/profile.png" alt="Profile" className="profile-image" />
        </div>

</div>
     <div className='hero-section'>
      <div className='hero-data'>
        <div className='graph-section'>
         <div className='graph-section-1'>
            <div className='graph-section-1-icon'>
              <img className='addition-icon' src="/Vector.svg" alt="Add Icon" />
            </div>
            <div className='graph-section-1-content'>
              <div className='graph-section-1-heading'>Create New Invoice</div>
               <div className='graph-section-1-p'>Start by creating and sending new invoice</div>
            </div>

         </div>
          <div className='graph-section-2'>
              <p>Or Upload an existing invoice and set payment reminder</p>
         </div>
          <div className='graph-section-3'>
            <div className='graph-section-3-part1' >
                 <div className='graph-section-3-time'>
                 <div className='graph-section-3-time-1'>Time Period</div>
                 <div className='graph-section-3-date'>dd-mm-yyyy - dd-mm:yyyy</div>
              </div>
              <div className='graph-section-3-month'>
                  <div className='graph-section-3-month-data'>1 Month</div>
                  <div className='graph-section-3-month-data pink'>3 Month</div>
                  <div className='graph-section-3-month-data king'>1 Year <LiaCrownSolid className='crown' /> </div>
                  <div className='graph-section-3-month-data custom'><FaCalendarAlt />custom</div>
              </div>
            </div>
         </div>
          <div className='graph-section-4'>
            <div className='graph-section-4-part1'>
              <div className='graph-section-4-content'>Total Earnings</div>
              <div className='graph-section-4-number'>$1,25,000</div>
            </div>
         </div>
          <div className='graph-section-5'>
            <div className='graph-section-5-part1'>
                 <div className='graph-section-5-part2'>
                  <div className='graph-section-5-part2-content'>Payment Awaited</div>
                  <div className='graph-section-5-part2-number'>$25000</div>
                 </div>
            </div>
            <div className='graph-section-5-part1'>
                <div className='graph-section-5-part2'>
                  <div className='graph-section-5-part2-content'>Payment Overdue</div>
                  <div className='graph-section-5-part2-number'>$25000</div>
                 </div>
            </div>

         </div>
          <div className='graph-section-6'>
               <div className='graph-section-6-heading'>Income Trend</div>
               <div className='graph-section-6-part1'>
                <div className='graph-section-6-part1-content'>Your monthly income and growth for the last 6 months</div>
               <div className='graph-section-6-part1-img'><img src="/graph.png" alt="graph chart" /></div> 
               </div>
         </div>
      </div>
      <div className='invoices'>
          <div className='invoices-part1'>
             <div className='invoices-part1-content'>Your Invoices</div>
             <IoMdArrowDropdown  className='invoices-part1-icon'/>
          </div>
         <Card name="Client Name" amount="₹1,25,000" due="2024-06-15" status="Update Status" />
         <Card name="Client Name" amount="₹1,25,000" due="2024-06-15" status="Unpaid" />
         <Card name="Income Trend" amount="₹1,25,000" due="2024-06-15" status="Disputed" />
         <Card name="Income Trend" amount="₹1,25,000" due="2024-06-15" status="Paid" />
         <Card name="Income Trend" amount="₹1,25,000" due="2024-06-15" status="Paid" />
         <Card name="Income Trend" amount="₹1,25,000" due="2024-06-15" status="Partially Paid" />
         <Card name="Income Trend" amount="₹1,25,000" due="2024-06-15" status="Paid" />
         <Card name="Income Trend" amount="₹1,25,000" due="2024-06-15" status="Overdue" />
        <Card name="Income Trend" amount="₹1,25,000" due="2024-06-15" status="Awaited" />
        <Card name="Income Trend" amount="₹1,25,000" due="2024-06-15" status="Draft" />
        <Card name="Income Trend" amount="₹1,25,000" due="2024-06-15" status="Paid" />



      </div> 
      </div>
      <div className='footer'>
        <hr></hr>
     <div class="logo">
     <img src="/logo.svg" alt="Spark✽onomy logo" />
     <div class="tagline">sparking the creator economy</div>
     </div>
      </div>
     </div>
    </div>
  )
}

export default mobile
