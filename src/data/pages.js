import legImg1 from '../../public/img/leg/1.png'
import legImg2 from '../../public/img/leg/2.png'
import legImg3 from '../../public/img/leg/3.png'

import gruzImg1 from '../../public/img/gruz/1.png'
import gruzImg2 from '../../public/img/gruz/2.png'
import gruzImg3 from '../../public/img/gruz/3.png'
import gruzImg4 from '../../public/img/gruz/4.png'
import gruzImg5 from '../../public/img/gruz/5.png'

import provImg1 from '../../public/img/prov/1.png'
import provImg2 from '../../public/img/prov/2.png'
import provImg3 from '../../public/img/prov/3.png'
import provImg4 from '../../public/img/prov/4.png'
import provImg5 from '../../public/img/prov/5.png'

import check from '../../public/img/icons/check.png'
import gerb1 from '../../public/img/icons/gerb1.png'
import gerb2 from '../../public/img/icons/gerb2.png'
import gruz from '../../public/img/icons/gruz.png'
import parking from '../../public/img/icons/parking.png'
import search from '../../public/img/icons/search.png'
import shlag from '../../public/img/icons/shlag.png'
import shlagOpen from '../../public/img/icons/shlagOpen.png'
import sklad from '../../public/img/icons/sklad.png'
import unity from '../../public/img/icons/unity.png'


export const pages = [
    {
        num: 1,
        title: "Легковой и пассажирский транспорт",
        slides: [
            {
                slideNum: 1,
                icons: [
                    shlag
                ],
                title: "Часовой шлагбаум-1",
                desc: [
                    "— Проверка документов и разрешения на въезд в Российскую Федерацию",
                    "— Санитарно-эпидемиологический контроль"
                ],
                img: legImg1
            },
            {
                slideNum: 2,
                icons: [
                    gerb1,
                    gerb2
                ],
                title: "Навес пограничного и таможенного контроля",
                desc: [
                    "Пограничный контроль:",
                    "— Проверка документов и разрешения на въезд в РФ",
                    "— Проверка на наличие запрещённых средств",
                    "— Проверка на наличие лиц незаконно перемещающихся через границу",
                    "Таможенный контроль:",
                    "— Оформление иностранных транспортных средств",
                    "— Досмотр багажа туристических групп",
                    "— Выход к автобусу",
                ],
                img: legImg2
            },
            {
                slideNum: 3,
                icons: [
                    shlagOpen
                ],
                title: "Часовой шлагбаум-2",
                desc: [
                    "— Проверка документов и разрешения на въезд в РФ",
                    "— Если все в порядке, транспорт проезжает через Часовой шлагбаум-2 и допускается в РФ"
                ],
                img: legImg3
            },
        ]
    },
    {
        num: 2,
        title: "Грузовой транспорт",
        postfix: true,
        slides: [
            {
                slideNum: 1,
                icons: [
                    shlag
                ],
                title: "Часовой шлагбаум-1",
                desc: [
                    "— Проверка документов и разрешения на въезд в Российскую Федерацию",
                    "— Санитарно-эпидемиологический контроль"
                ],
                img: gruzImg1
            },
            {
                slideNum: 2,
                icons: [
                    gruz
                ],
                title: "Инструментальный контроль",
                desc: [
                    "— Радиационный контроль",
                    "— Система видеоналитики",
                    "— Портальный ИДК",
                    "— Автодосмотр днища",
                    "— Весогабаритный контроль",
                ],
                img: gruzImg2
            },
            {
                slideNum: 3,
                icons: [
                    gerb1,
                    gerb2
                ],
                title: "Навес пограничного и таможенного контроля",
                desc: [
                    "Пограничный контроль:",
                    "— Проверка документов и разрешения на въезд в РФ",
                    "— Проверка на наличие запрещённых средств",
                    "— Проверка на наличие лиц незаконно перемещающихся через границу",
                ],
                img: gruzImg3
            },
            {
                slideNum: 4,
                icons: [
                    check
                ],
                title: "Здание таможенного оформления грузовых ТС",
                desc: [
                    "Документальный контроль:",
                    "— Осуществление таможенных операций и таможенного контроля",
                    "— Осуществление санитарно-карантинного, ветеринарного, карантинного фитосанитарного контроля",
                    "— Навешивание пломбы",
                ],
                img: gruzImg4
            },
            {
                slideNum: 5,
                icons: [
                    shlagOpen
                ],
                title: "Часовой шлагбаум-2",
                desc: [
                    "— Проверка документов и разрешение на выезд с территории ПП",
                    "— Если все в порядке, транспорт проезжает через Часовой шлагбаум-2 и допускается в РФ",
                ],
                img: gruzImg5
            },
        ]
    },
    {
        num: 3,
        title: "Дополнительные проверки грузового транспорта",
        slides: [
            {
                slideNum: 1,
                icons: [
                    check
                ],
                title: "Здание таможенного оформления грузовых ТС",
                desc: [
                    "Документальный контроль:",
                    "— Осуществление таможенных операций и таможенного контроля",
                    "— Осуществление санитарно-карантинного, ветеринарного, карантинного фитосанитарного контроля",
                ],
                img: provImg1
            },
            {
                slideNum: 2,
                icons: [
                    unity
                ],
                title: "Площадки МИДК",
                desc: [
                    "— При превышении веса над заявленным или наличии оперативной информации производится сканирование ТС ",
                    "— При подозрении на ввоз запрещенных товаров производится сканирование ТС",
                ],
                img: provImg2
            },
            {
                slideNum: 3,
                icons: [
                    search
                ],
                title: "Бокс углубленного досмотра",
                desc: [
                    "— Если было выявлено несоответствие – товары и ТС задерживаются",
                ],
                img: provImg3
            },
            {
                slideNum: 4,
                icons: [
                    parking
                ],
                title: "Стоянка задержанных ТС",
                desc: [
                    "— ТС направляется на стоянку задержанных ТС до выяснения всех обстоятельств нарушения",
                ],
                img: provImg4
            },
            {
                slideNum: 5,
                icons: [
                    sklad
                ],
                title: "Склад для хранения конфискованной продукции",
                desc: [
                    "— Конфискация подозрительной продукции с последующей утилизацией на отдельно выделенной площадке с использованием инсинератора",
                ],
                img: provImg5
            },
        ]
    },
]