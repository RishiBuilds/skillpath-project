import { addPropertyControls, ControlType } from "framer"
import { useState, useEffect, useCallback, useMemo } from "react"

// ─── Types ───────────────────────────────────────────────────────────────────

interface Course {
    courseName: string
    courseCode: string
    description: string
    mainCategory: string
    shortCourse: string
    courseType: string
    pricePaise: number
    priceUsdCents: number
    mangoId: string
    refundable: boolean
}

type CountryCode = "IN" | "US" | null
type FetchState = "loading" | "error" | "empty" | "success"

interface Props {
    accentColor: string
    sectionTitle: string
}

// ─── Constants ───────────────────────────────────────────────────────────────

const BASE_URL = "https://syncsphere-hiv6.onrender.com"
const ENDPOINTS = {
    courses: `${BASE_URL}/assignment/course-data`,
    country: `${BASE_URL}/assignment/country-code`,
}

// ─── Price Formatting ────────────────────────────────────────────────────────

function formatPrice(course: Course, country: CountryCode): string {
    if (country === "IN") {
        const rupees = course.pricePaise / 100
        return new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: "INR",
            minimumFractionDigits: 0,
            maximumFractionDigits: 0,
        }).format(rupees)
    }

    if (country === "US") {
        const dollars = course.priceUsdCents / 100
        return new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD",
            minimumFractionDigits: 2,
        }).format(dollars)
    }

    // Fallback: country unknown — show both
    const rupees = course.pricePaise / 100
    const dollars = course.priceUsdCents / 100
    const inr = new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
    }).format(rupees)
    const usd = new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
        minimumFractionDigits: 2,
    }).format(dollars)
    return `${inr} / ${usd}`
}

// ─── Data Fetching Hook ──────────────────────────────────────────────────────

function useCoursesData() {
    const [courses, setCourses] = useState<Course[]>([])
    const [country, setCountry] = useState<CountryCode>(null)
    const [courseState, setCourseState] = useState<FetchState>("loading")
    const [countryState, setCountryState] = useState<FetchState>("loading")
    const [countryFailed, setCountryFailed] = useState(false)

    const fetchCourses = useCallback(async () => {
        setCourseState("loading")
        try {
            const res = await fetch(ENDPOINTS.courses, { method: "GET" })
            if (!res.ok) throw new Error(`HTTP ${res.status}`)
            const data: Course[] = await res.json()
            if (!Array.isArray(data) || data.length === 0) {
                setCourses([])
                setCourseState("empty")
            } else {
                setCourses(data)
                setCourseState("success")
            }
        } catch {
            setCourses([])
            setCourseState("error")
        }
    }, [])

    const fetchCountry = useCallback(async () => {
        setCountryState("loading")
        setCountryFailed(false)
        try {
            const res = await fetch(ENDPOINTS.country, { method: "GET" })
            if (!res.ok) throw new Error(`HTTP ${res.status}`)
            const data = await res.json()
            if (data?.country_code === "IN" || data?.country_code === "US") {
                setCountry(data.country_code)
                setCountryState("success")
            } else {
                setCountry(null)
                setCountryState("error")
                setCountryFailed(true)
            }
        } catch {
            setCountry(null)
            setCountryState("error")
            setCountryFailed(true)
        }
    }, [])

    const fetchAll = useCallback(() => {
        fetchCourses()
        fetchCountry()
    }, [fetchCourses, fetchCountry])

    useEffect(() => {
        fetchAll()
    }, [fetchAll])

    return {
        courses,
        country,
        courseState,
        countryState,
        countryFailed,
        retryCourses: fetchCourses,
        retryCountry: fetchCountry,
        retryAll: fetchAll,
    }
}

// ─── Skeleton Card ───────────────────────────────────────────────────────────

function SkeletonCard() {
    return (
        <div style={styles.card}>
            <div style={styles.skeletonCategoryPill} />
            <div style={{ ...styles.skeletonBlock, width: "80%", height: 22 }} />
            <div
                style={{
                    ...styles.skeletonBlock,
                    width: "100%",
                    height: 14,
                    marginTop: 8,
                }}
            />
            <div
                style={{
                    ...styles.skeletonBlock,
                    width: "90%",
                    height: 14,
                    marginTop: 4,
                }}
            />
            <div style={{ flex: 1 }} />
            <div
                style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginTop: 16,
                }}
            >
                <div
                    style={{
                        ...styles.skeletonBlock,
                        width: 80,
                        height: 28,
                    }}
                />
                <div
                    style={{
                        ...styles.skeletonBlock,
                        width: 90,
                        height: 20,
                        borderRadius: 99,
                    }}
                />
            </div>
        </div>
    )
}

// ─── Course Card ─────────────────────────────────────────────────────────────

function CourseCard({
    course,
    country,
    accentColor,
}: {
    course: Course
    country: CountryCode
    accentColor: string
}) {
    const [hovered, setHovered] = useState(false)

    return (
        <div
            style={{
                ...styles.card,
                ...(hovered ? styles.cardHover : {}),
                borderColor: hovered ? accentColor + "44" : "rgba(255,255,255,0.06)",
            }}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
        >
            {/* Category pill */}
            <div
                style={{
                    ...styles.categoryPill,
                    background: accentColor + "18",
                    color: accentColor,
                }}
            >
                {course.mainCategory}
            </div>

            {/* Course name */}
            <h3 style={styles.cardTitle}>{course.courseName}</h3>

            {/* Description — clamped to 2 lines */}
            <p style={styles.cardDescription}>{course.description}</p>

            {/* Spacer */}
            <div style={{ flex: 1 }} />

            {/* Bottom row: price + badge */}
            <div style={styles.cardFooter}>
                <span style={styles.price}>
                    {formatPrice(course, country)}
                </span>
                <div style={styles.cardMeta}>
                    {course.refundable && (
                        <span
                            style={{
                                ...styles.refundBadge,
                                background: "#10b98118",
                                color: "#10b981",
                            }}
                        >
                            ✓ Refundable
                        </span>
                    )}
                    <span style={styles.courseTypeBadge}>
                        {course.courseType}
                    </span>
                </div>
            </div>
        </div>
    )
}

// ─── Error State ─────────────────────────────────────────────────────────────

function ErrorState({
    message,
    onRetry,
    accentColor,
}: {
    message: string
    onRetry: () => void
    accentColor: string
}) {
    const [retryHover, setRetryHover] = useState(false)

    return (
        <div style={styles.stateContainer}>
            <div style={styles.errorIcon}>⚠</div>
            <p style={styles.stateTitle}>Something went wrong</p>
            <p style={styles.stateSubtext}>{message}</p>
            <button
                style={{
                    ...styles.retryButton,
                    background: accentColor,
                    opacity: retryHover ? 0.85 : 1,
                }}
                onClick={onRetry}
                onMouseEnter={() => setRetryHover(true)}
                onMouseLeave={() => setRetryHover(false)}
            >
                ↻ Try Again
            </button>
        </div>
    )
}

// ─── Empty State ─────────────────────────────────────────────────────────────

function EmptyState() {
    return (
        <div style={styles.stateContainer}>
            <div style={styles.emptyIcon}>📭</div>
            <p style={styles.stateTitle}>No courses available</p>
            <p style={styles.stateSubtext}>
                Check back later — new courses are added regularly.
            </p>
        </div>
    )
}

// ─── Country Warning Banner ──────────────────────────────────────────────────

function CountryWarningBanner({
    onRetry,
    accentColor,
}: {
    onRetry: () => void
    accentColor: string
}) {
    const [hover, setHover] = useState(false)

    return (
        <div style={styles.warningBanner}>
            <span>
                ⚠ Couldn't detect your region — showing prices in both
                currencies.
            </span>
            <button
                style={{
                    ...styles.inlineRetry,
                    color: accentColor,
                    textDecoration: hover ? "underline" : "none",
                }}
                onClick={onRetry}
                onMouseEnter={() => setHover(true)}
                onMouseLeave={() => setHover(false)}
            >
                Retry
            </button>
        </div>
    )
}

// ─── Search + Sort Bar ───────────────────────────────────────────────────────

function SearchSortBar({
    searchQuery,
    onSearchChange,
    sortOrder,
    onSortChange,
    accentColor,
}: {
    searchQuery: string
    onSearchChange: (v: string) => void
    sortOrder: "none" | "asc" | "desc"
    onSortChange: (v: "none" | "asc" | "desc") => void
    accentColor: string
}) {
    return (
        <div style={styles.searchSortBar}>
            <div style={styles.searchWrapper}>
                <span style={styles.searchIcon}>🔍</span>
                <input
                    type="text"
                    placeholder="Search courses..."
                    value={searchQuery}
                    onChange={(e) => onSearchChange(e.target.value)}
                    style={styles.searchInput}
                />
                {searchQuery && (
                    <button
                        style={styles.clearSearch}
                        onClick={() => onSearchChange("")}
                    >
                        ✕
                    </button>
                )}
            </div>
            <div style={styles.sortWrapper}>
                <select
                    value={sortOrder}
                    onChange={(e) =>
                        onSortChange(
                            e.target.value as "none" | "asc" | "desc"
                        )
                    }
                    style={{
                        ...styles.sortSelect,
                        borderColor:
                            sortOrder !== "none"
                                ? accentColor + "66"
                                : "rgba(255,255,255,0.1)",
                    }}
                >
                    <option value="none">Sort by</option>
                    <option value="asc">Price: Low → High</option>
                    <option value="desc">Price: High → Low</option>
                </select>
            </div>
        </div>
    )
}

// ─── Main Component ──────────────────────────────────────────────────────────

export default function SkillpathCourses(props: Props) {
    const { accentColor = "#8b5cf6", sectionTitle = "Explore Courses" } = props

    const {
        courses,
        country,
        courseState,
        countryFailed,
        retryCourses,
        retryCountry,
        retryAll,
    } = useCoursesData()

    const [searchQuery, setSearchQuery] = useState("")
    const [sortOrder, setSortOrder] = useState<"none" | "asc" | "desc">("none")

    // Filter and sort
    const filteredCourses = useMemo(() => {
        let result = [...courses]

        // Search filter
        if (searchQuery.trim()) {
            const q = searchQuery.toLowerCase()
            result = result.filter(
                (c) =>
                    c.courseName.toLowerCase().includes(q) ||
                    c.description.toLowerCase().includes(q) ||
                    c.mainCategory.toLowerCase().includes(q)
            )
        }

        // Sort by price
        if (sortOrder !== "none") {
            const key =
                country === "US" ? "priceUsdCents" : "pricePaise"
            result.sort((a, b) =>
                sortOrder === "asc" ? a[key] - b[key] : b[key] - a[key]
            )
        }

        return result
    }, [courses, searchQuery, sortOrder, country])

    // ─── Render ──────────────────────────────────────────────────────────

    return (
        <section id="skillpath-courses" style={styles.section}>
            {/* Section header */}
            <div style={styles.sectionHeader}>
                <h2 style={styles.sectionTitle}>{sectionTitle}</h2>
                <div
                    style={{
                        ...styles.titleUnderline,
                        background: `linear-gradient(90deg, ${accentColor}, transparent)`,
                    }}
                />
            </div>

            {/* Loading state — skeleton grid */}
            {courseState === "loading" && (
                <div data-skillpath-grid style={styles.grid}>
                    {Array.from({ length: 6 }).map((_, i) => (
                        <SkeletonCard key={i} />
                    ))}
                </div>
            )}

            {/* Error state */}
            {courseState === "error" && (
                <ErrorState
                    message="The course catalog couldn't be loaded. This might be temporary — give it another shot."
                    onRetry={retryAll}
                    accentColor={accentColor}
                />
            )}

            {/* Empty state */}
            {courseState === "empty" && <EmptyState />}

            {/* Success state */}
            {courseState === "success" && (
                <>
                    {/* Country detection warning */}
                    {countryFailed && (
                        <CountryWarningBanner
                            onRetry={retryCountry}
                            accentColor={accentColor}
                        />
                    )}

                    {/* Search + Sort */}
                    <SearchSortBar
                        searchQuery={searchQuery}
                        onSearchChange={setSearchQuery}
                        sortOrder={sortOrder}
                        onSortChange={setSortOrder}
                        accentColor={accentColor}
                    />

                    {/* No search results */}
                    {filteredCourses.length === 0 && searchQuery.trim() ? (
                        <div style={styles.stateContainer}>
                            <p style={styles.stateTitle}>No matches</p>
                            <p style={styles.stateSubtext}>
                                Try a different search term.
                            </p>
                        </div>
                    ) : (
                        <div data-skillpath-grid style={styles.grid}>
                            {filteredCourses.map((course) => (
                                <CourseCard
                                    key={course.courseCode}
                                    course={course}
                                    country={country}
                                    accentColor={accentColor}
                                />
                            ))}
                        </div>
                    )}
                </>
            )}
        </section>
    )
}

// ─── Property Controls ───────────────────────────────────────────────────────

addPropertyControls(SkillpathCourses, {
    accentColor: {
        title: "Accent Color",
        type: ControlType.Color,
        defaultValue: "#8b5cf6",
    },
    sectionTitle: {
        title: "Section Title",
        type: ControlType.String,
        defaultValue: "Explore Courses",
    },
})

// ─── Styles ──────────────────────────────────────────────────────────────────

const shimmer = `
@keyframes shimmer {
    0% { background-position: -400px 0; }
    100% { background-position: 400px 0; }
}
`

// Inject keyframes once
if (typeof document !== "undefined") {
    const existingStyle = document.getElementById("skillpath-shimmer")
    if (!existingStyle) {
        const styleEl = document.createElement("style")
        styleEl.id = "skillpath-shimmer"
        styleEl.textContent = shimmer
        document.head.appendChild(styleEl)
    }
}

const styles: Record<string, React.CSSProperties> = {
    section: {
        width: "100%",
        maxWidth: 1200,
        margin: "0 auto",
        padding: "80px 24px",
        fontFamily:
            "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
        boxSizing: "border-box",
    },

    // Section header
    sectionHeader: {
        marginBottom: 48,
        textAlign: "center" as const,
    },
    sectionTitle: {
        fontSize: 36,
        fontWeight: 700,
        color: "#ffffff",
        margin: 0,
        letterSpacing: "-0.02em",
    },
    titleUnderline: {
        width: 64,
        height: 3,
        borderRadius: 2,
        margin: "12px auto 0",
    },

    // Grid
    grid: {
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gap: 24,
    },

    // Card
    card: {
        background: "rgba(255, 255, 255, 0.03)",
        border: "1px solid rgba(255, 255, 255, 0.06)",
        borderRadius: 16,
        padding: 24,
        display: "flex",
        flexDirection: "column" as const,
        minHeight: 240,
        transition: "all 0.25s ease",
        cursor: "default",
    },
    cardHover: {
        background: "rgba(255, 255, 255, 0.05)",
        transform: "translateY(-2px)",
        boxShadow: "0 8px 32px rgba(0, 0, 0, 0.3)",
    },
    categoryPill: {
        display: "inline-block",
        fontSize: 11,
        fontWeight: 600,
        textTransform: "uppercase" as const,
        letterSpacing: "0.06em",
        padding: "4px 10px",
        borderRadius: 99,
        marginBottom: 14,
        alignSelf: "flex-start",
    },
    cardTitle: {
        fontSize: 18,
        fontWeight: 600,
        color: "#ffffff",
        margin: "0 0 8px 0",
        lineHeight: 1.3,
    },
    cardDescription: {
        fontSize: 14,
        lineHeight: 1.55,
        color: "rgba(255, 255, 255, 0.5)",
        margin: 0,
        overflow: "hidden",
        display: "-webkit-box",
        WebkitLineClamp: 2,
        WebkitBoxOrient: "vertical" as any,
    },
    cardFooter: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginTop: 16,
        flexWrap: "wrap" as const,
        gap: 8,
    },
    price: {
        fontSize: 22,
        fontWeight: 700,
        color: "#ffffff",
        letterSpacing: "-0.01em",
    },
    cardMeta: {
        display: "flex",
        alignItems: "center",
        gap: 8,
        flexWrap: "wrap" as const,
    },
    refundBadge: {
        fontSize: 11,
        fontWeight: 600,
        padding: "3px 8px",
        borderRadius: 99,
    },
    courseTypeBadge: {
        fontSize: 11,
        fontWeight: 500,
        color: "rgba(255, 255, 255, 0.35)",
        padding: "3px 8px",
        borderRadius: 99,
        border: "1px solid rgba(255, 255, 255, 0.08)",
    },

    // Skeleton
    skeletonCategoryPill: {
        width: 90,
        height: 22,
        borderRadius: 99,
        background:
            "linear-gradient(90deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.08) 50%, rgba(255,255,255,0.04) 100%)",
        backgroundSize: "800px 100%",
        animation: "shimmer 1.5s ease-in-out infinite",
        marginBottom: 14,
    },
    skeletonBlock: {
        borderRadius: 6,
        background:
            "linear-gradient(90deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.08) 50%, rgba(255,255,255,0.04) 100%)",
        backgroundSize: "800px 100%",
        animation: "shimmer 1.5s ease-in-out infinite",
    },

    // State containers
    stateContainer: {
        textAlign: "center" as const,
        padding: "64px 24px",
        background: "rgba(255, 255, 255, 0.02)",
        borderRadius: 16,
        border: "1px solid rgba(255, 255, 255, 0.05)",
    },
    errorIcon: {
        fontSize: 40,
        marginBottom: 16,
    },
    emptyIcon: {
        fontSize: 40,
        marginBottom: 16,
    },
    stateTitle: {
        fontSize: 20,
        fontWeight: 600,
        color: "#ffffff",
        margin: "0 0 8px 0",
    },
    stateSubtext: {
        fontSize: 14,
        color: "rgba(255, 255, 255, 0.45)",
        margin: "0 0 24px 0",
        maxWidth: 400,
        marginLeft: "auto",
        marginRight: "auto",
    },
    retryButton: {
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        padding: "10px 24px",
        fontSize: 14,
        fontWeight: 600,
        color: "#ffffff",
        border: "none",
        borderRadius: 99,
        cursor: "pointer",
        transition: "opacity 0.2s ease",
    },

    // Country warning
    warningBanner: {
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 12,
        padding: "12px 20px",
        marginBottom: 24,
        background: "rgba(251, 191, 36, 0.08)",
        border: "1px solid rgba(251, 191, 36, 0.15)",
        borderRadius: 10,
        fontSize: 13,
        color: "rgba(251, 191, 36, 0.9)",
        flexWrap: "wrap" as const,
    },
    inlineRetry: {
        background: "none",
        border: "none",
        fontWeight: 600,
        fontSize: 13,
        cursor: "pointer",
        padding: 0,
    },

    // Search + Sort
    searchSortBar: {
        display: "flex",
        gap: 12,
        marginBottom: 32,
        flexWrap: "wrap" as const,
    },
    searchWrapper: {
        flex: 1,
        minWidth: 200,
        position: "relative" as const,
    },
    searchIcon: {
        position: "absolute" as const,
        left: 14,
        top: "50%",
        transform: "translateY(-50%)",
        fontSize: 14,
        pointerEvents: "none" as const,
    },
    searchInput: {
        width: "100%",
        padding: "12px 36px 12px 40px",
        fontSize: 14,
        color: "#ffffff",
        background: "rgba(255, 255, 255, 0.04)",
        border: "1px solid rgba(255, 255, 255, 0.1)",
        borderRadius: 10,
        outline: "none",
        fontFamily: "inherit",
        boxSizing: "border-box" as const,
        transition: "border-color 0.2s ease",
    },
    clearSearch: {
        position: "absolute" as const,
        right: 12,
        top: "50%",
        transform: "translateY(-50%)",
        background: "none",
        border: "none",
        color: "rgba(255, 255, 255, 0.4)",
        cursor: "pointer",
        fontSize: 14,
        padding: 4,
    },
    sortWrapper: {
        flexShrink: 0,
    },
    sortSelect: {
        padding: "12px 16px",
        fontSize: 14,
        color: "#ffffff",
        background: "rgba(255, 255, 255, 0.04)",
        border: "1px solid rgba(255, 255, 255, 0.1)",
        borderRadius: 10,
        outline: "none",
        cursor: "pointer",
        fontFamily: "inherit",
        appearance: "auto" as const,
    },
}

// ─── Responsive Styles (injected once) ───────────────────────────────────────

if (typeof document !== "undefined") {
    const existingResponsive = document.getElementById("skillpath-responsive")
    if (!existingResponsive) {
        const styleEl = document.createElement("style")
        styleEl.id = "skillpath-responsive"
        styleEl.textContent = `
            @media (max-width: 1024px) {
                [data-skillpath-grid] {
                    grid-template-columns: repeat(2, 1fr) !important;
                }
            }
            @media (max-width: 640px) {
                [data-skillpath-grid] {
                    grid-template-columns: 1fr !important;
                }
            }
        `
        document.head.appendChild(styleEl)
    }
}
