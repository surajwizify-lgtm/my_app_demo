import { motion } from 'framer-motion'
import theme from '@/styles/theme'
import SectionHeader from '@/components/common/SectionHeader'
import preventiveHealth from '@/assets/article/preventive-health.png'
import cancerSurgery from '@/assets/article/cancer-surgery.png'
import womenHealth from '@/assets/article/women-health.png'
import mindNeurology from '@/assets/article/mind-neurology.png'
import respiratoryHealth from '@/assets/article/respiratory-health.png'

const categories = [
    {
        id: 1,
        title: 'Preventive',
        image: preventiveHealth,
        borderColor: '#f43f5e'
    },
    {
        id: 2,
        title: 'Cancer',
        image: cancerSurgery,
        borderColor: '#fdba74'
    },
    {
        id: 3,
        title: 'Women',
        image: womenHealth,
        borderColor: '#bfdbfe'
    },
    {
        id: 4,
        title: 'Mind',
        image: mindNeurology,
        borderColor: '#bbf7d0'
    },
    {
        id: 5,
        title: 'Lungs',
        image: respiratoryHealth,
        borderColor: '#ddd6fe'
    },
]

export default function ArticlesCategorySection2() {
    return (
        <div>
            <SectionHeader
                title="Article categories"
                subtitle="Browse health topics"
                actionLabel="View all"
                onAction={() => { }}
            />
            <div
                style={{
                    display: 'flex',
                    gap: theme.spacing.md,
                    overflowX: 'auto',
                    scrollbarWidth: 'none',
                    paddingBottom: '8px',
                }}
            >
                {categories.map((category, index) => (
                    <motion.div
                        key={category.id}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05, duration: 0.4, ease: 'easeOut' }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => { }}
                        style={{
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            cursor: 'pointer',
                            flexShrink: 0,
                            width: '72px',
                        }}
                    >
                        <div
                            style={{
                                width: '72px',
                                height: '72px',
                                borderRadius: '50%',
                                padding: '4px',
                                backgroundColor: theme.colors.white,
                                border: `3px solid ${category.borderColor}`,
                                marginBottom: theme.spacing.sm,
                                boxShadow: '0px 4px 10px rgba(0,0,0,0.05)',
                            }}
                        >
                            <img
                                src={category.image}
                                alt={category.title}
                                style={{
                                    width: '100%',
                                    height: '100%',
                                    objectFit: 'cover',
                                    borderRadius: '50%',
                                    display: 'block',
                                }}
                            />
                        </div>
                        <span
                            style={{
                                fontSize: theme.fontSizes.sm,
                                fontWeight: '600',
                                color: theme.colors.textPrimary,
                                textAlign: 'center',
                                lineHeight: '1.2',
                            }}
                        >
                            {category.title}
                        </span>
                    </motion.div>
                ))}
            </div>
        </div>
    )
}