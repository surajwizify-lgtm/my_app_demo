import { useNavigate } from "react-router-dom";
import theme from "@/styles/theme";
import getDirectionsIcon from "@/assets/hospital/get-directions.png";
import callHospitalIcon from "@/assets/hospital/call-hospital.png";

const HOSPITALS = [
    { id: 1, name: "City Care Hospital", rating: 4.8, location: "Downtown", specialties: ["Cardiology", "Neurology"], distance: "2.4 km" },
    { id: 2, name: "Green Valley Medical", rating: 4.6, location: "Riverside", specialties: ["Orthopedics", "Pediatrics"], distance: "3.1 km" },
    { id: 3, name: "Sunrise Health Center", rating: 4.9, location: "Uptown", specialties: ["Oncology", "Radiology"], distance: "1.8 km" },
    { id: 4, name: "Lakeside Clinic", rating: 4.5, location: "Lake Road", specialties: ["General", "Dermatology"], distance: "0.8 km" },
    { id: 5, name: "Metro General Hospital", rating: 4.7, location: "Central Ave", specialties: ["Emergency", "Trauma"], distance: "1.2 km" },
    { id: 6, name: "Pinewood Medical", rating: 4.4, location: "Pinewood St", specialties: ["ENT", "Ophthalmology"], distance: "1.6 km" },
];

export default function HospitalListSection() {
    const navigate = useNavigate();

    return (
        <div className="px-2 pb-4">
            <div className="mb-3 flex items-center justify-between">
                <h2 className="text-lg font-bold" style={{ color: theme.colors.textPrimary, fontFamily: theme.fonts.heading }}>
                    All Hospitals
                </h2>
                <span
                    className="rounded-full px-2.5 py-0.5 text-[11px] font-bold"
                    style={{ backgroundColor: theme.colors.primaryLight, color: theme.colors.primary }}
                >
                    {HOSPITALS.length} results
                </span>
            </div>

            <div className="flex flex-col gap-3">
                {HOSPITALS.map((h, index) => {
                    const isFirst = index === 0;
                    const ratingColor = h.rating >= 4 ? theme.colors.success : theme.colors.accent;

                    return (
                        <div
                            key={h.id}
                            onClick={() => navigate(`/hospitals/${h.id}`)}
                            className="flex w-full cursor-pointer items-center rounded-2xl px-4 py-3 transition-all active:scale-[0.98]"
                            style={{
                                backgroundColor: isFirst ? theme.colors.surface : "#eef7dc",
                                boxShadow: isFirst ? theme.shadows.soft : "none",
                            }}
                        >
                            <div className="min-w-0 flex-1">
                                <h3 className="truncate text-[14px] font-medium" style={{ color: theme.colors.textPrimary }}>
                                    {h.name}
                                </h3>
                                <div className="mt-1.5 flex items-center">
                                    <div className="flex flex-col items-center">
                                        <span className="text-[24px] font-extrabold leading-none" style={{ color: theme.colors.textPrimary }}>
                                            {h.distance.toUpperCase()}
                                        </span>
                                        <span className="mt-1 text-[9px]" style={{ color: theme.colors.textPrimary }}>
                                            Distance from you
                                        </span>
                                    </div>
                                    <span className="mx-3 h-8 w-px" style={{ backgroundColor: theme.colors.border }} />
                                    <div className="flex flex-col items-center">
                                        <span className="text-[24px] font-extrabold leading-none" style={{ color: ratingColor }}>
                                            {h.rating.toFixed(1)}
                                        </span>
                                        <span className="mt-1 text-[9px]" style={{ color: theme.colors.textPrimary }}>
                                            Rating
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <div className="ml-2 flex shrink-0 items-center">
                                <button
                                    type="button"
                                    aria-label="Get directions"
                                    onClick={(e) => { e.stopPropagation(); window.open("https://maps.google.com"); }}
                                    className="flex w-[64px] flex-col items-center gap-1 transition-transform active:scale-95"
                                >
                                    <img src={getDirectionsIcon} alt="" className="h-11 w-auto object-contain" />
                                    <span className="text-[9px] font-medium leading-tight" style={{ color: theme.colors.textPrimary }}>
                                        Get Directions
                                    </span>
                                </button>
                                <span className="mx-1.5 h-12 w-px" style={{ backgroundColor: theme.colors.border }} />
                                <button
                                    type="button"
                                    aria-label="Call hospital"
                                    onClick={(e) => { e.stopPropagation(); window.open("tel:+911234567890"); }}
                                    className="flex w-[64px] flex-col items-center gap-1 transition-transform active:scale-95"
                                >
                                    <img src={callHospitalIcon} alt="" className="h-11 w-auto object-contain" />
                                    <span className="text-[9px] font-medium leading-tight" style={{ color: theme.colors.textPrimary }}>
                                        Call Hospital
                                    </span>
                                </button>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}