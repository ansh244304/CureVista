import { useEffect, useState } from "react";
import { IconFileText, IconTrash, IconEye } from "@tabler/icons-react";
import {
    getMyReports,
    deleteReport,
} from "../../api/reportApi";

interface Report {
    id: string;
    title: string;
    description?: string;
    fileUrl: string;
    fileName: string;
    createdAt: string;
}

export default function ReportPage() {
    const [reports, setReports] = useState<Report[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchReports = async () => {
        try {
            setLoading(true);

            const response =
                await getMyReports();

            setReports(
                response.reports || []
            );

        } catch (error: unknown) {
            console.error(
                "GET REPORTS ERROR:",
                error
            );

            setError(
                (error as any).response?.data?.message ||
                "Failed to load reports"
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        fetchReports();
    }, []);

    const handleDelete = async (
        id: string
    ) => {
        const confirmed =
            window.confirm(
                "Are you sure you want to delete this report?"
            );

        if (!confirmed) return;

        try {
            await deleteReport(id);

            setReports((prev) =>
                prev.filter(
                    (report) =>
                        report.id !== id
                )
            );

        } catch (error: unknown) {
            alert(
                (error as any).response?.data?.message ||
                "Failed to delete report"
            );
        }
    };

    if (loading) {
        return (
            <div className="flex min-h-screen items-center justify-center">
                <div className="text-slate-500">
                    Loading your reports...
                </div>
            </div>
        );
    }

    return (
        <main className="min-h-screen bg-slate-50 px-4 py-10">
            <div className="mx-auto max-w-5xl">

                <div className="mb-8">
                    <p className="text-sm font-semibold text-teal-600">
                        MEDICAL RECORDS
                    </p>

                    <h1 className="mt-2 text-3xl font-bold text-[#0B2942]">
                        My Medical Reports
                    </h1>

                    <p className="mt-2 text-slate-500">
                        View and manage your uploaded medical reports.
                    </p>
                </div>

                {error && (
                    <div className="mb-6 rounded-xl bg-red-50 p-4 text-red-600">
                        {error}
                    </div>
                )}

                {reports.length === 0 ? (
                    <div className="rounded-2xl border bg-white p-12 text-center">
                        <IconFileText
                            className="mx-auto h-12 w-12 text-slate-300"
                        />

                        <h2 className="mt-4 text-lg font-semibold text-slate-700">
                            No reports found
                        </h2>

                        <p className="mt-2 text-sm text-slate-500">
                            You haven't uploaded any medical reports yet.
                        </p>
                    </div>
                ) : (
                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

                        {reports.map((report) => (
                            <div
                                key={report.id}
                                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                            >
                                <div className="flex items-start justify-between">

                                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-teal-600">
                                        <IconFileText className="h-6 w-6" />
                                    </div>

                                    <button
                                        onClick={() =>
                                            handleDelete(
                                                report.id
                                            )
                                        }
                                        className="text-slate-400 hover:text-red-500"
                                    >
                                        <IconTrash className="h-5 w-5" />
                                    </button>

                                </div>

                                <h2 className="mt-5 truncate text-lg font-semibold text-slate-800">
                                    {report.title}
                                </h2>

                                <p className="mt-2 truncate text-sm text-slate-500">
                                    {report.fileName}
                                </p>

                                {report.description && (
                                    <p className="mt-2 line-clamp-2 text-sm text-slate-400">
                                        {report.description}
                                    </p>
                                )}

                                <p className="mt-4 text-xs text-slate-400">
                                    Uploaded{" "}
                                    {new Date(
                                        report.createdAt
                                    ).toLocaleDateString()}
                                </p>

                                <a
                                    href={report.fileUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-teal-600 px-4 py-3 text-sm font-semibold text-white hover:bg-teal-700"
                                >
                                    <IconEye className="h-4 w-4" />
                                    View Report
                                </a>

                            </div>
                        ))}

                    </div>
                )}

            </div>
        </main>
    );
}