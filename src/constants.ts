import { Member, Event } from './types';

export const MEMBERS: Member[] = [
  {
    id: '1',
    name: 'Christian de Jesus Henrique',
    role: 'SECRETÁRIO',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAwhBgNhYSMFSMZ5bQI4TF9TcAFlD-hFMtba06ZaMCAvJnODNkZ791b9BSycKXBQ56LPvIv35pBcEL_K9u4XTzqtZng8kIuprcjNPIe0z5omzNzN1ud2Y253IL15hemggQHg3HGtkZAZ2vMll0o-a5esk24rWhQ4xBL9VjwlDeuYNrLBzDzJYquseikOa91JRNcz9ye4CK5Ei_q6gRFr3LlCmR9b0ykIYtEHmGi2m8DaNv5jS1XbG-esMXqva2rVCJT8_6qxV4MFO0',
    points: 2500,
    age: 24,
    birthday: '05-15',
    specialties: ['Informática', 'Liderança']
  },
  {
    id: '2',
    name: 'Kaique Jesus Henrique',
    role: 'DIRETOR',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDeuuIjAOAwY4H50mEchruTkiVtmXToF10vBpoYa_OLNNu1bBjm0qpHO41SuA2-Fw06if4edAlRIoy4Of_0n7lyhBi7ZS9Brp7R9wDzMXdYAn3JAHbJ2bzOvbtaPS4OCACkAy8UXs5IWOwcJNTkoMOZWewykbUh0BnhNBd4Stc_1l8l-px2dpmRa6pi7IAnHbCORT5ek4RmT3lnt_CvMJePsMB5SqftUTUJltDgMfP7EzX1XJ54nOM9K7mJPfcwdQ6_YAadVPuQQuA',
    points: 2300,
    age: 26,
    birthday: '08-20',
    specialties: ['Camping', 'Primeiros Socorros']
  },
  {
    id: '3',
    name: 'Lucas Oliveira',
    role: 'DESBRAVADOR',
    unit: 'Águia',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDG60IXXjvMqJlfoUVFgqIDC5aPGyxqJv3kCjvZ5zu8EBHZ6U819heaBNHcoe69RCWSdvbDGHFw5uBOKrhf700Jls-BUzqMsQH6rxLE2ZAjeX6tFHlLlP99mTA6jh4xYeWUHH4DTqJH-eKukoQReu56EVL5MH61pXqMKvd5ax9Nmse3VgPyTq_haxBS8wXR_TxyC3o1OSeJTiv4W83mWODCAd65HuqU4H3v-ZzDRd1l4kpLFVjFHPbvoqpio9xiahoxk-z09pR0mRI',
    points: 2450,
    age: 14,
    birthday: '03-10',
    specialties: ['Cães', 'Nós e Amarras']
  },
  {
    id: '4',
    name: 'Mariana Silva',
    role: 'DESBRAVADOR',
    unit: 'Panda',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCoAU75Iy4B2Mdf_Gh45ZLIE1iO3HPW6INVnHMwhqAPMh5yGA4h_zGuc9xELByoX-FcnxFYQM8MDAx1scfVzeVZJektXZqGnxl-4bmTxDk5dz95WkoDwPpvdn6bD6D9zQgb72DGS02P07A3XSG8rYLNJ6yTDjv_eUHNSn88qvLPUY-wglFCS3qZPTUlsQWRLQTRD0oYw9qFTFUoJzokSU5lGLOEXdLj_X1MVv3XoLSgT3-d3vrIkO_UbkpMsRNlEzvbRcFnbMQ9IBE',
    points: 2120,
    age: 13,
    birthday: '11-25',
    specialties: ['Artes Manuais', 'Culinária']
  },
  {
    id: '5',
    name: 'Pedro Santos',
    role: 'DESBRAVADOR',
    unit: 'Falcão',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAZjW0leZk80kgUvyxramV76UoxbLBfyVJ7enikICRgb5xdiDvN9isex3RtwIwKwxPjSo1nx2CQkMu0pyamsiLFQP7Y9Apd5_gg30SWZO-F9aTNond5hMImGAbnAFwg4Bsm0Cvc9lcxI1eza1abCoEAxcpf0AA18AqJ1HCe-brtIV7jFcA9W8E4bP4BjHduYeY31TsrnQ5spF7cpmPm3O4apfsWSjU_xKBLfbEZBf1Xt3Hbh-y6uwWntmGLnp2SNEOMayR-4NGIT4o',
    points: 1980,
    age: 15,
    birthday: '01-05',
    specialties: ['Cães', 'Astronomia']
  },
  {
    id: '6',
    name: 'Ana Costa',
    role: 'INSTRUTOR',
    unit: 'Leão',
    avatar: 'https://picsum.photos/seed/ana/200/200',
    points: 2100,
    age: 28,
    birthday: '04-12',
    specialties: ['Primeiros Socorros', 'Liderança']
  },
  {
    id: '7',
    name: 'Lucas Souza',
    role: 'CONSELHEIRO',
    unit: 'Tigre',
    avatar: 'https://picsum.photos/seed/lucas/200/200',
    points: 2250,
    age: 22,
    birthday: '09-30',
    specialties: ['Nós e Amarras', 'Camping']
  },
  {
    id: '8',
    name: 'Julia Lima',
    role: 'DESBRAVADOR',
    unit: 'Águia',
    avatar: 'https://picsum.photos/seed/julia/200/200',
    points: 1850,
    age: 14,
    birthday: '06-18',
    specialties: ['Arte de Acampar', 'Cães']
  },
  {
    id: '9',
    name: 'Ricardo Rocha',
    role: 'DESBRAVADOR',
    unit: 'Panda',
    avatar: 'https://picsum.photos/seed/ricardo/200/200',
    points: 1500,
    age: 10,
    birthday: '12-05',
    specialties: ['Natação', 'Informática']
  },
  {
    id: '10',
    name: 'Beatriz Alves',
    role: 'INSTRUTOR',
    unit: 'Falcão',
    avatar: 'https://picsum.photos/seed/beatriz/200/200',
    points: 2600,
    age: 30,
    birthday: '02-14',
    specialties: ['Liderança', 'Astronomia']
  },
  {
    id: '11',
    name: 'Gabriel Mendes',
    role: 'DESBRAVADOR',
    unit: 'Leão',
    avatar: 'https://picsum.photos/seed/gabriel/200/200',
    points: 1700,
    age: 11,
    birthday: '07-22',
    specialties: ['Cães', 'Nós e Amarras']
  },
  {
    id: '12',
    name: 'Fernanda Dias',
    role: 'DESBRAVADOR',
    unit: 'Tigre',
    avatar: 'https://picsum.photos/seed/fernanda/200/200',
    points: 2050,
    age: 12,
    birthday: '10-08',
    specialties: ['Astronomia', 'Culinária']
  }
];

export const EVENTS: Event[] = [
  {
    id: '1',
    title: 'Campori Regional',
    date: '12 Out',
    time: '08:00',
    location: 'Parque Central Municipal',
    type: 'especial',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDhyQzcrZNJ-Oy2maLtw5TDrKDWuywUOlWRnF_1KJLCyAwMajh302Lu6iM6xaRrmpQhyTIOQiNrllwtP8xK9CHTVLezdmYanYx3IgfpoQJlqT7vpOMa0LGysLQ6nubYEHBAdF000_n7pXdAbqM1gHSaOSFH2-_NiVQadp1XHE45nle4n9CSEI-LPaNUMsJpk3-wSraHCCXZzX0-xpbsRkCaWroO3hM1xDvfm2XvAizgmtmYR1wePmib0yNQHYJ210KY8i7EGazSX_E'
  },
  {
    id: '2',
    title: 'Caminhada na Trilha',
    date: '25 Out',
    time: '14:00',
    location: 'Serra do Mar',
    type: 'regular'
  },
  {
    id: '3',
    title: 'Reunião de Pais',
    date: '05 Nov',
    time: '19:30',
    location: 'Sede do Clube',
    type: 'diretoria'
  }
];
