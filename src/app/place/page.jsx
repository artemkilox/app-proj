"use client"
import React, {useEffect, useState} from 'react';
import styles from "./index.module.css";
import Link from "next/link";
import Video from "@/components/Video/Video";
import {$host} from "@/http";

const Page = () => {
    const [curSlide, setCurSlide] = useState(0)

    useEffect(() => {
        $host.post('/', "place").catch((e) => console.log(e.message))
    }, [])

    const nextSlide = () => {
        if (curSlide < 2){
            setCurSlide(curSlide + 1)
        }
    }
    const prevSlide = () => {
        if (curSlide > 0){
            setCurSlide(curSlide - 1)
        }
    }

    return (
        <div className={styles.page}>
            <div className={styles.pageTitle}>
                Расположение АПП
                <Link href={'/'} >
                    <svg width="60" height="52" viewBox="0 0 60 52" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M24.1174 51V33.3529H35.8821V51H50.588V27.4706H59.4115L29.9998 1L0.588013 27.4706H9.41154V51H24.1174Z" fill="#24282B"/>
                    </svg>
                </Link>
            </div>
            <div className={styles.sliderCont}>
                <div className={styles.slider}>
                    <div
                        className={styles.sliderTrack}
                        style={{marginLeft: (- (curSlide * 1688)) + "px"}}
                    >
                        <div className={styles.slide}>
                            <Video />
                        </div>
                        <div className={styles.slide}>
                            <div className={styles.col}>
                                <div className={styles.row}>
                                    <div className={styles.title}>
                                        Планируемая пропускная способность:
                                    </div>
                                    <div className={styles.desc}>
                                        400 транспортных средств в сутки
                                        144 000 транспортных средств в год, из них:
                                    </div>
                                    <div className={styles.underText}>
                                        <span>1. Грузовые – 250 / 90 000;</span>
                                        <span>2. Легковые – 100 / 36 000;</span>
                                        <span>3. Пассажирские – 50 / 18 000;</span>
                                        <span>4. Физических лиц – 2 500 чел. в сутки /1 000 000 чел. в год.</span>
                                    </div>
                                    <div className={styles.desc}>
                                        <span className={styles.ital}>
                                            С учетом расширения инфраструктуры пункта пропуска
                                        </span>
                                        (увеличения полос движения транспортных средств) пропускная способность может быть увеличена, ориентировочно, до следующих показателей:
                                        <br/> 1 200 транспортных средств в сутки / 432 000 транспортных средств в год, из них:
                                    </div>
                                    <div className={styles.underText}>
                                        <span>1. Грузовые – 900 / 324 000;</span>
                                        <span>2. Легковые – 200 / 72 000;</span>
                                        <span>3. Пассажирские – 100 / 36 000;</span>
                                        <span>4. Физических лиц – 5 400 чел. в сутки / 2 080 000 чел. в год.</span>
                                    </div>
                                </div>
                            </div>
                            <div className={styles.col}>
                                <div className={styles.row}>
                                    <div className={styles.title}>
                                        Планируемый грузо- <br/>
                                        и товарооборот:
                                    </div>
                                    <div className={styles.desc}>
                                        3 600 тонн в сутки / 1 300 000 тонн в год.
                                    </div>
                                    <div className={styles.desc}>
                                        <span className={styles.ital}>
                                            С учетом расширения инфраструктуры пункта пропуска
                                        </span>
                                        (увеличения полос движения транспортных средств) пропускная способность может быть увеличена, ориентировочно, до следующих показателей:
                                        <br/>14 000 тонн в сутки /<br/>
                                        5 040 000 тонн в год.
                                    </div>
                                </div>
                                <div className={styles.row}>
                                    <div className={styles.title}>
                                        Планируемый режим работы:
                                    </div>
                                    <div className={styles.desc}>
                                        Круглогодично 360 дней в году
                                    </div>
                                    <div className={styles.desc}>
                                        Ежедневно по 12 часов (с 9:00 до 21:00 ХБР, с 07.00 до 19.00 Фуюань)
                                    </div>
                                </div>
                            </div>
                            <div className={styles.col}>
                                <div className={styles.row}>
                                    <div className={styles.title}>
                                        Количество полос (в РФ/из РФ) после завершения строительства:
                                    </div>
                                    <div className={styles.desc}>
                                        Всего: 5/5, из них:
                                    </div>
                                    <div className={styles.underText}>
                                        <span>1. Грузовые – 2/2;</span>
                                        <span>2. Легковые – 1/1;</span>
                                        <span>3. Пассажирские – 1/1;</span>
                                        <span>4. Резервные – 1/1.</span>
                                    </div>
                                    <div className={styles.desc}>
                                        <span className={styles.ital}>
                                            С учетом расширения инфраструктуры пункта пропуска
                                        </span>
                                        (увеличения полос движения транспортных средств) количество полос может быть увеличено,
                                        ориентировочно, до следующих значений:
                                        Всего: 16/16, из них:
                                    </div>
                                    <div className={styles.underText}>
                                        <span>1. Грузовые – 11/11;</span>
                                        <span>2. Легковые – 2/2;</span>
                                        <span>3. Пассажирские – 2/2;</span>
                                        <span>4. Резервные – 1/1.</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className={styles.slide}>
                            <div className={styles.lastGrid}>
                                <div className={styles.lastRow}>
                                    <div className={styles.title}>
                                        Площадь насыпного земельного участка
                                    </div>
                                    <div className={styles.desc}>
                                        30 га
                                    </div>
                                </div>
                                <div className={styles.lastRow}>
                                    <div className={styles.title}>
                                        Планируемая площадь пункта пропуска (в границах ограждения)
                                    </div>
                                    <div className={styles.desc}>
                                        23 га
                                    </div>
                                </div>
                                <div className={styles.lastRow}>
                                    <div className={styles.title}>
                                        Площадь основных зданий и сооружений
                                    </div>
                                    <div className={styles.desc}>
                                        16 903 м²
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className={styles.pageControls}>
                    <div
                        className={styles.pageControl}
                        onClick={nextSlide}
                    >
                        <svg width="12" height="18" viewBox="0 0 12 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M0.88501 15.87L7.75501 9L0.88501 2.115L3.00001 0L12 9L3.00001 18L0.88501 15.87Z" fill="white"/>
                        </svg>
                    </div>
                    <div
                        className={styles.pageControl}
                        onClick={prevSlide}
                    >
                        <svg width="12" height="18" viewBox="0 0 12 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M11.115 2.13L4.24499 9L11.115 15.885L8.99999 18L-9.53674e-06 9L8.99999 0L11.115 2.13Z" fill="white"/>
                        </svg>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Page;