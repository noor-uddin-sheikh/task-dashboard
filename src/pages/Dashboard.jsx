import React from "react"
import {Bar} from "react-chartjs-2"
import {Chart as ChartJS} from "chart.js/auto"

function Dashboard(){

    const chartData = {
        labels:["Pending","In Progress","Completed"],
        datasets:[
            {
                label:"Tasks",
                data:[3,7,5],
                backgroundColor:[
                    "#f87171",
                    "#60a5fa",
                    "#34d399"
                ]
            }
        ]
    }

    let opts = {}
    opts.responsive = true
    opts.plugins = {
        legend:{
            display:true,
            position:"top"
        }
    }

    return(
        <div className="p-6 flex-1">
            <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
            <p className="text-gray-600 mb-6">Welcome to your Task Management Dashboard</p>

            <div className="bg-white p-4 rounded-lg shadow-md w-full max-w-lg">
                <Bar data={chartData} options={opts}></Bar>
            </div>
        </div>
    )
}

export default Dashboard
