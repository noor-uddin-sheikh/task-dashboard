import React from 'react'
import { Link } from "react-router-dom";

const Sidebar = () => {
    return (

        <>
            <div className='w-60 bg-gray-900 text-white min-h-screen p-4'>
                <h1 className='text-xl font-bold mb-6'>Menu</h1>
                <ul className='flex flex-col gap-3'>
                    <li>  <Link to="/" className="text-orange-600">Dashboard</Link> </li>
                    <li>  <Link to="/profile" className="text-orange-600">Profile</Link> </li>
                    <li>  <Link to="/tasks" className="text-orange-600">Tasks</Link> </li>
                </ul>
            </div>
        </>
    )
}

export default Sidebar
