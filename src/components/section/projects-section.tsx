import BlurFade from "@/components/magicui/blur-fade";
import { ProjectCard } from "@/components/project-card";
import { DATA } from "@/data/resume";

const BLUR_FADE_DELAY = 0.04;

export default function ProjectsSection() {
    return (
        <section id="projects">
            <div className="flex min-h-0 flex-col gap-y-8">
                <div className="flex flex-col gap-y-4 items-center justify-center">
                    <div className="flex items-center w-full">
                        <div
                            className="flex-1 h-px bg-linear-to-r from-transparent from-5% via-border via-95% to-transparent"

                        />
                        <div className="border bg-primary z-10 rounded-xl px-4 py-1">
                            <span className="text-background text-sm font-medium">My Projects</span>
                        </div>
                        <div
                            className="flex-1 h-px bg-linear-to-l from-transparent from-5% via-border via-95% to-transparent"

                        />
                    </div>
                    <div className="flex flex-col gap-y-3 items-center justify-center">
                        <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Check out my latest work</h2>
                        <p className="text-muted-foreground md:text-lg/relaxed lg:text-base/relaxed xl:text-lg/relaxed text-balance text-center">
                            Projects I&apos;ve delivered for clients, plus the products
                            I&apos;ve helped build as part of an engineering team.
                        </p>
                    </div>
                </div>

                <div className="flex flex-col gap-y-4">
                    <div className="flex flex-col gap-y-1 max-w-[800px] mx-auto w-full">
                        <h3 className="text-lg font-bold">Client Work</h3>
                        <p className="text-sm text-muted-foreground text-pretty">
                            Freelance projects delivered end to end.
                        </p>
                    </div>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 max-w-[800px] mx-auto auto-rows-fr">
                        {DATA.clientWork.map((project, id) => (
                            <BlurFade
                                key={project.title}
                                delay={BLUR_FADE_DELAY * 12 + id * 0.05}
                                className="h-full"
                            >
                                <ProjectCard
                                    href={project.href}
                                    title={project.title}
                                    description={project.description}
                                    dates={project.dates}
                                    tags={project.technologies}
                                    image={project.image}
                                    video={project.video}
                                />
                            </BlurFade>
                        ))}
                    </div>
                </div>

                <div className="flex flex-col gap-y-4">
                    <div className="flex flex-col gap-y-1 max-w-[800px] mx-auto w-full">
                        <h3 className="text-lg font-bold">Personal Projects</h3>
                        <p className="text-sm text-muted-foreground text-pretty">
                            Products I build and run myself.
                        </p>
                    </div>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 max-w-[800px] mx-auto auto-rows-fr">
                        {DATA.personalWork.map((project, id) => (
                            <BlurFade
                                key={project.title}
                                delay={BLUR_FADE_DELAY * 13 + id * 0.05}
                                className="h-full"
                            >
                                <ProjectCard
                                    href={project.href}
                                    title={project.title}
                                    description={project.description}
                                    dates={project.dates}
                                    tags={project.technologies}
                                    image={project.image}
                                    video={project.video}
                                />
                            </BlurFade>
                        ))}
                    </div>
                </div>

                <div className="flex flex-col gap-y-4">
                    <div className="flex flex-col gap-y-1 max-w-[800px] mx-auto w-full">
                        <h3 className="text-lg font-bold">Professional Experience</h3>
                        <p className="text-sm text-muted-foreground text-pretty">
                            Employer products I contributed to as part of an engineering
                            team — described as my contributions, not as my products.
                        </p>
                    </div>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 max-w-[800px] mx-auto auto-rows-fr">
                        {DATA.professionalExperience.map((project, id) => (
                            <BlurFade
                                key={project.title}
                                delay={BLUR_FADE_DELAY * 14 + id * 0.05}
                                className="h-full"
                            >
                                <ProjectCard
                                    href={project.href}
                                    title={project.title}
                                    description={project.description}
                                    dates={project.dates}
                                    tags={project.technologies}
                                    image={project.image}
                                    video={project.video}
                                />
                            </BlurFade>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
