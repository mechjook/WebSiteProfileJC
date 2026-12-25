import { motion } from 'framer-motion'
import SectionWrapper from './SectionWrapper'
import SectionTitle from './SectionTitle'
import { GAMES } from '../data/content'

export default function Games() {
  return (
    <SectionWrapper id="games">
      <SectionTitle
        title="Desarrollo de Videojuegos"
        subtitle="Proyectos independientes de software: diseño de sistemas, arquitectura y producto"
      />

      <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        {GAMES.map((game, i) => (
          <motion.div
            key={game.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="card-base p-5 sm:p-6 flex flex-col"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
              <h3 className="text-lg font-semibold text-white">{game.title}</h3>
              <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-accent-400/10 text-accent-400 border border-accent-400/20">
                {game.status}
              </span>
            </div>
            <p className="text-accent-400 text-sm font-medium mb-3">{game.genre}</p>
            <p className="text-gray-400 text-sm leading-relaxed mb-4 flex-1">{game.description}</p>
            <div className="flex flex-wrap gap-2">
              {game.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 text-xs font-medium text-accent-400/80 bg-accent-400/5 border border-accent-400/10 rounded-md"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  )
}
