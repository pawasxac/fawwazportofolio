import { useState, useCallback } from 'react'

import IntroCurtain from './components/IntroCurtain'
import Navbar       from './components/Navbar'
import Hero         from './components/Hero'
import Principals   from './components/Principals'
import Projects     from './components/Projects'
import Experience   from './components/Experience'
import About        from './components/About'
import Contact      from './components/Contact'
import Footer       from './components/Footer'
import ProjectModal from './components/ProjectModal'

export default function App() {
    const [introReady, setIntroReady] = useState(false)
    const [activeProject, setActiveProject] = useState(null)

    const handleIntroReady = useCallback(() => {
        setIntroReady(true)
    }, [])

    const openModal = useCallback((project) => {
        setActiveProject(project)
    }, [])

    const closeModal = useCallback(() => {
        setActiveProject(null)
    }, [])

    return (
        <>
            <IntroCurtain onReady={handleIntroReady} />

            <header>
                <Navbar />
            </header>

            <main>
                <Hero ready={introReady} />
                <Principals />
                <Projects onOpenModal={openModal} />
                <Experience />
                <About />
                <Contact />
            </main>

            <Footer />

            <ProjectModal
                project={activeProject}
                isOpen={activeProject !== null}
                onClose={closeModal}
            />
        </>
    )
}
