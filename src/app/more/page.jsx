"use client"
import React, {useEffect, useState} from 'react';
import styles from "./index.module.css";
import Link from "next/link";
import {cards} from "@/data/cards";
import Card from "@/components/Card/Card";
import {$host} from "@/http";

const Page = () => {

    const [activeCard, setActiveCard] = useState(0)

    useEffect(() => {
        $host.post('/', "more").catch((e) => console.log(e.message))
    }, [])

    const pickCard = (id) => {
        $host.post('/', id.toString()).catch((e) => console.log(e.message))
        if(id !== activeCard){
            setActiveCard(id)
        } else {
            setActiveCard(0)
        }
    }

    return (
        <div className={styles.page}>
            <div className={styles.pageTitle}>
                Подробнее про здания и сооружения
                <Link href={'/'} >
                    <svg width="60" height="52" viewBox="0 0 60 52" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M24.1174 51V33.3529H35.8821V51H50.588V27.4706H59.4115L29.9998 1L0.588013 27.4706H9.41154V51H24.1174Z" fill="#24282B"/>
                    </svg>
                </Link>
            </div>
            <div className={styles.cards}>
                {cards.map(card =>
                    <Card key={card.id} card={card} activeCard={activeCard} pickCard={pickCard} />
                )}
            </div>
        </div>
    );
};

export default Page;