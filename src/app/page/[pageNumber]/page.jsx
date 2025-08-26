"use client"
import React, {useEffect, useState} from 'react';
import {redirect, RedirectType, useParams} from "next/navigation";
import styles from "./index.module.css";
import {pages} from "@/data/pages";
import Image from "next/image";
import Pagination from "@/components/Pagination/Pagination";
import Link from "next/link";
import {$host} from "@/http";

const Page = () => {
    const pageNumber = Number(useParams().pageNumber)
    const activePage = pages[pageNumber-1]
    const [activeSlide, setActiveSlide] = useState(0)

    const [control, setControl] = useState(true)
    const [visible, setVisible] = useState(true)
    const delay = 35600

    const pickControl = (bool) => {
        setControl(bool)
        setVisible(false)
    }

    useEffect(() => {
        if (pageNumber === 1){
            $host.post('/', "auto").catch((e) => console.log(e.message))
        } else if (pageNumber === 2){
            $host.post('/', "gruz").catch((e) => console.log(e.message))
        } else if (pageNumber === 3){
            $host.post('/', "prove").catch((e) => console.log(e.message))
        }
    },[])

    const nextSlide = () => {
        if(activeSlide < activePage.slides.length - 1){
            setActiveSlide(activeSlide + 1)
        }
    }
    const prevSlide = () => {
        if(activeSlide > 0){
            setActiveSlide(activeSlide - 1)
        }
    }

    useEffect(() => {
        if(control === false && activeSlide !== activePage.slides.length - 1){
            const timer = setInterval(() => {
                nextSlide()
                clearInterval(timer)
            }, delay)
        }
        if(control === false && activeSlide === activePage.slides.length - 1){
            const timer1 = setInterval(() => {
                clearInterval(timer1)
                redirect('/', RedirectType.replace)
            }, delay)
        }
    }, [control, activeSlide])

    return (
        <div className={styles.page}>
            <div
                className={styles.modalWrapper}
                style={visible ? {display: "flex"} : {display: "none"}}
            >
                <div className={styles.modal}>
                    <div className={styles.modalTitle}>
                        Выбор управления
                    </div>
                    <div
                        className={styles.modalBtn}
                        onClick={() => pickControl(false)}
                    >
                        Автоматический просмотр
                    </div>
                    <div
                        className={styles.modalBtn}
                        onClick={() => pickControl(true)}
                    >
                        Ручное переключение
                    </div>
                </div>
            </div>
            <div className={styles.pageTitle}>
                {activePage.title}
                <Link href={'/'}>
                    <svg width="60" height="52" viewBox="0 0 60 52" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M24.1174 51V33.3529H35.8821V51H50.588V27.4706H59.4115L29.9998 1L0.588013 27.4706H9.41154V51H24.1174Z" fill="#24282B"/>
                    </svg>
                </Link>
            </div>
            {pageNumber === 3 ?
                <div className={styles.pageDesc}>
                    <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M16.25 23.25H19.75V26.75H16.25V23.25ZM16.25 9.25H19.75V19.75H16.25V9.25ZM18 0.5C8.3225 0.5 0.5 8.375 0.5 18C0.5 22.6413 2.34374 27.0925 5.62563 30.3744C7.25066 31.9994 9.17984 33.2884 11.303 34.1679C13.4262 35.0474 15.7019 35.5 18 35.5C22.6413 35.5 27.0925 33.6563 30.3744 30.3744C33.6563 27.0925 35.5 22.6413 35.5 18C35.5 15.7019 35.0474 13.4262 34.1679 11.303C33.2884 9.17984 31.9994 7.25066 30.3744 5.62563C28.7493 4.00061 26.8202 2.71157 24.697 1.83211C22.5738 0.952651 20.2981 0.5 18 0.5ZM18 32C14.287 32 10.726 30.525 8.10051 27.8995C5.475 25.274 4 21.713 4 18C4 14.287 5.475 10.726 8.10051 8.10051C10.726 5.475 14.287 4 18 4C21.713 4 25.274 5.475 27.8995 8.10051C30.525 10.726 32 14.287 32 18C32 21.713 30.525 25.274 27.8995 27.8995C25.274 30.525 21.713 32 18 32Z" fill="#EE5A29"/>
                    </svg>
                    При наличии рисков или выявленного нарушения транспортное средство проходит дополнительные проверки
                </div> :
                <div className={styles.pageDesc}>
                    Въезд в Российскую Федерацию
                </div>
            }
            <div className={styles.pageCont}>
                <div className={styles.aside}>
                    <Pagination slides={activePage.slides} activeSlide={activeSlide} colorType={pageNumber === 3 ? 1 : 0} />
                    <div className={styles.infoCont}>
                        <div className={styles.iconCont}>
                            {activePage.slides[activeSlide].icons.map((icon, index) =>
                                <Image
                                    key={index}
                                    src={icon}
                                    width={60}
                                    height={60}
                                    alt="Picture of the author"
                                />
                            )}
                        </div>
                        <div className={styles.slideTitle}>
                            {activePage.slides[activeSlide].title}
                        </div>
                        <div className={styles.slideDescCont}>
                            {activePage.slides[activeSlide].desc.map((desc, index) =>
                                <div
                                    key={index}
                                    className={styles.slideDesc}
                                >
                                    {desc}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
                <div className={styles.aside}>
                    <Image
                        src={activePage.slides[activeSlide].img}
                        width={880}
                        height={720}
                        alt="Picture of the author"
                    />
                    <div
                        className={styles.pageControls}
                        style={control ? {display: "flex"} : {display: "none"}}
                    >
                        <div
                            className={styles.pageControl}
                            onClick={nextSlide}
                            style={pageNumber === 3 ? {background: "#BE4821"} : {background: "#24282B"}}
                        >
                            <svg width="12" height="18" viewBox="0 0 12 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M0.88501 15.87L7.75501 9L0.88501 2.115L3.00001 0L12 9L3.00001 18L0.88501 15.87Z" fill="white"/>
                            </svg>
                        </div>
                        <div
                            className={styles.pageControl}
                            onClick={prevSlide}
                            style={pageNumber === 3 ? {background: "#BE4821"} : {background: "#24282B"}}
                        >
                            <svg width="12" height="18" viewBox="0 0 12 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M11.115 2.13L4.24499 9L11.115 15.885L8.99999 18L-9.53674e-06 9L8.99999 0L11.115 2.13Z" fill="white"/>
                            </svg>
                        </div>
                    </div>
                </div>
            </div>
            {activePage.postfix &&
                <div className={styles.postfix}>
                    * Данный порядок прохождения государственный границы обеспечивает осмотр транспортного средства на пункте пропуска в течение 10 минут
                </div>
            }
        </div>
    );
};

export default Page;