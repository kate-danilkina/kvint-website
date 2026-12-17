import Image from 'next/image'

interface Client {
  name: string
  logo: string
  width: number
  height: number
  sizeClass: string
}

// Original brand logos shown in calm grayscale, revealing full brand colour on hover
const clients: Client[] = [
  { name: 'Сбер.Образование', logo: '/logos/clients/sber-education.svg', width: 262, height: 26, sizeClass: 'h-[24px]' },
  { name: 'Альфа-Банк', logo: '/logos/clients/alfa.svg', width: 729, height: 146, sizeClass: 'h-8' },
  { name: 'Аудиошкола DJ Грува', logo: '/logos/clients/audioschool.svg', width: 304, height: 80, sizeClass: 'h-9' },
  { name: 'Кадры Онлайн', logo: '/logos/clients/kadry-online.png', width: 1005, height: 407, sizeClass: 'h-10' },
  { name: 'Стильное небо', logo: '/logos/clients/stylesky.svg', width: 113, height: 38, sizeClass: 'h-9' },
  { name: 'Сантехника Онлайн', logo: '/logos/clients/santehnika-online.png', width: 187, height: 104, sizeClass: 'h-11' },
  { name: 'Буше', logo: '/logos/clients/bushe.svg', width: 246, height: 101, sizeClass: 'h-8' },
  { name: 'Тёплого хлеба', logo: '/logos/clients/teplogo-hleba.svg', width: 311, height: 107, sizeClass: 'h-11' },
  { name: 'БалтФлот', logo: '/logos/clients/baltflot.svg', width: 307, height: 72, sizeClass: 'h-10' },
  { name: 'Эконад', logo: '/logos/clients/econad.svg', width: 108, height: 56, sizeClass: 'h-10' },
  { name: 'Hello World School', logo: '/logos/clients/hello-world-school.svg', width: 441, height: 128, sizeClass: 'h-9' },
  { name: 'Sup.me', logo: '/logos/clients/supme.png', width: 662, height: 393, sizeClass: 'h-9' },
  { name: 'Зелёнка', logo: '/logos/clients/zelenka.png', width: 1019, height: 1607, sizeClass: 'h-14' },
]

function MarqueeItems({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul className="flex items-center gap-14 pr-14" aria-hidden={hidden || undefined}>
      {clients.map((c) => (
        <li key={c.name} className="flex items-center h-14 flex-shrink-0">
          <Image
            src={c.logo}
            alt={hidden ? '' : `Логотип ${c.name}`}
            width={c.width}
            height={c.height}
            unoptimized
            className={`${c.sizeClass} w-auto max-w-[250px] object-contain grayscale opacity-70 transition-all duration-300 hover:grayscale-0 hover:opacity-100`}
          />
        </li>
      ))}
    </ul>
  )
}

export default function ClientsMarquee() {
  return (
    <div className="pt-5 pb-5 overflow-hidden" role="region" aria-labelledby="clients-label">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-3">
        <h2 id="clients-label" className="font-mono text-xs uppercase tracking-wider text-muted">
          Опыт команды и клиентов агентства
        </h2>
      </div>
      {/* Track doubled for a seamless loop; the copy is hidden from screen readers */}
      <div className="marquee-track flex w-max">
        <MarqueeItems />
        <MarqueeItems hidden />
      </div>
    </div>
  )
}
