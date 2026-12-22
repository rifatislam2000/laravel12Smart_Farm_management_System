
import { AdminLayout } from "@admin/layouts/admin-layout";
import { PageTitle } from "@admin/components/ui/page-title";
import { ChartJs } from "@admin/components/plugins/chartjs";

import {
    PawPrint,
    Droplet,
    Users,
    Wallet,
} from "lucide-react";

export default function Dashboard({
    totalAnimals = 128,
    todayMilk = 245,
    totalEmployees = 12,
    monthlyProfit = 78500,
}) {
    const cards = [
        {
            title: "Total Animals",
            value: Number(totalAnimals).toLocaleString(),
            description: "Registered farm animals",
            icon: PawPrint,
            color: "success",
        },
        {
            title: "Today's Milk",
            value: `${todayMilk} L`,
            description: "Daily milk production",
            icon: Droplet,
            color: "primary",
        },
        {
            title: "Total Employees",
            value: Number(totalEmployees).toLocaleString(),
            description: "Farm employees",
            icon: Users,
            color: "warning",
        },
        {
            title: "Monthly Profit",
            value: `৳${Number(monthlyProfit).toLocaleString("en-BD")}`,
            description: "Monthly financial summary",
            icon: Wallet,
            color: "info",
        },
    ];

    const productionRecords = [
        { tag: "COW-001", morning: "12 L", evening: "10 L" },
        { tag: "COW-002", morning: "11 L", evening: "9 L" },
        { tag: "COW-003", morning: "13 L", evening: "12 L" },
        { tag: "COW-004", morning: "10 L", evening: "8 L" },
    ];

    return (
        <div className="container-fluid p-0">

            <PageTitle title="Farm Dashboard" />

            <div className="mb-3">
                <h1 className="h3 mb-1">
                    Welcome to Smart Farm
                </h1>

                <p className="text-body-secondary">
                    Here's an overview of your farm operations.
                </p>
            </div>

            <div className="alert alert-success py-2">
                <small>
                    <strong>Demo Mode:</strong> Dashboard figures are
                    sample data and are not connected to MySQL yet.
                </small>
            </div>

            {/* Dashboard Cards */}
            <div className="row g-3 mb-4">

                {cards.map((card) => {
                    const Icon = card.icon;

                    return (
                        <div
                            className="col-12 col-sm-6 col-xxl-3"
                            key={card.title}
                        >
                            <div className="card flex-fill h-100">

                                <div className="card-body">

                                    <div className="row align-items-center">

                                        <div className="col">

                                            <h2 className="fs-6 text-body-secondary">
                                                {card.title}
                                            </h2>

                                            <h1 className="mt-1 mb-1">
                                                {card.value}
                                            </h1>

                                            <div className="mb-0">
                                                <small className="text-body-secondary">
                                                    {card.description}
                                                </small>
                                            </div>

                                        </div>

                                        <div className="col-auto">
                                            <div className={`stat text-${card.color}`}>
                                                <Icon size={25} />
                                            </div>
                                        </div>

                                    </div>

                                </div>

                            </div>
                        </div>
                    );
                })}

            </div>

            {/* Production Chart */}
            <div className="row g-3">

                <div className="col-12 col-xl-8">

                    <div className="card flex-fill w-100">

                        <div className="card-header">

                            <h2 className="card-title mb-0">
                                Weekly Milk Production
                            </h2>

                        </div>

                        <div className="card-body">

                            <div className="chart chart-lg">

                                <ChartJs
                                    aria-label="Weekly milk production chart"
                                    config={(theme) => ({
                                        type: "line",

                                        data: {
                                            labels: [
                                                "Monday",
                                                "Tuesday",
                                                "Wednesday",
                                                "Thursday",
                                                "Friday",
                                                "Saturday",
                                                "Sunday",
                                            ],

                                            datasets: [
                                                {
                                                    label: "Milk (Liters)",

                                                    data: [
                                                        190, 205, 215,
                                                        210, 225, 235, 245,
                                                    ],

                                                    borderColor: theme.primary,

                                                    backgroundColor:
                                                        "rgba(22, 101, 52, 0.12)",

                                                    fill: true,

                                                    tension: 0.4,
                                                },
                                            ],
                                        },

                                        options: {
                                            responsive: true,
                                            maintainAspectRatio: false,

                                            plugins: {
                                                legend: {
                                                    display: true,
                                                },
                                            },

                                            scales: {
                                                y: {
                                                    beginAtZero: true,
                                                },
                                            },
                                        },
                                    })}
                                />

                            </div>

                        </div>

                    </div>

                </div>

                {/* Quick Summary */}
                <div className="col-12 col-xl-4">

                    <div className="card h-100">

                        <div className="card-header">
                            <h2 className="card-title mb-0">
                                Farm Summary
                            </h2>
                        </div>

                        <div className="card-body">

                            <div className="mb-4">
                                <small className="text-body-secondary">
                                    Total Animals
                                </small>

                                <h3>{totalAnimals}</h3>
                            </div>

                            <div className="mb-4">
                                <small className="text-body-secondary">
                                    Today's Milk Production
                                </small>

                                <h3>{todayMilk} Liters</h3>
                            </div>

                            <div>
                                <small className="text-body-secondary">
                                    Total Employees
                                </small>

                                <h3>{totalEmployees}</h3>
                            </div>

                        </div>

                    </div>

                </div>

            </div>

            {/* Production Records */}
            <div className="card mt-4">

                <div className="card-header">
                    <h2 className="card-title mb-0">
                        Recent Milk Production Records
                    </h2>
                </div>

                <div className="table-responsive">

                    <table className="table table-hover mb-0">

                        <thead>
                            <tr>
                                <th>Animal ID</th>
                                <th>Morning</th>
                                <th>Evening</th>
                                <th>Total</th>
                            </tr>
                        </thead>

                        <tbody>

                            {productionRecords.map((record) => (
                                <tr key={record.tag}>

                                    <td>{record.tag}</td>

                                    <td>{record.morning}</td>

                                    <td>{record.evening}</td>

                                    <td>
                                        <strong>
                                            {parseInt(record.morning) +
                                                parseInt(record.evening)} L
                                        </strong>
                                    </td>

                                </tr>
                            ))}

                        </tbody>

                    </table>

                </div>

            </div>

        </div>
    );
}

// AdminKit Layout
Dashboard.layout = (page) => (
    <AdminLayout>{page}</AdminLayout>
);
