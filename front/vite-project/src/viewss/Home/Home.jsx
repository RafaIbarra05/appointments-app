import styles from "./Home.module.css"
import HomeImg from "../../assets/ImgHome.jpg"

const Home = () => {
return (
    <>
    <section className={styles.containerHome}>
        <img src={HomeImg} alt="HomeIgm"  className={styles.containerImg} />
        <div className={styles.containerText}>
        <h1>Este es el componente Home</h1>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Maxime consequatur,
         vero dicta voluptas placeat totam similique veniam hic,
         quis vel quae cumque exercitationem cum impedit commodi nemo dolores eos eius?
         Lorem ipsum dolor sit amet, consectetur adipisicing elit. Officiis fugit nam deleniti suscipit
          expedita quia vero reprehenderit repellendus in voluptatibus ipsam sequi cupiditate,
          debitis adipisci, illum at beatae labore porro?</p>
        </div>
    </section>
    </>
)
}



export default Home