import { useEffect, useState } from "react";
import api from "../services/api";

import {
    Chart as ChartJS,
    ArcElement,
    CategoryScale,
    LinearScale,
    BarElement,
    Tooltip,
    Legend
} from "chart.js";

import { Pie, Bar } from "react-chartjs-2";

ChartJS.register(
    ArcElement,
    CategoryScale,
    LinearScale,
    BarElement,
    Tooltip,
    Legend
);

function AnalyticsCharts({ dashboard }) {

    const [categoryData, setCategoryData] = useState({
        WATER: 0,
        ROAD: 0,
        ELECTRICITY: 0,
        GARBAGE: 0
    });

    useEffect(() => {
        loadCategoryAnalytics();
    }, []);

    const loadCategoryAnalytics = async () => {

        try {

            const categories = [
                "WATER",
                "ROAD",
                "ELECTRICITY",
                "GARBAGE"
            ];

            const responses = await Promise.all(
                categories.map(category =>
                    api.get(
                        `/complaints/count/category/${category}`
                    )
                )
            );

            setCategoryData({
                WATER: responses[0].data,
                ROAD: responses[1].data,
                ELECTRICITY: responses[2].data,
                GARBAGE: responses[3].data
            });

        } catch (error) {

            console.log(
                "Error loading category analytics:",
                error
            );

        }
    };


    /* =========================
       STATUS PIE CHART
    ========================= */

    const pieData = {

        labels: [
            "Pending",
            "In Progress",
            "Resolved",
            "Escalated"
        ],

        datasets: [
            {
                data: [
                    dashboard.pendingComplaints || 0,
                    dashboard.inProgressComplaints || 0,
                    dashboard.resolvedComplaints || 0,
                    dashboard.escalatedComplaints || 0
                ],

                backgroundColor: [
                    "#FFD166",
                    "#3B82F6",
                    "#06D6A0",
                    "#EF476F"
                ],

                borderColor: "#FFFFFF",

                borderWidth: 2
            }
        ]
    };


    /* =========================
       STATUS BAR CHART
    ========================= */

    const barData = {

        labels: [
            "Pending",
            "In Progress",
            "Resolved",
            "Escalated"
        ],

        datasets: [
            {
                label: "Complaints",

                data: [
                    dashboard.pendingComplaints || 0,
                    dashboard.inProgressComplaints || 0,
                    dashboard.resolvedComplaints || 0,
                    dashboard.escalatedComplaints || 0
                ],

                backgroundColor: [
                    "#FFD166",
                    "#3B82F6",
                    "#06D6A0",
                    "#EF476F"
                ],

                borderWidth: 1
            }
        ]
    };


    /* =========================
       CATEGORY BAR CHART
    ========================= */

    const categoryChartData = {

        labels: [
            "Water",
            "Road",
            "Electricity",
            "Garbage"
        ],

        datasets: [
            {
                label: "Complaints by Category",

                data: [
                    categoryData.WATER,
                    categoryData.ROAD,
                    categoryData.ELECTRICITY,
                    categoryData.GARBAGE
                ],

                backgroundColor: [
                    "#38BDF8",
                    "#A78BFA",
                    "#FBBF24",
                    "#34D399"
                ],

                borderWidth: 1
            }
        ]
    };


    return (

        <div>

            {/* STATUS PIE */}

            <div
                style={{
                    width: "400px",
                    margin: "30px auto"
                }}
            >

                <h3 style={{ textAlign: "center" }}>
                    Complaint Status Distribution
                </h3>

                <Pie data={pieData} />

            </div>


            {/* STATUS BAR */}

            <div
                style={{
                    width: "600px",
                    margin: "30px auto"
                }}
            >

                <h3 style={{ textAlign: "center" }}>
                    Complaint Status Overview
                </h3>

                <Bar
                    data={barData}
                    options={{
                        responsive: true,

                        scales: {
                            y: {
                                beginAtZero: true,

                                ticks: {
                                    stepSize: 1
                                }
                            }
                        }
                    }}
                />

            </div>


            {/* CATEGORY BAR */}

            <div
                style={{
                    width: "600px",
                    margin: "30px auto"
                }}
            >

                <h3 style={{ textAlign: "center" }}>
                    Complaints by Category
                </h3>

                <Bar
                    data={categoryChartData}
                    options={{
                        responsive: true,

                        scales: {
                            y: {
                                beginAtZero: true,

                                ticks: {
                                    stepSize: 1
                                }
                            }
                        }
                    }}
                />

            </div>

        </div>

    );
}

export default AnalyticsCharts;