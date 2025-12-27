import { useState, useEffect, useRef } from "react";
import { Layout } from "@/components/layout/Layout";
import { FileText, Link as LinkIcon, Search, Plus, ArrowUp, Github, BookOpen, Code, GraduationCap, Briefcase, Bookmark } from "lucide-react";
import { motion, AnimatePresence, AnimatePresenceProps } from "framer-motion";

// Custom AnimatePresence with required props
const CustomAnimatePresence: React.FC<AnimatePresenceProps & { children: React.ReactNode }> = ({ children, ...props }) => (
    <AnimatePresence {...props}>
        {children}
    </AnimatePresence>
);

/* ---------------- TOP CARDS ---------------- */

// Resource type icons mapping
const resourceIcons = {
    github: <Github className="h-4 w-4" />,
    dsa: <Code className="h-4 w-4" />,
    system: <BookOpen className="h-4 w-4" />,
    roadmaps: <Bookmark className="h-4 w-4" />,
    projects: <GraduationCap className="h-4 w-4" />,
    resume: <Briefcase className="h-4 w-4" />,
};

const resources = [
    {
        id: "github",
        title: "GitHub Repositories",
        category: "Code",
        icon: Github,
        color: "from-purple-500 to-pink-500",
        description: "Explore open-source projects and code examples",
    },
    {
        id: "dsa",
        title: "DSA Sheets",
        category: "Practice",
        icon: Code,
        color: "from-blue-500 to-cyan-400",
        description: "Master data structures and algorithms",
    },
    {
        id: "system",
        title: "System Design",
        category: "Architecture",
        icon: BookOpen,
        color: "from-amber-500 to-yellow-400",
        description: "Learn to design scalable systems",
    },
    {
        id: "roadmaps",
        title: "Roadmaps",
        category: "Guides",
        icon: Bookmark,
        color: "from-emerald-500 to-teal-400",
        description: "Structured learning paths",
    },
    {
        id: "projects",
        title: "Project Resources",
        category: "Build",
        icon: GraduationCap,
        color: "from-rose-500 to-pink-400",
        description: "Resources for your next project",
    },
    {
        id: "resume",
        title: "Resume Tips",
        category: "Career",
        icon: Briefcase,
        color: "from-indigo-500 to-blue-400",
        description: "Land your dream job",
    },
];

const categories = ["All", "Code", "Practice", "Architecture", "Guides", "Build", "Career"];

const Resources = () => {
    const [activeCategory, setActiveCategory] = useState<string | null>(null);
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [searchQuery, setSearchQuery] = useState("");
    const [isMounted, setIsMounted] = useState(false);
    const [showScroll, setShowScroll] = useState(false);
    const searchRef = useRef<HTMLInputElement>(null);
    const sectionRefs = useRef<{[key: string]: HTMLDivElement | null}>({});
    useEffect(() => {
        setIsMounted(true);
    }, []);

    useEffect(() => {
        if (!activeCategory) return;

        const timeout = setTimeout(() => {
            const section = document.getElementById(`section-${activeCategory}`);
            if (!section) return;

            const yOffset = -120; // adjust this (header height / spacing)
            const y =
                section.getBoundingClientRect().top + window.pageYOffset + yOffset;

            window.scrollTo({
                top: y,
                behavior: "smooth",
            });
        }, 250); // slightly slower & smoother

        return () => clearTimeout(timeout);
    }, [activeCategory]);


    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

    const filteredResources = resources.filter(resource => {
        const matchesSearch = resource.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            resource.description.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesCategory = selectedCategory === "All" || resource.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    // Handle card click with smooth scroll
    const handleCardClick = (id: string) => {
        setActiveCategory(prev => (prev === id ? null : id));
    };

    return (
        <Layout>
            <section className="py-16 md:py-24 relative">
                <div className="absolute inset-0 bg-gradient-to-br from-background/50 to-background -z-10" />
                <div className="absolute inset-0 bg-grid-pattern opacity-5 -z-20" />
                <div className="container mx-auto px-4 max-w-6xl">

                    <motion.div
                        className="text-center mb-12 relative z-10"
                        initial={{ opacity: 0, y: 20 }}
                        animate={isMounted ? { opacity: 1, y: 0 } : { opacity: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <motion.div
                            className="inline-block mb-6 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium"
                            initial={{ opacity: 0, y: 10 }}
                            animate={isMounted ? { opacity: 1, y: 0 } : { opacity: 0 }}
                            transition={{ delay: 0.2, duration: 0.5 }}
                        >
                            🚀 1,00+ Resources Available
                        </motion.div>
                        <motion.h1
                            className="text-4xl md:text-6xl font-bold font-mono mb-6 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent"
                            initial={{ opacity: 0, y: 10 }}
                            animate={isMounted ? { opacity: 1, y: 0 } : { opacity: 0 }}
                            transition={{ delay: 0.1, duration: 0.5 }}
                        >
                            Learning <span className="bg-gradient-to-r from-primary to-purple-500 bg-clip-text text-transparent">Resources</span>
                        </motion.h1>
                        <motion.p
                            className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8"
                            initial={{ opacity: 0, y: 10 }}
                            animate={isMounted ? { opacity: 1, y: 0 } : { opacity: 0 }}
                            transition={{ delay: 0.2, duration: 0.5 }}
                        >
                            Carefully curated resources to learn, practice, and build confidently.
                        </motion.p>

                        {/* Search Bar */}
                        <motion.div
                            className="relative max-w-2xl mx-auto mb-12"
                            initial={{ opacity: 0, y: 20 }}
                            animate={isMounted ? { opacity: 1, y: 0 } : { opacity: 0 }}
                            transition={{ delay: 0.3, duration: 0.5 }}
                        >
                            <div className="relative">
                                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                                <input
                                    ref={searchRef}
                                    type="text"
                                    placeholder="Search resources..."
                                    className="w-full pl-12 pr-6 py-4 bg-background/80 backdrop-blur-sm border border-border rounded-xl focus:ring-2 focus:ring-primary/50 focus:outline-none transition-all duration-200 text-foreground"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                />
                                {searchQuery && (
                                    <button
                                        onClick={() => setSearchQuery("")}
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                                    >
                                        ✕
                                    </button>
                                )}
                            </div>
                        </motion.div>

                        {/* Category Chips */}
                        <motion.div
                            className="flex flex-wrap justify-center gap-3 mb-12"
                            initial={{ opacity: 0, y: 10 }}
                            animate={isMounted ? { opacity: 1, y: 0 } : { opacity: 0 }}
                            transition={{ delay: 0.4, duration: 0.5 }}
                        >
                            {categories.map((category) => (
                                <motion.button
                                    key={category}
                                    onClick={() => setSelectedCategory(category)}
                                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                                        selectedCategory === category
                                            ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/20'
                                            : 'bg-muted/50 hover:bg-muted text-foreground/80 hover:text-foreground'
                                    }`}
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    {category}
                                </motion.button>
                            ))}
                        </motion.div>
                    </motion.div>

                    {/* Cards */}
                    <motion.div
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20"
                        initial="hidden"
                        animate={isMounted ? "show" : "hidden"}
                        variants={{
                            hidden: { opacity: 0 },
                            show: {
                                opacity: 1,
                                transition: {
                                    staggerChildren: 0.08,
                                    delayChildren: 0.2
                                }
                            }
                        }}
                    >
                        {filteredResources.map((r) => (
                            <motion.div
                                key={r.id}
                                onClick={() => handleCardClick(r.id)}
                                className={`relative group rounded-2xl overflow-hidden bg-gradient-to-br ${r.color} p-0.5 shadow-xl hover:shadow-2xl transition-all duration-300 cursor-pointer ${
                                    activeCategory === r.id ? 'ring-2 ring-primary ring-offset-2' : ''
                                }`}
                                variants={{
                                    hidden: { opacity: 0, y: 20 },
                                    show: {
                                        opacity: 1,
                                        y: 0,
                                        transition: {
                                            type: "spring",
                                            stiffness: 300,
                                            damping: 24,
                                            duration: 0.5
                                        }
                                    },
                                    hover: {
                                        y: -5,
                                        transition: {
                                            duration: 0.3,
                                            ease: "easeOut"
                                        }
                                    }
                                }}
                                whileHover="hover"
                                whileTap={{ scale: 0.98 }}
                                layout
                            >
                                <div className="relative z-10 bg-background/95 backdrop-blur-sm rounded-xl p-6 h-full flex flex-col">
                                    <div className="flex items-start justify-between mb-4">
                                        <motion.div
                                            className={`p-3 rounded-xl bg-gradient-to-br ${r.color} bg-opacity-10`}
                                            whileHover={{
                                                rotate: [0, -5, 5, -5, 0],
                                                transition: { duration: 0.6 }
                                            }}
                                        >
                                            <r.icon className="h-6 w-6" />
                                        </motion.div>
                                        <div className="flex items-center gap-1 text-xs font-medium px-3 py-1 rounded-full bg-muted text-muted-foreground">
                                            {resourceIcons[r.id as keyof typeof resourceIcons]}
                                            <span>{r.category}</span>
                                        </div>
                                    </div>
                                    <h3 className="text-xl font-bold mb-2 font-sans">{r.title}</h3>
                                    <p className="text-muted-foreground text-sm mb-4 flex-1">{r.description}</p>
                                    <div className="flex items-center justify-between mt-auto pt-4 border-t border-border/50">

                                        <motion.div
                                            className="text-sm font-medium text-white transition-colors flex items-center gap-1"
                                            whileHover={{ x: 2 }}
                                        >
                                            {activeCategory === r.id ? 'Hide' : 'View'} Details <span>→</span>
                                        </motion.div>

                                    </div>
                                </div>
                                <div className="absolute inset-0 bg-gradient-to-t from-foreground/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                            </motion.div>
                        ))}

                        {filteredResources.length === 0 && (
                            <div className="col-span-full text-center py-12">
                                <div className="text-muted-foreground mb-4">No resources found</div>
                                <button
                                    onClick={() => {
                                        setSearchQuery('');
                                        setSelectedCategory('All');
                                        searchRef.current?.focus();
                                    }}
                                    className="text-primary hover:underline"
                                >
                                    Clear filters
                                </button>
                            </div>
                        )}
                    </motion.div>

                    {/* Content */}
                    <CustomAnimatePresence mode="wait">
                        {activeCategory && (
                            <div id={`section-${activeCategory}`} className="mt-16">
                                <motion.div
                                    key={activeCategory}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -20 }}
                                    transition={{ duration: 0.3, ease: "easeInOut" }}
                                >
                                    {activeCategory === "github" && <GitHubSection />}
                                    {activeCategory === "dsa" && <DSASection />}
                                    {activeCategory === "system" && <SystemDesignSection />}
                                    {activeCategory === "roadmaps" && <RoadmapsSection />}
                                    {activeCategory === "projects" && <ProjectsSection />}
                                    {activeCategory === "resume" && <ResumeTips />}
                                </motion.div>
                            </div>
                        )}
                    </CustomAnimatePresence>


                </div>
            </section>
        </Layout>
    );
};

/* ---------------- SECTIONS ---------------- */

const GitHubSection = () => (
    <Section title="GitHub Repositories (Learning + Projects)">
        <Item title="Project-Based Learning" desc="Learn by building real projects." url="https://github.com/practical-tutorials/project-based-learning" />
        <Item title="App Ideas & Resources" desc="Huge list of app ideas." url="https://github.com/The-Cool-Coders/Project-Ideas-And-Resources" />
        <Item title="Real-World Software Ideas" desc="Scalable project ideas." url="https://github.com/Gear61/Software-Project-Ideas" />
        <Item title="Awesome Roadmaps" desc="Curated dev roadmaps." url="https://github.com/liuchong/awesome-roadmaps" />
        <Item title="Developer Roadmap" desc="Visual role-based paths." url="https://github.com/kamranahmedse/developer-roadmap" />
        <Item title="Awesome CS Books" desc="Best CS books list." url="https://github.com/ossu/computer-science" />
        <Item title="Project Ideas Topic" desc="GitHub tagged project ideas." url="https://github.com/topics/project-ideas" />
        <Item title="Software Dev Projects" desc="Complete app repos." url="https://github.com/topics/software-development-projects" />
        <Item title="Final Year Projects" desc="Capstone-style projects." url="https://github.com/topics/final-year-project" />
        <Item title="SE2018 Projects" desc="Concrete SE workflows." url="https://github.com/testep/SE2018" />
    </Section>
);

const DSASection = () => (
    <Section title="DSA Sheets">
        <Item title="Striver SDE Sheet" desc="Interview-focused classic sheet." url="https://takeuforward.org/interviews/strivers-sde-sheet-top-coding-interview-problems/" />
        <Item title="Striver A2Z Sheet" desc="Beginner to advanced DSA." url="https://takeuforward.org/strivers-a2z-dsa-course/strivers-a2z-dsa-course-sheet-2/" />
        <Item title="Love Babbar 450" desc="450 must-do questions." url="https://450dsa.vercel.app/" />
        <Item title="NeetCode 150" desc="Core DSA patterns." url="https://neetcode.io/practice" />
        <Item title="Grind 75" desc="75 interview problems." url="https://www.techinterviewhandbook.org/grind75" />
        <Item title="Blind 75" desc="FAANG-focused list." url="https://leetcode.com/discuss/general-discussion/460599/blind-75-leetcode-questions" />
        <Item title="GFG Must Do" desc="Company-wise questions." url="https://www.geeksforgeeks.org/must-do-coding-questions-for-companies-like-amazon-microsoft-adobe/" />
        <Item title="InterviewBit Path" desc="Structured DSA journey." url="https://www.interviewbit.com/practice/" />
        <Item title="LeetCode Top Questions" desc="Official LC interview list." url="https://leetcode.com/problem-list/top-interview-questions/" />
        <Item title="Tech Interview Handbook" desc="Patterns + prep guides." url="https://www.techinterviewhandbook.org" />
    </Section>
);

const SystemDesignSection = () => (
    <Section title="System Design">
        <Item title="System Design Primer" desc="Most famous free SD repo." url="https://github.com/donnemartin/system-design-primer" />
        <Item title="Awesome System Design" desc="Curated SD resources." url="https://github.com/ashishps1/awesome-system-design-resources" />
        <Item title="InterviewReady SD" desc="Interview-focused SD." url="https://github.com/InterviewReady/system-design-resources" />
        <Item title="GFG SD Roadmap" desc="Beginner to advanced." url="https://www.geeksforgeeks.org/system-design/complete-roadmap-to-learn-system-design/" />
        <Item title="ByteByteGo" desc="Visual architecture learning." url="https://bytebytego.com" />
        <Item title="Alex Xu – Vol 1" desc="SD interview book." url="https://www.amazon.in/dp/1736049119" />
        <Item title="Alex Xu – Vol 2" desc="Advanced SD interviews." url="https://www.amazon.in/dp/1736049143" />
        <Item title="DDIA" desc="Distributed systems deep dive." url="https://dataintensive.net" />
        <Item title="DEV SD Roadmap" desc="Beginner SD path." url="https://dev.to/avinash201199/complete-roadmap-to-learn-system-design-for-beginners-58d0" />
        <Item title="Reddit SD Threads" desc="Community learning." url="https://www.reddit.com/r/systemdesign/" />
    </Section>
);

const RoadmapsSection = () => (
    <Section title="Roadmaps">
        <Item title="roadmap.sh" desc="Frontend, backend, DevOps." url="https://roadmap.sh" />
        <Item title="Computer Science Roadmap" desc="CS fundamentals path." url="https://roadmap.sh/computer-science" />
        <Item title="Frontend Roadmap" desc="HTML to advanced UI." url="https://roadmap.sh/frontend" />
        <Item title="Backend Roadmap" desc="Server-side mastery." url="https://roadmap.sh/backend" />
        <Item title="Java Roadmap" desc="Java developer path." url="https://roadmap.sh/java" />
        <Item title="C++ Roadmap" desc="Modern C++ learning." url="https://roadmap.sh/cpp" />
        <Item title="ASP.NET Roadmap" desc=".NET Core learning." url="https://roadmap.sh/aspnet-core" />
        <Item title="Rust Web Roadmap" desc="Rust backend path." url="https://roadmap.sh/rust" />
        <Item title="Software Architect" desc="Architecture roles." url="https://roadmap.sh/software-architect" />
        <Item title="Security / Hacker" desc="Security roadmap." url="https://roadmap.sh/cyber-security" />
    </Section>
);

const ProjectsSection = () => (
    <Section title="Project Ideas & Resources">
        <Item title="Codecademy Projects" desc="Beginner coding projects." url="https://www.codecademy.com/resources/blog/coding-projects" />
        <Item title="GFG Project Ideas" desc="Top beginner projects." url="https://www.geeksforgeeks.org/top-10-coding-projects-for-beginners/" />
        <Item title="Python Project Ideas" desc="60+ Python ideas." url="https://www.dataquest.io/blog/python-projects-for-beginners/" />
        <Item title="LC Hard Way Projects" desc="Deep beginner projects." url="https://leetcode.com/discuss/general-discussion/458695/dynamic-programming-patterns" />
        <Item title="GitHub Project Ideas" desc="Topic-based ideas." url="https://github.com/topics/project-ideas" />
        <Item title="Software Project Ideas" desc="Large-scale ideas." url="https://github.com/Gear61/Software-Project-Ideas" />
        <Item title="Project-Based Learning" desc="Learn by building." url="https://github.com/practical-tutorials/project-based-learning" />
        <Item title="SE Projects" desc="Engineering-level builds." url="https://github.com/topics/software-engineering-project" />
        <Item title="Software Dev Projects" desc="Complete apps." url="https://github.com/topics/software-development-projects" />
        <Item title="Final Year Projects" desc="Capstone-level ideas." url="https://github.com/topics/final-year-project" />
    </Section>
);

const ResumeTips = () => (
    <Section title="Resume Tips">
        <Item title="Tech Interview Handbook" desc="FAANG-style resume advice." url="https://www.techinterviewhandbook.org/resume" />
        <Item title="Coursera Resume Guide" desc="SE resume basics." url="https://www.coursera.org/articles/software-engineer-resume" />
        <Item title="Pluralsight Resume Blog" desc="Writing great resumes." url="https://www.pluralsight.com/blog/career/software-developer-resume" />
        <Item title="GFG Resume Guide" desc="Templates + tips." url="https://www.geeksforgeeks.org/software-developer-resume/" />
        <Item title="Foundit India" desc="India-focused fresher resumes." url="https://www.foundit.in/career-advice/software-engineer-resume" />
        <Item title="Enhancv Examples" desc="Entry-level resumes." url="https://enhancv.com/resume-examples/software-engineer" />
        <Item title="Resumeworded" desc="AI resume feedback." url="https://resumeworded.com" />
        <Item title="BeamJobs" desc="Resume samples + guide." url="https://www.beamjobs.com/resumes/software-engineer-resume-examples" />
        <Item title="Stack Overflow Blog" desc="Dev resume advice." url="https://stackoverflow.blog/careers/" />
        <Item title="Reddit Resume Threads" desc="Community feedback." url="https://www.reddit.com/r/cscareerquestions/" />
    </Section>
);


/* ---------------- UI ---------------- */

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="mb-16"
    >
        <div className="flex items-center mb-8 group">
            <motion.div
                className="h-1 w-8 bg-gradient-to-r from-primary to-purple-500 mr-4 rounded-full"
                initial={{ width: 32 }}
                whileHover={{ width: 64 }}
                transition={{ duration: 0.3 }}
            />
            <motion.h2
                className="text-3xl md:text-4xl font-bold font-sans bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text text-transparent"
                initial={{ x: 0 }}
                whileHover={{ x: 5 }}
                transition={{ type: 'spring', stiffness: 300 }}
            >
                {title}
            </motion.h2>
        </div>
        <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
            initial="hidden"
            animate="show"
            variants={{
                hidden: { opacity: 0 },
                show: {
                    opacity: 1,
                    transition: {
                        staggerChildren: 0.05,
                        delayChildren: 0.1,
                        when: "beforeChildren"
                    }
                }
            }}
        >
            {children}
        </motion.div>
    </motion.div>
);

const Item = ({ title, desc, url }: { title: string; desc: string; url: string }) => {
    const domain = url.replace(/^https?:\/\//, '').split('/')[0];
    const isExternal = !url.includes('codehub.com');

    // Get favicon from website
    const faviconUrl = `https://www.google.com/s2/favicons?domain=${domain}&sz=32`;

    return (
        <motion.a
            href={url || "https://google.com"}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative bg-background/80 backdrop-blur-sm border border-border rounded-xl p-5 block overflow-hidden hover:shadow-lg transition-all duration-300"
            whileHover={{
                y: -3,
                boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)',
            }}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{
                opacity: 1,
                y: 0,
                transition: {
                    type: "spring",
                    stiffness: 100,
                    damping: 20
                }
            }}
            viewport={{ once: true, margin: "-50px" }}
        >
            <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="relative z-10">
                <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                        <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-2">
                            {title}
                        </h3>
                    </div>
                    <motion.span
                        className="text-muted-foreground group-hover:text-primary transition-colors flex-shrink-0 ml-2"
                        initial={{ x: 0 }}
                        whileHover={{ x: 3 }}
                    >
                        <span className="sr-only">Open</span>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M10 6H6V18H18V14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                            <path d="M14 4L20 4L20 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                            <path d="M21 3L11 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                    </motion.span>
                </div>
                <p className="text-sm text-muted-foreground group-hover:text-foreground/90 transition-colors line-clamp-2 mb-3">
                    {desc}
                </p>
                <div className="mt-4 flex items-center justify-between pt-3 border-t border-border/50">
                    <div className="flex items-center gap-2">
                        {isExternal && (
                            <img
                                src={faviconUrl}
                                alt=""
                                className="w-4 h-4 rounded-sm"
                                onError={(e) => {
                                    (e.target as HTMLImageElement).style.display = 'none';
                                }}
                            />
                        )}
                        <span className="text-xs text-muted-foreground truncate max-w-[120px]">
                            {domain}
                        </span>
                    </div>

                </div>
            </div>
        </motion.a>
    );
};

export default Resources;
