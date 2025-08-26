"use client"
import React, {useEffect, useRef, useState} from 'react';
import styles from "./index.module.css";
import Image from "next/image";

const Card = ({card, activeCard, pickCard}) => {

    const svgCont = useRef()

    const pickOneCard = () => {
        pickCard(card.id)
    }

    useEffect(() => {
        if(svgCont !== null){
            if (card.id !== 4){
                svgCont.current.innerHTML = card.img[0]
            }
        }
    }, [svgCont])

    return (
        <div
            className={activeCard === card.id ? `${styles.card} ${styles.activeCard}` : `${styles.card}`}
            onClick={pickOneCard}
        >
            <div className={styles.cardIcons}>
                {card.img.map((icon, index) =>
                    <div key={index}>
                        {card.id === 4 ?
                            <Image
                                key={index}
                                src={icon}
                                width={60}
                                height={60}
                                alt="Picture of the author"
                            /> :
                            <div className={styles.svgCont} ref={svgCont}></div>
                        }
                    </div>
                )}
            </div>
            <div className={styles.desc}>
                {card.title.map((title, index) =>
                    <div className={styles.descItem} key={index}>
                        {title}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Card;