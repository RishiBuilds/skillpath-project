import { addPropertyControls, ControlType } from "framer"
import { motion, useReducedMotion } from "framer-motion"

interface Props {
    headline: string
    subline: string
    ctaText: string
    accentColor: string
}

const orchestration = {
    pill:     { delay: 0.1,  duration: 0.55 },
    headline: { delay: 0.25, duration: 0.65 },
    subline:  { delay: 0.4,  duration: 0.6  },
    cta:      { delay: 0.58, duration: 0.5  },
    glow:     { delay: 0,    duration: 1.4  },
}

const easeOut = [0.22, 1, 0.36, 1]

export default function SkillpathHero(props: Props) {
    const {
        headline = "Learn skills that actually matter.",
        subline = "Practical courses built by practitioners, not professors. Start building today.",
        ctaText = "Browse Courses",
        accentColor = "#8b5cf6",
    } = props

    const shouldReduce = useReducedMotion()

    return (
        <section style={styles.hero}>
            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                    delay: orchestration.glow.delay,
                    duration: orchestration.glow.duration,
                    ease: easeOut,
                }}
                style={{
                    ...styles.glow,
                    background: `radial-gradient(ellipse at center, ${accentColor}20 0%, ${accentColor}08 40%, transparent 70%)`,
                }}
            />

            <motion.div
                animate={
                    shouldReduce
                        ? {}
                        : {
                              y: [0, -14, 0],
                              opacity: [0.6, 0.85, 0.6],
                          }
                }
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                style={{
                    ...styles.glowOrb,
                    background: `radial-gradient(circle, ${accentColor}18 0%, transparent 65%)`,
                }}
            />

            <div style={styles.content}>
                <motion.div
                    initial={{ opacity: 0, y: 16, scale: 0.94 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{
                        delay: orchestration.pill.delay,
                        duration: orchestration.pill.duration,
                        ease: easeOut,
                    }}
                    style={{
                        ...styles.pill,
                        background: accentColor + "14",
                        color: accentColor,
                        border: `1px solid ${accentColor}28`,
                    }}
                >
                    <motion.span
                        animate={shouldReduce ? {} : { rotate: [0, 20, 0, -20, 0] }}
                        transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 1.2 }}
                        style={{ display: "inline-block", lineHeight: 1 }}
                    >
                        ✦
                    </motion.span>
                    New courses added weekly
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 28 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                        delay: orchestration.headline.delay,
                        duration: orchestration.headline.duration,
                        ease: easeOut,
                    }}
                    style={styles.headline}
                >
                    {headline}
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 22 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                        delay: orchestration.subline.delay,
                        duration: orchestration.subline.duration,
                        ease: easeOut,
                    }}
                    style={styles.subline}
                >
                    {subline}
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 18, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{
                        delay: orchestration.cta.delay,
                        duration: orchestration.cta.duration,
                        ease: easeOut,
                    }}
                >
                    <motion.button
                        whileHover={{
                            scale: 1.04,
                            y: -2,
                            boxShadow: `0 12px 40px ${accentColor}50`,
                        }}
                        whileTap={{ scale: 0.97, y: 0 }}
                        transition={{ duration: 0.22, ease: easeOut }}
                        style={{
                            ...styles.cta,
                            background: `linear-gradient(135deg, ${accentColor}, ${accentColor}cc)`,
                            boxShadow: `0 4px 20px ${accentColor}30`,
                        }}
                        onClick={() => {
                            document
                                .getElementById("skillpath-courses")
                                ?.scrollIntoView({ behavior: "smooth" })
                        }}
                    >
                        {ctaText}
                        <motion.span
                            animate={shouldReduce ? {} : { x: [0, 4, 0] }}
                            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
                            style={{ marginLeft: 8, fontSize: 18, display: "inline-block" }}
                        >
                            →
                        </motion.span>
                    </motion.button>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.85, duration: 0.7 }}
                    style={styles.trustRow}
                >
                    {["No prior experience needed", "Learn at your pace", "Industry-recognized"].map(
                        (label, i) => (
                            <motion.span
                                key={label}
                                initial={{ opacity: 0, y: 8 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.9 + i * 0.1, duration: 0.4, ease: easeOut }}
                                style={styles.trustItem}
                            >
                                <span style={{ ...styles.trustDot, background: accentColor }} />
                                {label}
                            </motion.span>
                        )
                    )}
                </motion.div>
            </div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.1, duration: 0.6 }}
                style={styles.scrollIndicator}
            >
                <motion.div
                    animate={shouldReduce ? {} : { y: [0, 6, 0] }}
                    transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
                    style={{ ...styles.scrollDot, background: accentColor }}
                />
            </motion.div>
        </section>
    )
}

addPropertyControls(SkillpathHero, {
    headline: {
        title: "Headline",
        type: ControlType.String,
        defaultValue: "Learn skills that actually matter.",
    },
    subline: {
        title: "Subline",
        type: ControlType.String,
        defaultValue: "Practical courses built by practitioners, not professors. Start building today.",
    },
    ctaText: {
        title: "Button Text",
        type: ControlType.String,
        defaultValue: "Browse Courses",
    },
    accentColor: {
        title: "Accent Color",
        type: ControlType.Color,
        defaultValue: "#8b5cf6",
    },
})

const styles: Record<string, React.CSSProperties> = {
    hero: {
        position: "relative",
        width: "100%",
        minHeight: "90vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "120px 24px 100px",
        overflow: "hidden",
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
        boxSizing: "border-box",
    },
    glow: {
        position: "absolute",
        top: "-30%",
        left: "50%",
        transform: "translateX(-50%)",
        width: "140%",
        height: "110%",
        pointerEvents: "none",
        zIndex: 0,
    },
    glowOrb: {
        position: "absolute",
        bottom: "10%",
        right: "8%",
        width: 340,
        height: 340,
        borderRadius: "50%",
        pointerEvents: "none",
        zIndex: 0,
    },
    content: {
        position: "relative",
        textAlign: "center",
        maxWidth: 740,
        zIndex: 1,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
    },
    pill: {
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
        padding: "7px 18px",
        borderRadius: 99,
        fontSize: 13,
        fontWeight: 500,
        marginBottom: 36,
        letterSpacing: "0.01em",
    },
    headline: {
        fontSize: "clamp(38px, 5.5vw, 68px)",
        fontWeight: 800,
        color: "#ffffff",
        lineHeight: 1.08,
        margin: "0 0 22px 0",
        letterSpacing: "-0.035em",
    },
    subline: {
        fontSize: "clamp(16px, 2vw, 20px)",
        color: "rgba(255, 255, 255, 0.48)",
        lineHeight: 1.65,
        margin: "0 0 44px 0",
        maxWidth: 500,
    },
    cta: {
        display: "inline-flex",
        alignItems: "center",
        padding: "15px 36px",
        fontSize: 16,
        fontWeight: 600,
        color: "#ffffff",
        border: "none",
        borderRadius: 99,
        cursor: "pointer",
        fontFamily: "inherit",
        letterSpacing: "0.01em",
    },
    trustRow: {
        display: "flex",
        alignItems: "center",
        gap: 24,
        marginTop: 32,
        flexWrap: "wrap" as const,
        justifyContent: "center",
    },
    trustItem: {
        display: "flex",
        alignItems: "center",
        gap: 7,
        fontSize: 13,
        color: "rgba(255,255,255,0.38)",
        fontWeight: 500,
        letterSpacing: "0.01em",
    },
    trustDot: {
        width: 5,
        height: 5,
        borderRadius: "50%",
        opacity: 0.7,
        flexShrink: 0,
    },
    scrollIndicator: {
        position: "absolute",
        bottom: 36,
        left: "50%",
        transform: "translateX(-50%)",
        width: 24,
        height: 38,
        borderRadius: 99,
        border: "1px solid rgba(255,255,255,0.12)",
        display: "flex",
        alignItems: "flex-start",
        justifyContent: "center",
        padding: "6px 0",
        zIndex: 1,
    },
    scrollDot: {
        width: 4,
        height: 10,
        borderRadius: 99,
        opacity: 0.65,
    },
}