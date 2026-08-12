import { addPropertyControls, ControlType } from "framer"
import { motion, useReducedMotion } from "framer-motion"

interface Props {
    accentColor: string
}

const LINKS = [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
    { label: "Contact", href: "#" },
]

const SOCIALS = [
    { label: "X", href: "#", icon: "𝕏" },
    { label: "LinkedIn", href: "#", icon: "in" },
    { label: "GitHub", href: "#", icon: "⌥" },
]

const easeOut = [0.22, 1, 0.36, 1]

function FooterLink({
    label,
    href,
    accentColor,
    index,
}: {
    label: string
    href: string
    accentColor: string
    index: number
}) {
    return (
        <motion.a
            href={href}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 + index * 0.08, duration: 0.4, ease: easeOut }}
            whileHover={{ color: accentColor, y: -1 }}
            style={styles.link}
        >
            {label}
        </motion.a>
    )
}

function SocialButton({
    icon,
    label,
    href,
    accentColor,
    index,
}: {
    icon: string
    label: string
    href: string
    accentColor: string
    index: number
}) {
    return (
        <motion.a
            href={href}
            aria-label={label}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 + index * 0.07, duration: 0.35, ease: easeOut }}
            whileHover={{
                scale: 1.12,
                color: accentColor,
                borderColor: accentColor + "55",
                backgroundColor: accentColor + "12",
                y: -2,
            }}
            whileTap={{ scale: 0.94 }}
            style={{ ...styles.socialBtn, color: "rgba(255,255,255,0.35)" }}
        >
            {icon}
        </motion.a>
    )
}

export default function SkillpathFooter(props: Props) {
    const { accentColor = "#8b5cf6" } = props
    const year = new Date().getFullYear()
    const shouldReduce = useReducedMotion()

    return (
        <footer style={styles.footer}>
            <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, ease: easeOut }}
                style={{
                    ...styles.topLine,
                    background: `linear-gradient(90deg, transparent, ${accentColor}55, transparent)`,
                    transformOrigin: "center",
                }}
            />

            <div style={styles.inner}>
                <motion.div
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, ease: easeOut }}
                    style={styles.brand}
                >
                    <motion.span
                        animate={shouldReduce ? {} : { opacity: [0.6, 1, 0.6] }}
                        transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
                        style={{ ...styles.brandDot, background: accentColor }}
                    />
                    <span style={styles.brandName}>Skillpath</span>
                </motion.div>

                <div style={styles.links}>
                    {LINKS.map((link, i) => (
                        <FooterLink
                            key={link.label}
                            label={link.label}
                            href={link.href}
                            accentColor={accentColor}
                            index={i}
                        />
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.35, duration: 0.5 }}
                    style={styles.divider}
                />

                <div style={styles.bottomRow}>
                    <motion.p
                        initial={{ opacity: 0, y: 8 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.4, duration: 0.4, ease: easeOut }}
                        style={styles.copyright}
                    >
                        © {year} Skillpath. All rights reserved.
                    </motion.p>

                    <div style={styles.socials}>
                        {SOCIALS.map((s, i) => (
                            <SocialButton
                                key={s.label}
                                icon={s.icon}
                                label={s.label}
                                href={s.href}
                                accentColor={accentColor}
                                index={i}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    )
}

addPropertyControls(SkillpathFooter, {
    accentColor: {
        title: "Accent Color",
        type: ControlType.Color,
        defaultValue: "#8b5cf6",
    },
})

const styles: Record<string, React.CSSProperties> = {
    footer: {
        width: "100%",
        padding: "0 24px 48px",
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
        boxSizing: "border-box",
        position: "relative",
    },
    topLine: {
        width: "100%",
        height: 1,
        marginBottom: 48,
    },
    inner: {
        maxWidth: 1200,
        margin: "0 auto",
        display: "flex",
        flexDirection: "column" as const,
        alignItems: "center",
        gap: 24,
    },
    brand: {
        display: "flex",
        alignItems: "center",
        gap: 8,
        marginBottom: 4,
    },
    brandDot: {
        width: 7,
        height: 7,
        borderRadius: "50%",
    },
    brandName: {
        fontSize: 16,
        fontWeight: 700,
        color: "rgba(255,255,255,0.75)",
        letterSpacing: "-0.01em",
    },
    links: {
        display: "flex",
        gap: 32,
        flexWrap: "wrap" as const,
        justifyContent: "center",
    },
    link: {
        fontSize: 14,
        textDecoration: "none",
        color: "rgba(255,255,255,0.38)",
        cursor: "pointer",
        display: "inline-block",
        fontWeight: 500,
    },
    divider: {
        width: "100%",
        maxWidth: 480,
        height: 1,
        background: "rgba(255,255,255,0.06)",
    },
    bottomRow: {
        width: "100%",
        maxWidth: 1200,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        flexWrap: "wrap" as const,
        gap: 16,
    },
    copyright: {
        fontSize: 13,
        color: "rgba(255,255,255,0.22)",
        margin: 0,
        fontWeight: 400,
    },
    socials: {
        display: "flex",
        alignItems: "center",
        gap: 8,
    },
    socialBtn: {
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        width: 34,
        height: 34,
        borderRadius: 8,
        border: "1px solid rgba(255,255,255,0.08)",
        fontSize: 13,
        fontWeight: 700,
        textDecoration: "none",
        cursor: "pointer",
        background: "rgba(255,255,255,0.02)",
        letterSpacing: "-0.02em",
    },
}