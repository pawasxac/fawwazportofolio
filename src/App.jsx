import { useState, useCallback } from 'react'
import { projects } from './data/projects'

import IntroCurtain from './components/IntroCurtain'
import Navbar       from './components/Navbar'
import Hero         from './components/Hero'
import About        from './components/About'
import Focus        from './components/Focus'
import Skills       from './components/Skills'
import Projects     from './components/Projects'
import Contact      from './components/Contact'
import Footer       from './components/Footer'
import ProjectModal from './components/ProjectModal'

export default function App() {
    const [introReady, setIntroReady] = useState(false)
    const [modalIndex, setModalIndex] = useState(null)

    const handleIntroReady = useCallback(() => {
        setIntroReady(true)
    }, [])

    const openModal = useCallback((index) => {
        setModalIndex(index)
    }, [])

    const closeModal = useCallback(() => {
        setModalIndex(null)
    }, [])

    const activeProject = modalIndex !== null ? projects[modalIndex] : null

    return (
        <>
            <IntroCurtain onReady={handleIntroReady} />

            <header>
                <Navbar />
            </header>

            <main>
                <Hero ready={introReady} />
                <About />
                <Focus />
                <Skills />
                <Projects onOpenModal={openModal} />
                <Contact />
            </main>

            <Footer />

            <ProjectModal
                project={activeProject}
                isOpen={modalIndex !== null}
                onClose={closeModal}
            />
        </>
    )
}
