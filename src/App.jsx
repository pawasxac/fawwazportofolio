import { useState, useCallback } from 'react'
import { projects } from './data/projects'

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
    const [modalIndex, setModalIndex] = useState(null)

    const openModal = useCallback((index) => {
        setModalIndex(index)
    }, [])

    const closeModal = useCallback(() => {
        setModalIndex(null)
    }, [])

    const activeProject = modalIndex !== null ? projects[modalIndex] : null

    return (
        <>
            <header>
                <Navbar />
            </header>

            <main>
                {/* 01. Perkenalan / Hero */}
                <Hero />

                {/* 02. Diri saya siapa / About */}
                <About />

                {/* 03. Bidang fokus yang ditekuni / Focus */}
                <Focus />

                {/* 04. Tools & Teknologi / Skills */}
                <Skills />

                {/* 05. Project & Dokumentasi yang sudah dikerjakan / Projects */}
                <Projects onOpenModal={openModal} />

                {/* 06. Kontak / Contact */}
                <Contact />
            </main>

            <Footer />

            {/* Modal Detail Ringkasan */}
            <ProjectModal
                project={activeProject}
                isOpen={modalIndex !== null}
                onClose={closeModal}
            />
        </>
    )
}
