"use client"
import Image from "next/image";
import styles from "./page.module.css";
import {useEffect, useState} from "react";
import MainControl from "@/components/MainControl/MainControl";
import mainImg1 from '../../public/img/main/1.png'
import mainImg2 from '../../public/img/main/2.png'
import mainImg3 from '../../public/img/main/3.png'
import mainImg4 from '../../public/img/main/4.png'
import mainImg5 from '../../public/img/main/5.png'
import snowImg from '../../public/img/Snow.png'
import Link from "next/link";
import {$host} from "@/http";

export default function Home() {

    const [timeOfYear, setTimeOfYear] = useState(0)
    const [timeOfDay, setTimeOfDay] = useState(0)

    useEffect(() => {
        $host.post('/', "home").catch((e) => console.log(e.message))
    }, [])

    const controls = [
        {
            svg: [
                {
                    d: "M2.55 18.09L3.96 19.5L5.76 17.71L4.34 16.29M11 5C7.69 5 5 7.69 5 11C5 14.31 7.69 17 11 17C14.31 17 17 14.31 17 11C17 7.68 14.31 5 11 5ZM19 12H22V10H19M16.24 17.71L18.04 19.5L19.45 18.09L17.66 16.29M19.45 4L18.04 2.6L16.24 4.39L17.66 5.81M12 0H10V3H12M5.76 4.39L3.96 2.6L2.55 4L4.34 5.81L5.76 4.39ZM0 12H3V10H0M12 19H10V22H12",
                    fill: "#EE5A29"
                },
                {
                    d: "M8.322 2.238C7.55219 3.90906 7.31303 5.77591 7.63672 7.58706C7.96041 9.39821 8.83141 11.0667 10.1324 12.3676C11.4333 13.6686 13.1018 14.5396 14.9129 14.8633C16.7241 15.187 18.5909 14.9478 20.262 14.178C19.268 18.654 15.275 22 10.5 22C4.977 22 0.5 17.523 0.5 12C0.5 7.225 3.846 3.232 8.322 2.238ZM16.664 2.291L17.5 2.5V3.5L16.664 3.709C16.3124 3.79693 15.9913 3.97875 15.735 4.23503C15.4788 4.4913 15.2969 4.8124 15.209 5.164L15 6H14L13.791 5.164C13.7031 4.8124 13.5212 4.4913 13.265 4.23503C13.0087 3.97875 12.6876 3.79693 12.336 3.709L11.5 3.5V2.5L12.336 2.291C12.6874 2.20291 13.0083 2.02102 13.2644 1.76475C13.5205 1.50849 13.7021 1.18748 13.79 0.836L14 0H15L15.209 0.836C15.2969 1.1876 15.4788 1.5087 15.735 1.76497C15.9913 2.02125 16.3124 2.20307 16.664 2.291ZM21.664 7.291L22.5 7.5V8.5L21.664 8.709C21.3124 8.79693 20.9913 8.97875 20.735 9.23503C20.4788 9.4913 20.2969 9.8124 20.209 10.164L20 11H19L18.791 10.164C18.7031 9.8124 18.5212 9.4913 18.265 9.23503C18.0087 8.97875 17.6876 8.79693 17.336 8.709L16.5 8.5V7.5L17.336 7.291C17.6876 7.20307 18.0087 7.02125 18.265 6.76497C18.5212 6.5087 18.7031 6.1876 18.791 5.836L19 5H20L20.209 5.836C20.2969 6.1876 20.4788 6.5087 20.735 6.76497C20.9913 7.02125 21.3124 7.20307 21.664 7.291Z",
                    fill: "#191D8F"
                }
            ],
            text: [
                "День",
                "Ночь"
            ]
        },
        {
            svg: [
                {
                    d: "M8.16634 22V16.7933C7.5919 17.0011 6.98079 17.1111 6.33301 17.1111C3.27745 17.1111 0.833008 14.6667 0.833008 11.6111C0.833008 10.0589 1.44412 8.66556 2.49523 7.66333C2.21412 7.00333 2.05523 6.27 2.05523 5.5C2.05523 2.44444 4.49967 0 7.55523 0C9.4619 0 11.1486 0.977778 12.1386 2.44444H12.4441C13.3269 2.44444 14.201 2.61832 15.0166 2.95614C15.8322 3.29397 16.5732 3.78912 17.1974 4.41334C17.8217 5.03755 18.3168 5.77861 18.6546 6.59418C18.9925 7.40976 19.1663 8.28389 19.1663 9.16667C19.1663 10.0494 18.9925 10.9236 18.6546 11.7392C18.3168 12.5547 17.8217 13.2958 17.1974 13.92C16.5732 14.5442 15.8322 15.0394 15.0166 15.3772C14.201 15.715 13.3269 15.8889 12.4441 15.8889C11.833 15.8889 11.2219 15.8033 10.6108 15.6322V22H8.16634Z",
                    fill: "#90A436"
                },
                {
                    d: "M18.1996 11L10.4996 0L2.79961 11H4.84561L0.599609 17.6H8.29961V22H12.6996V17.6H20.3996L16.1536 11H18.1996Z",
                    fill: "#2126BE",
                }
            ],
            text: [
                "Лето",
                "Зима"
            ]
        },
    ]

    return (
        <div
            className={styles.page}
            style={(timeOfDay === 0 && timeOfYear === 0) ? {background: "#F7F6EF"}
                : (timeOfDay === 0 && timeOfYear === 1) ? {background: "#CDEFFF"} :
                    {background: "#24282B"}}
        >
            {timeOfYear === 1 &&
                <Image
                    className={styles.mainBg}
                    src={snowImg}
                    width={1920}
                    height={1080}
                    alt="asd"
                />
            }
            <div className={styles.pageContent}>
                <div className={styles.header}>
                    <div className={styles.place}></div>
                    <div
                        className={styles.title}
                        style={timeOfDay === 0 ? {color: "#24282B"} : {color: "#fff"} }
                    >
                        АПП Большой Уссурийский
                    </div>
                    <div
                        className={styles.controls}
                    >
                        <MainControl object={controls[0]} state={timeOfDay} setState={setTimeOfDay} day={timeOfDay} year={timeOfYear} />
                        <MainControl object={controls[1]} state={timeOfYear} setState={setTimeOfYear} day={timeOfDay} year={timeOfYear} />
                    </div>
                </div>
                <div className={styles.miniCards}>
                    <Link
                        href={'/page/1'}
                        className={styles.miniCard}
                        style={timeOfDay === 0 ? {background: "#24282B"} : {background: "#F7F6EF"}}
                    >
                        <div className={styles.miniCardImg}>
                            <Image
                                src={mainImg1}
                                width={548}
                                height={280}
                                alt="Picture of the author"
                            />
                        </div>
                        <div
                            className={styles.miniCardDesc}
                            style={timeOfDay === 0 ? {color: "#fff"} : {color: "#24282B"} }
                        >
                            Легковой и пассажирский транспорт
                        </div>
                    </Link>
                    <Link
                        href={'/page/2'}
                        className={styles.miniCard}
                        style={timeOfDay === 0 ? {background: "#24282B"} : {background: "#F7F6EF"}}
                    >
                        <div className={styles.miniCardImg}>
                            <Image
                                src={mainImg2}
                                width={548}
                                height={280}
                                alt="Picture of the author"
                            />
                        </div>
                        <div
                            className={styles.miniCardDesc}
                            style={timeOfDay === 0 ? {color: "#fff"} : {color: "#24282B"} }
                        >
                            Грузовой транспорт
                        </div>
                    </Link>
                    <Link
                        href={'/page/3'}
                        className={styles.miniCard}
                        style={timeOfDay === 0 ? {background: "#24282B"} : {background: "#F7F6EF"}}
                    >
                        <div className={styles.miniCardImg}>
                            <Image
                                src={mainImg3}
                                width={548}
                                height={280}
                                alt="Picture of the author"
                            />
                        </div>
                        <div
                            className={styles.miniCardDesc}
                            style={timeOfDay === 0 ? {color: "#fff"} : {color: "#24282B"} }
                        >
                            Дополнительные проверки <br/>
                            грузового транспорта
                        </div>
                    </Link>
                </div>
                <div className={styles.bigCards}>
                    <Link
                        href={'/place'}
                        className={styles.bigCard}
                        style={timeOfDay === 0 ? {background: "#24282B"} : {background: "#F7F6EF"}}
                    >
                        <div className={styles.bigCardImg}>
                            <Image
                                src={mainImg4}
                                width={848}
                                height={280}
                                alt="Picture of the author"
                            />
                            <img src={mainImg4} alt=""/>
                        </div>
                        <div
                            className={styles.bigCardDesc}
                            style={timeOfDay === 0 ? {color: "#fff"} : {color: "#24282B"} }
                        >
                            Расположение АПП
                        </div>
                    </Link>
                    <Link
                        href={'/more'}
                        className={styles.bigCard}
                        style={timeOfDay === 0 ? {background: "#24282B"} : {background: "#F7F6EF"}}
                    >
                        <div className={styles.bigCardImg}>
                            <Image
                                src={mainImg5}
                                width={848}
                                height={280}
                                alt="Picture of the author"
                            />
                        </div>
                        <div
                            className={styles.bigCardDesc}
                            style={timeOfDay === 0 ? {color: "#fff"} : {color: "#24282B"} }
                        >
                            Подробнее про здания и сооружения
                        </div>
                    </Link>
                </div>
            </div>
        </div>
    );
}
