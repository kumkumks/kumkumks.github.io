import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowRight } from '@fortawesome/free-solid-svg-icons'
import { motion } from 'motion/react'

const Header = () => {
    return (
        <motion.header className='w-full'
            initial='hidden' animate='visible'
        >
            <div className='mx-auto flex min-h-[50vh] flex-col justify-center bg-radial from-[#4f0164] to-[#6a0cf7] px-5 py-30 sm:px-8 sm:py-8 md:px-15 lg:px-10 sm:min-h-[80vh]'>
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className='mb-2 sm:mb-3 md:mb-4 lg:mb-5'>
                    <h3 className='text-4xl font-italianno text-white/85 sm:text-5xl md:text-5xl lg:text-6xl'>Kumkum Sharma</h3>
                </motion.div>

                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }} className='mt-2 sm:mt-3 md:mt-4 lg:mt-5'>
                    <h1 className='text-4xl font-semibold italic leading-none tracking-tight text-amber-100 sm:text-5xl md:text-6xl lg:text-7xl'>FRONTEND DEVELOPER</h1>
                </motion.div>

                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.4 }}>
                    <p className='max-w-2xl text-base leading-relaxed text-gray-200 sm:text-lg md:text-xl lg:text-2xl'>Building interfaces that look good and work even better.</p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.55 }}
                    className='mt-6 sm:mt-8 md:mt-10'
                >
                    <a
                        href='https://kumkumks.github.io/case-study/'
                        target='_blank'
                        rel='noreferrer'
                        className='group inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/25 bg-amber-100 px-5 py-2.5 text-xs font-semibold tracking-wide text-[#4f0164] shadow-[0_8px_24px_-12px_rgba(0,0,0,0.45)] transition duration-300 hover:-translate-y-0.5 hover:bg-white hover:shadow-[0_12px_28px_-12px_rgba(0,0,0,0.5)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-100 sm:w-auto sm:px-6 sm:py-3 sm:text-sm'
                        aria-label='View case studies'
                    >
                        <span>View Case Studies</span>
                        <FontAwesomeIcon
                            icon={faArrowRight}
                            className='h-3 w-3 transition-transform duration-300 group-hover:translate-x-1 sm:h-3.5 sm:w-3.5'
                        />
                    </a>
                </motion.div>
            </div>
        </motion.header>
    )
}

export default Header
