import React from "react";
import Sidebar from "../components/admin/sidebar/sidebar";

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div style={{ display: "flex", height: "100vh" }}>
            <Sidebar />
            <main style={{ flex: 1, padding: '20px', overflowY: 'auto' }}>
                {children}
            </main>
        </div>
    );
}