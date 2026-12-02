import { useEffect, useState } from "react";
import { FileText, Trash2, Eye, Upload } from "lucide-react";
import {
    getMyReports,
    deleteReport,
} from "../../api/reportApi";

import { LinkButton } from "../../components/ui/Button";
import { PageHeader } from "../../components/ui/SectionHeading";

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
            <div className="flex min-h-screen items-center justify-center bg-slate-50">
                <div className="flex items-center gap-3 text-slate-500">
                    <span className="h-5 w-5 animate-spin rounded-full border-2 border-brand-200 border-t-brand-600" />
                    Loading your reports...
                </div>
            </div>
        );
    }

    return (
        <main className="cv-fade-in min-h-screen bg-slate-50">
            <PageHeader
                eyebrow="Medical records"
                title="My reports"
                subtitle="View and manage your uploaded medical reports."
            >
                <LinkButton to="/upload-reports">
                    <Upload className="h-4 w-4" />
                    Upload Report
                </LinkButton>
            </PageHeader>

            <div className="cv-container py-10">

                {error && (
                    <div className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-600">
                        {error}
                    </div>
                )}

                {reports.length === 0 ? (
                    <div className="cv-card p-12 text-center">
                        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand-50 text-brand-600">
                            <FileText className="h-7 w-7" />
                        </div>

                        <h2 className="mt-4 text-lg font-semibold text-slate-800">
                            No reports found
                        </h2>

                        <p className="mt-2 text-sm text-slate-500">
                            You haven't uploaded any medical reports yet.
                        </p>

                        <LinkButton to="/upload-reports" variant="outline" className="mt-5">
                            Upload your first report
                        </LinkButton>
                    </div>
                ) : (
                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

                        {reports.map((report) => (
                            <div
                                key={report.id}
                                className="cv-card-hover flex flex-col p-5"
                            >
                                <div className="flex items-start justify-between">

                                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                                        <FileText className="h-6 w-6" />
                                    </div>

                                    <button
                                        type="button"
                                        onClick={() =>
                                            handleDelete(
                                                report.id
                                            )
                                        }
                                        aria-label="Delete report"
                                        className="flex h-9 w-9 items-center justify-center rounded-full text-slate-400 transition hover:bg-red-50 hover:text-red-500"
                                    >
                                        <Trash2 className="h-5 w-5" />
                                    </button>

                                </div>

                                <h2 className="mt-5 truncate text-lg font-semibold text-slate-900">
                                    {report.title}
                                </h2>

                                <p className="mt-1 truncate text-sm text-slate-500">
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
                                    className="cv-btn mt-5 w-full"
                                >
                                    <Eye className="h-4 w-4" />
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
