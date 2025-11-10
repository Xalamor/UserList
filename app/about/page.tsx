import NavMenu from "../components/NavMenu";
import "../styles/about.css"

export default function About() {
    return(
        <div>
            <NavMenu></NavMenu>
            <div className="about-container">
                <h1>О приложении</h1>
                <p>Это тестовое приложение написанное на Next.js + TypeScript</p>
            </div>
        </div>
    )
}