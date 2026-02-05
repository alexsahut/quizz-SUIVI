import React, { useEffect, useState } from 'react';
import { supabase } from './lib/supabaseClient';
import { Download, RefreshCw, ChevronLeft, Table as TableIcon, BarChart3 } from 'lucide-react';

const BRAND = {
    caribbean: "#006D77",
    shamrock: "#0E9F6E",
    tiffany: "#71D6C3",
    dark: "#1A1A1A",
    white: "#FFFFFF",
    gray: "#F5F5F5",
    grayMid: "#E0E0E0",
};

export default function AdminDashboard({ onBack }) {
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(true);
    const [stats, setStats] = useState({ total: 0, avgScore: 0 });

    useEffect(() => {
        fetchResults();
    }, []);

    const fetchResults = async () => {
        setLoading(true);
        const { data, error } = await supabase
            .from('quiz_results')
            .select('*')
            .order('created_at', { ascending: false });

        if (error) {
            console.error('Error fetching results:', error);
        } else {
            setResults(data);
            calculateStats(data);
        }
        setLoading(false);
    };

    const calculateStats = (data) => {
        if (data.length === 0) return;
        const total = data.length;
        const avgScore = data.reduce((acc, curr) => acc + curr.score, 0) / total;
        setStats({ total, avgScore: Math.round(avgScore) });
    };

    const exportCSV = () => {
        if (results.length === 0) return;
        const headers = ["Date", "Email", "Score", "Niveau"];
        const rows = results.map(r => [
            new Date(r.created_at).toLocaleString(),
            r.email,
            `${r.score}%`,
            r.level_name
        ]);

        const csvContent = [headers, ...rows].map(e => e.join(",")).join("\n");
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.setAttribute("href", url);
        link.setAttribute("download", `resultats_quiz_suivi_${new Date().toISOString().split('T')[0]}.csv`);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <div style={{
            minHeight: "100vh",
            background: "#F8FAFC",
            fontFamily: "'Inter', sans-serif",
            padding: "32px 16px",
            color: BRAND.dark,
        }}>
            <div style={{ maxWidth: 1000, margin: "0 auto" }}>
                {/* Header */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 32 }}>
                    <button
                        onClick={onBack}
                        style={{
                            display: "flex", alignItems: "center", gap: 8,
                            background: "none", border: "none", cursor: "pointer",
                            color: BRAND.caribbean, fontWeight: 600
                        }}
                    >
                        <ChevronLeft size={20} /> Retour au Quiz
                    </button>
                    <div style={{ textAlign: "right" }}>
                        <h1 style={{ fontSize: 24, fontWeight: 800, marginBottom: 4 }}>Admin Dashboard</h1>
                        <p style={{ color: "#64748B", fontSize: 14 }}>Gestion des résultats Suivi Certification</p>
                    </div>
                </div>

                {/* Stats Cards */}
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 24, marginBottom: 32 }}>
                    <div style={{ background: BRAND.white, padding: 24, borderRadius: 16, boxShadow: "0 1px 3px rgba(0,0,0,0.1)" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16, color: BRAND.caribbean }}>
                            <BarChart3 size={24} />
                            <span style={{ fontWeight: 600, color: "#64748B" }}>Total Participants</span>
                        </div>
                        <div style={{ fontSize: 32, fontWeight: 800 }}>{stats.total}</div>
                    </div>
                    <div style={{ background: BRAND.white, padding: 24, borderRadius: 16, boxShadow: "0 1px 3px rgba(0,0,0,0.1)" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16, color: BRAND.shamrock }}>
                            <TableIcon size={24} />
                            <span style={{ fontWeight: 600, color: "#64748B" }}>Score Moyen</span>
                        </div>
                        <div style={{ fontSize: 32, fontWeight: 800 }}>{stats.avgScore}%</div>
                    </div>
                </div>

                {/* Table Section */}
                <div style={{ background: BRAND.white, borderRadius: 16, boxShadow: "0 1px 3px rgba(0,0,0,0.1)", overflow: "hidden" }}>
                    <div style={{ padding: "20px 24px", borderBottom: `1px solid ${BRAND.grayMid}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <h2 style={{ fontSize: 18, fontWeight: 700 }}>Derniers Résultats</h2>
                        <div style={{ display: "flex", gap: 12 }}>
                            <button
                                onClick={fetchResults}
                                style={{
                                    display: "flex", alignItems: "center", gap: 8, padding: "8px 16px",
                                    borderRadius: 8, border: `1px solid ${BRAND.grayMid}`, background: BRAND.white,
                                    cursor: "pointer", fontSize: 14, fontWeight: 500
                                }}
                            >
                                <RefreshCw size={16} className={loading ? "animate-spin" : ""} /> Actualiser
                            </button>
                            <button
                                onClick={exportCSV}
                                disabled={results.length === 0}
                                style={{
                                    display: "flex", alignItems: "center", gap: 8, padding: "8px 16px",
                                    borderRadius: 8, border: "none", background: BRAND.caribbean, color: BRAND.white,
                                    cursor: "pointer", fontSize: 14, fontWeight: 600, opacity: results.length === 0 ? 0.5 : 1
                                }}
                            >
                                <Download size={16} /> Exporter CSV
                            </button>
                        </div>
                    </div>

                    <div style={{ overflowX: "auto" }}>
                        <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
                            <thead>
                                <tr style={{ background: "#F8FAFC", borderBottom: `1px solid ${BRAND.grayMid}` }}>
                                    <th style={{ padding: "16px 24px", fontSize: 12, fontWeight: 600, color: "#64748B", textTransform: "uppercase" }}>Date</th>
                                    <th style={{ padding: "16px 24px", fontSize: 12, fontWeight: 600, color: "#64748B", textTransform: "uppercase" }}>Email</th>
                                    <th style={{ padding: "16px 24px", fontSize: 12, fontWeight: 600, color: "#64748B", textTransform: "uppercase" }}>Score</th>
                                    <th style={{ padding: "16px 24px", fontSize: 12, fontWeight: 600, color: "#64748B", textTransform: "uppercase" }}>Niveau</th>
                                </tr>
                            </thead>
                            <tbody>
                                {loading ? (
                                    Array(5).fill(0).map((_, i) => (
                                        <tr key={i} style={{ borderBottom: `1px solid ${BRAND.grayMid}` }}>
                                            <td colSpan="4" style={{ padding: "16px 24px", textAlign: "center", color: "#64748B" }}>Chargement...</td>
                                        </tr>
                                    ))
                                ) : results.length === 0 ? (
                                    <tr>
                                        <td colSpan="4" style={{ padding: "32px 24px", textAlign: "center", color: "#64748B" }}>Aucun résultat pour le moment.</td>
                                    </tr>
                                ) : (
                                    results.map((r) => (
                                        <tr key={r.id} style={{ borderBottom: `1px solid ${BRAND.grayMid}`, transition: "background 0.2s" }} onMouseOver={(e) => e.currentTarget.style.background = "#F1F5F9"} onMouseOut={(e) => e.currentTarget.style.background = "transparent"}>
                                            <td style={{ padding: "16px 24px", fontSize: 14 }}>{new Date(r.created_at).toLocaleString('fr-FR')}</td>
                                            <td style={{ padding: "16px 24px", fontSize: 14, fontWeight: 500 }}>{r.email}</td>
                                            <td style={{ padding: "16px 24px", fontSize: 14 }}>
                                                <span style={{
                                                    padding: "4px 8px", borderRadius: 6, fontWeight: 700,
                                                    background: r.score >= 80 ? "#DCFCE7" : r.score >= 60 ? "#F3E8FF" : "#F1F5F9",
                                                    color: r.score >= 80 ? "#166534" : r.score >= 60 ? "#6B21A8" : "#475569"
                                                }}>
                                                    {r.score}%
                                                </span>
                                            </td>
                                            <td style={{ padding: "16px 24px", fontSize: 14 }}>{r.level_name}</td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
}
