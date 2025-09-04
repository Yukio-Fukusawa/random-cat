// コンポーネントの引数を定義する
"use client"

import { useState } from "react";
import { fetchImage } from "./fetch-image";
import styles from "./page.module.css";

type CatImageProps = {
    url: string
}

export function CatImage({ url }: CatImageProps) {

    // useStatusを使って状態管理
    const [imageUrl, setImageUrl] = useState(url)

    const refrechImage = async () => {
        setImageUrl("");
        const image = await fetchImage();
        setImageUrl(image.url)
    }

    return (
        <div className={styles.page}>
            {/* ボタンの表示*/}
            <button onClick={refrechImage} className={styles.button}>
                他のにゃんこも見る
            </button>
            <div>
                {imageUrl && <img src={imageUrl} className={styles.img} />}
            </div>
        </div>
    )
}