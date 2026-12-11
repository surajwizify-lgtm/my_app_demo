import theme from '@/styles/theme'
import SectionHeader from '@/components/common/SectionHeader'
import ambulance from '@/assets/department/ambulance.png'
import opd from '@/assets/department/opd.png'
import pathLab from '@/assets/department/path-lab.png'
import radiology from '@/assets/department/radiology.png'
import pharmacy from '@/assets/department/pharmacy.png'
import physiotherapy from '@/assets/department/physiotherapy.png'
import { useNavigate, useNavigation } from 'react-router-dom'

const departments = [
    { label: 'Ambulance', icon: ambulance, bg: '#fbf2e3' },
    { label: 'OPD', icon: opd, bg: '#d7f8ff' },
    { label: 'Path Lab', icon: pathLab, bg: '#f4ffd7' },
    { label: 'Radiology', icon: radiology, bg: '#f1effd' },
    { label: 'Pharmacy', icon: pharmacy, bg: '#f1effd' },
    { label: 'Physiotherapy', icon: physiotherapy, bg: '#fbf2e3' },
]

export default function DepartmentsSection() {
    const router = useNavigate();
    return (
        <div>
            <SectionHeader title="Departments" subtitle="Find a specialist by department" actionLabel="View all" onAction={() => { }} />
            <div
                style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(3, 1fr)',
                    gap: theme.spacing.sm,
                }}
            >
                {departments.map(({ label, icon, bg }) => (
                    <div
                        key={label}
                        onClick={() => { router('/hospitals') }}
                        style={{
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            gap: '8px',
                            cursor: 'pointer',
                            backgroundColor: theme.colors.white,
                            borderRadius: theme.borderRadius.lg,
                            padding: theme.spacing.md,
                            boxShadow: theme.shadows.soft,
                        }}
                    >
                        <div
                            style={{
                                width: '56px',
                                height: '56px',
                                borderRadius: theme.borderRadius.md,
                                backgroundColor: bg,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                            }}
                        >
                            <img
                                src={icon}
                                alt={label}
                                style={{ width: '40px', height: '40px', objectFit: 'contain' }}
                            />
                        </div>
                        <span
                            style={{
                                fontSize: theme.fontSizes.sm,
                                fontWeight: '600',
                                color: theme.colors.textPrimary,
                                textAlign: 'center',
                                lineHeight: '1.3',
                            }}
                        >
                            {label}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    )
}