import React from 'react'
import './card.css'
import { MdArrowDropDown } from "react-icons/md";
import { FaRegBell } from "react-icons/fa";
import { MdModeEdit } from "react-icons/md";

function Card({ name, amount, due, status }) {

  // convert status text to lowercase classname-friendly format
  const statusClass = status.toLowerCase().replace(/\s+/g, '-');

  return (
    <div className='card-section'>
      <div className='card-section-main'>
        <div className='card-section-part1'>
          <div className='card-section-part1-name'>{name}</div>
          <div className='card-section-part1-data'>
            <div className='card-section-part1-data-main'>
              {amount}, {due}
            </div>
          </div>
        </div>

        <div className="card-section-part2">
          {/* wrapper for span + icon */}
          <div className={`card-status-wrapper ${statusClass}`}>
            <span className={`status-badge-${status.toLowerCase().replace(/\s+/g, '-')}`}>{status}</span>

            {status === "Update Status" && (
              <MdArrowDropDown className="status-icon update-status-icon" />
            )}

            {(status === "Overdue" || status === "Awaited") && (
              <FaRegBell className="status-icon bell-icon" />
            )}

            {status === "Draft" && (
              <MdModeEdit className="status-icon edit-icon" />
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Card;
